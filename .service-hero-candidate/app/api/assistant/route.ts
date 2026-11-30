import "server-only"

import OpenAI from "openai"
import { zodTextFormat } from "openai/helpers/zod"
import { NextResponse } from "next/server"
import { z } from "zod"

import { connectDB } from "@/lib/mongodb"
import {
  assistantServiceAction,
  localAssistantDecision,
  publicAssistantInstructions,
  redactAssistantText,
} from "@/lib/public-assistant"
import { assistantServiceSlugs } from "@/lib/assistant-service-options"
import { boundedBody, CenterError, limitRequest } from "@/lib/customer-center/security"

export const runtime = "nodejs"

const historyItemSchema = z.object({
  role: z.enum(["user", "assistant"]),
  content: z.string().trim().min(1).max(600),
})

const requestSchema = z.object({
  message: z.string().trim().min(1).max(500),
  history: z.array(historyItemSchema).max(6).optional().default([]),
})

const decisionSchema = z.object({
  reply: z.string().trim().min(1).max(600),
  serviceSlug: z.enum(assistantServiceSlugs).nullable(),
  showContact: z.boolean(),
})

function jsonDecision(decision: z.infer<typeof decisionSchema>, mode: "ai" | "guided") {
  return NextResponse.json({
    reply: decision.reply,
    service: assistantServiceAction(decision.serviceSlug),
    showContact: decision.showContact,
    mode,
  }, { headers: { "Cache-Control": "private, no-store" } })
}

function requestIp(request: Request) {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || request.headers.get("x-real-ip")?.trim() || "unknown"
}

function providerEnabled() {
  return process.env.VISIONSECURE_PUBLIC_AI_ENABLED === "true" && Boolean(process.env.OPENAI_API_KEY?.trim() && process.env.OPENAI_MODEL?.trim())
}

export async function POST(request: Request) {
  try {
    const raw = await boundedBody(request, 8_192)
    let body: unknown
    try { body = JSON.parse(raw) } catch { return NextResponse.json({ error: "Invalid request" }, { status: 400 }) }
    const parsed = requestSchema.safeParse(body)
    if (!parsed.success) return NextResponse.json({ error: "Please enter a service question of up to 500 characters." }, { status: 400 })

    const fallback = localAssistantDecision(parsed.data.message)
    if (!providerEnabled()) return jsonDecision(fallback, "guided")

    try {
      await connectDB()
      await limitRequest(`public-assistant:${requestIp(request)}`, 8, 60_000)
      await limitRequest("public-assistant:global", 120, 3_600_000)
    } catch (error) {
      if (error instanceof CenterError && error.status === 429) return NextResponse.json({ error: "Please wait a moment before asking another question." }, { status: 429 })
      return jsonDecision(fallback, "guided")
    }

    try {
      const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY, timeout: 15_000, maxRetries: 0 })
      const context = {
        history: parsed.data.history.map(item => ({ role: item.role, content: redactAssistantText(item.content) })),
        message: redactAssistantText(parsed.data.message),
      }
      const result = await client.responses.parse({
        model: process.env.OPENAI_MODEL!,
        store: false,
        instructions: publicAssistantInstructions(),
        input: [{ role: "user", content: JSON.stringify(context) }],
        text: { format: zodTextFormat(decisionSchema, "visionsecure_service_guidance") },
        max_output_tokens: 500,
        metadata: {
          integration: (process.env.VISIONSECURE_AI_INTEGRATION_NAME || "VisionSecureTech").slice(0, 64),
          channel: "website-assistant",
        },
      })
      if (!result.output_parsed) return jsonDecision(fallback, "guided")
      const decision = decisionSchema.parse(result.output_parsed)
      return jsonDecision({
        ...decision,
        serviceSlug: decision.serviceSlug || fallback.serviceSlug,
        showContact: decision.showContact || fallback.showContact,
      }, "ai")
    } catch (error) {
      console.error("Public assistant provider fallback", {
        status: error && typeof error === "object" && "status" in error ? Number(error.status) || null : null,
      })
      return jsonDecision(fallback, "guided")
    }
  } catch (error) {
    if (error instanceof CenterError && error.status === 413) return NextResponse.json({ error: "Request is too large." }, { status: 413 })
    return NextResponse.json({ error: "Unable to process this question." }, { status: 400 })
  }
}
