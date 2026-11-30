"use client"

import { useState } from "react"
import dynamic from "next/dynamic"
import { X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog"

const ConsultationForm = dynamic(() => import("@/components/lead-popup").then(module => module.ConsultationForm), {
  ssr: false,
  loading: () => <p role="status" className="p-6 text-muted-foreground">Loading enquiry form…</p>,
})

export function ConsultationDialog() {
  const [open, setOpen] = useState(false)

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="lg" variant="outline" className="h-14 w-full rounded-full border-border bg-card px-8 text-base font-semibold text-brand-ink hover:bg-muted sm:w-auto">
          Open Consultation Form
        </Button>
      </DialogTrigger>
      <DialogContent showCloseButton={false} className="z-[100] block max-h-[90dvh] overflow-y-auto rounded-3xl border-border p-0 sm:max-w-md">
        <div className="relative bg-[#061b38] px-6 pb-6 pt-8 text-white">
          <DialogClose asChild>
            <button
              type="button"
              aria-label="Close consultation"
              className="absolute top-3 right-3 inline-flex size-11 items-center justify-center rounded-full hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </DialogClose>
          <DialogTitle className="pr-12 text-2xl leading-tight font-bold">Security consultation</DialogTitle>
          <DialogDescription className="mt-2 text-white/85">
            Tell the VisionSecure team which service you’re interested in.
          </DialogDescription>
        </div>
        {open && <ConsultationForm onSaved={() => setOpen(false)} />}
      </DialogContent>
    </Dialog>
  )
}
