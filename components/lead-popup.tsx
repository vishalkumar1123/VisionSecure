"use client"

import { trackPublicEvent } from "@/lib/public-tracking"

import { enquiryServices as services } from "@/lib/enquiry-services"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import {
  Field,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"

import { Phone, ArrowRight } from "lucide-react"


export function ConsultationForm({ onSaved }: { onSaved: () => void }) {
  const [isSubmitting, setIsSubmitting] = useState(false)

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "",
    address: "",
  })

  const [errors, setErrors] = useState({
    name: "",
    phone: "",
    service: "",
    address: "",
  })

  // Input Change
  const handleChange = (field: string, value: string) => {
    // Mobile validation
    if (field === "phone") {
      value = value.replace(/\D/g, "").slice(0, 10)
    }

    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))

    // Clear Error
    setErrors((prev) => ({
      ...prev,
      [field]: "",
    }))
  }

  // Form Validation
  const validateForm = () => {
    let valid = true

    const newErrors = {
      name: "",
      phone: "",
      service: "",
    address: "",
    }

    // Name
    if (formData.name.trim().length < 2) {
      newErrors.name = "Please enter your name"
      valid = false
    }

    // Phone
    if (!formData.phone) {
      newErrors.phone = "Please enter mobile number"
      valid = false
    } else if (! /^[6-9]\d{9}$/.test(formData.phone)) {
      newErrors.phone = "Mobile number must be 10 digits"
      valid = false
    }

    // Service
    if (!formData.service) {
      newErrors.service = "Please select service"
      valid = false
    }

    setErrors(newErrors)

    return valid
  }

  // Submit
  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault()
    if (isSubmitting) return

    if (!validateForm()) return

    setIsSubmitting(true)

    try {
      const response = await fetch("/api/leads", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(formData) })
      const data = await response.json()
      if (!response.ok || !data.success) throw new Error(data.error || "Unable to save your enquiry")
      trackPublicEvent("enquiry_saved", "popup")
      alert("Your enquiry has been saved. Our team will review your requirement.")

      onSaved()
    } catch (error) {
      alert(error instanceof Error ? error.message : "Unable to save your enquiry. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-5 p-6"
        >
          <FieldGroup>
            {/* Name */}
            <Field>
              <FieldLabel className="text-foreground">
                Name
              </FieldLabel>

              <Input
                id="popup-name" aria-label="Full name" minLength={2} maxLength={100} type="text"
                value={formData.name}
                onChange={(e) =>
                  handleChange("name", e.target.value)
                }
                placeholder="Enter your name"
                className="h-12 border-border bg-card text-foreground"
              />

              {errors.name && (
                <p className="mt-1 text-sm text-destructive">
                  {errors.name}
                </p>
              )}
            </Field>

            {/* Mobile */}
            <Field>
              <FieldLabel className="text-foreground">
                Mobile Number
              </FieldLabel>

              <div className="relative">
                <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                <Input
                  id="popup-phone" aria-label="Mobile number" pattern="[6-9][0-9]{9}" type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  value={formData.phone}
                  onChange={(e) =>
                    handleChange("phone", e.target.value)
                  }
                  placeholder="Enter your mobile number"
                  className="h-12 border-border bg-card pl-10 text-foreground"
                />
              </div>

              {errors.phone && (
                <p className="mt-1 text-sm text-destructive">
                  {errors.phone}
                </p>
              )}
            </Field>

            <Field><FieldLabel htmlFor="popup-address">Full Address (optional)</FieldLabel><textarea id="popup-address" aria-label="Full Address (optional)" autoComplete="street-address" maxLength={600} rows={3} value={formData.address} onChange={e=>handleChange("address",e.target.value)} placeholder="House/building, street, area, city and landmark" className="w-full rounded-xl border border-border bg-card p-3 text-sm text-foreground"/></Field>
            {/* Services */}
            <Field>
              <FieldLabel htmlFor="popup-service" className="text-foreground">
                Select Service
              </FieldLabel>

              <Select
                value={formData.service}
                onValueChange={(value) =>
                  handleChange("service", value)
                }
              >
                <SelectTrigger id="popup-service" aria-label="Service required" className="h-12 border-border bg-card text-foreground">
                  <SelectValue placeholder="Choose Service" />
                </SelectTrigger>

                <SelectContent className="z-[9999] border border-border bg-card text-foreground">
                  {services.map((service) => (
                    <SelectItem
                      key={service}
                      value={service}
                      className="cursor-pointer"
                    >
                      {service}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {errors.service && (
                <p className="mt-1 text-sm text-destructive">
                  {errors.service}
                </p>
              )}
            </Field>
          </FieldGroup>

          {/* Submit */}
          <Button
            type="submit"
            disabled={isSubmitting}
            className="h-14 w-full rounded-full bg-primary text-lg font-semibold text-primary-foreground hover:bg-primary hover:text-primary-foreground"
          >
            {isSubmitting ? (
              "Submitting..."
            ) : (
              <>
                Submit enquiry
                <ArrowRight className="ml-2 h-5 w-5" />
              </>
            )}
          </Button>

          <p className="text-center text-xs text-muted-foreground">
            We respect your privacy. No spam calls.
          </p>
        </form>
  )
}
