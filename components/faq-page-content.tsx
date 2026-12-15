"use client"

import { useState, useSyncExternalStore } from "react"
import Link from "next/link"
import { JsonLd } from "@/components/json-ld"
import { Button } from "@/components/ui/button"
import { 
  ChevronDown,
  HelpCircle,
  Phone,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { faqPageSchema } from "@/lib/schema"
import { FaWhatsapp } from "react-icons/fa"

type FaqCategory = {
  id: string
  title: string
  faqs: {
    question: string
    answer: string
    link?: { href: string; label: string; native?: boolean }
  }[]
}

const faqCategories: FaqCategory[] = [
  {
    id: "general",
    title: "General Questions",
    faqs: [
      {
        question: "What should I share to get a quotation?",
        answer: "Share the full site address, property type, areas to cover, approximate device or point count and any existing equipment. Describe the problem you want to solve. Photos of the proposed mounting points can help, with private details removed. Keep passwords, recordings and employee records out of the enquiry.",
      },

      {
        question: "What types of security systems do you install?",
        answer: "Our existing service pages cover CCTV, biometric attendance, access control, video door phones, smart locks, networking, automation and general alarm solutions. Describe your required function so equipment compatibility and the exact work can be confirmed; a related enquiry option is not a promise that every specialist system is included."
      },
      {
        question: "Which areas do you serve?",
        answer: "We take security and networking enquiries in Lucknow. For a property outside Lucknow, share the site address so we can confirm visit and support availability before you make plans."
      },
      {
        question: "Do you provide free site visits?",
        answer: "Ask us to confirm whether an assessment is needed and whether it has a visit or travel charge before booking. The appointment details and written quote should identify any agreed charges."
      },
      {
        question: "How long does installation typically take?",
        answer: "Installation time depends on device count, cable routes, access and the work needed to configure and test the system. Ask for the expected schedule and any planned downtime before accepting the quote."
      },
    ]
  },
  {
    id: "cctv",
    title: "CCTV & Surveillance",
    faqs: [
      {
        question: "Are Wi-Fi cameras a good option for my home?",
        answer: "Wi-Fi cameras can suit a small setup with a strong signal and a suitable power source at each mount. Consider a wired system for several cameras or weak coverage. Check whether the model records to a memory card, a recorder or a cloud plan, and whether that plan has a subscription.",
      },
      {
        question: "Does a Wi-Fi camera need internet or a power cable?",
        answer: "Most plug-in Wi-Fi cameras still need a power cable. DVRs, NVRs and some Wi-Fi camera models can record locally while powered and offline if they have the right storage and settings. Remote viewing and cloud features usually need internet access.",
      },
      {"question": "What happens during a power cut?", "answer": "Cameras and the recorder need power. A suitable UPS can keep the system running for a limited time; backup duration depends on the equipment and battery size."},
      {"question": "How many cameras will my home need?", "answer": "Start with entrances, parking and important shared areas. The number depends on the layout and blind spots, so a site assessment is more useful than choosing a fixed package."},

      {
        question: "What is the difference between analog and IP cameras?",
        answer: "Analog and IP systems use different video and recording arrangements. Compare the actual cameras, recorder, cabling and required image detail before choosing or upgrading. Features, resolution and cost depend on the selected models, not only the system label."
      },
      {
        question: "Can I view CCTV on my phone when I am away?",
        answer: "Yes, if the camera or recorder supports remote viewing and the site has internet access. Confirm the supported app, who will own the account, which users need access and any recurring charges. Check live view and playback at handover. Keep passwords out of your enquiry.",
      },
      {
        question: "How many days of CCTV recordings can I keep?",
        answer: "Recording days depend on drive capacity, camera count, resolution and whether recording is continuous or motion-based. Share how many days you need and ask for a storage estimate based on the agreed settings. Verify playback and export before handover."
      },
      {
        question: "Which CCTV brand do you recommend?",
        answer: "The right choice depends on your site, the required coverage, existing equipment and budget. We discuss suitable models from brands such as CP Plus, Hikvision or Dahua for wired installations, and IMOU, EZVIZ or Tapo where a compatible Wi-Fi camera makes sense. Check the proposed model and warranty terms in your quotation.",
      },
      {
        question: "Do cameras work at night?",
        answer: "Night performance depends on the selected camera, lens, scene and lighting. Infrared and colour modes have different requirements. Check a representative night view and the required detail at the actual distance rather than assuming a fixed range or clear identification in all darkness."
      },
    ]
  },
  {
    id: "biometric",
    title: "Biometric Systems",
    faqs: [
      {
        question: "Can biometric attendance handle different employee shifts?",
        answer: "Shift support depends on the device and attendance software. Share your staff count, shift rules and required reports. Ask to see a sample report using dummy data before choosing equipment.",
        link: { href: "/services/biometric-attendance", label: "See biometric attendance setup" },
      },
      {
        question: "Should I choose fingerprint or face recognition attendance?",
        answer: "Fingerprint can suit staff who can reliably use a touch reader. Consider contactless face recognition if staff work with wet, dusty or gloved hands. Test the device in the intended lighting and confirm your shift, reporting and data-handling needs before choosing.",
        link: { href: "/services/biometric-attendance#selection-heading", label: "Compare fingerprint and face recognition attendance" },
      },
      {
        question: "Can biometric systems integrate with payroll software?",
        answer: "Confirm the device/software versions, licences and required export formats before ordering. Use test data to review a sample export with the payroll process. A device collecting attendance does not automatically establish direct compatibility with every HR or payroll platform."
      },
      {
        question: "What happens if the biometric device fails?",
        answer: "Offline recording, backup credentials and data recovery depend on the selected device and fault. Agree an alternative attendance process, backup responsibilities and support contact arrangements before use. Maintenance response commitments must be part of the written support scope."
      },
    ]
  },
  {
    id: "pricing",
    title: "Pricing & Payment",
    faqs: [
      {
        question: "How much does a 4-camera CCTV setup cost in Lucknow?",
        answer: "A 4-camera quote depends on the camera models, recording storage, cable routes and mounting conditions. Ask us to itemise the four cameras, a compatible DVR or NVR, storage, power, cables, connectors and installation. Share your property type, site location and proposed camera positions so we can confirm what the quote covers.",
        link: { href: "/services/cctv-surveillance#cctv-quote-checklist", label: "See What’s Included in a Four-Camera Quote", native: true },
      },
      {
        question: "What is a good budget CCTV setup for a home or shop?",
        answer: "Cover entrances and the areas you need to see first. Compare quotes for the same image detail, storage, installation and warranty terms to understand the trade-offs. Ask whether existing cables or the recorder can be reused, and check spare recorder channels if you plan to add cameras later.",
      },
      {
        question: "How do I pay, and what could a quotation or visit cost?",
        answer: "Agree the payment method, schedule and any quotation or assessment charge in writing before booking work. If you need instalments, ask what options and terms apply to your order.",
      },
      {
        question: "What is included in a CCTV quotation?",
        answer: "Check the written quote for equipment models, recorder, storage, cable lengths, installation, any app setup, testing and handover. Ask which tasks are excluded and how additional cabling, power work or other work will be approved.",
        link: { href: "/services/cctv-surveillance#service-scope", label: "See the CCTV installation scope" },
      },
    ]
  },
  {
    id: "warranty",
    title: "Warranty & AMC",
    faqs: [
      {
        question: "What warranty and AMC cover will I get?",
        answer: "Warranty assistance depends on the applicable product and service terms. A CCTV or IT AMC covers the equipment and work listed in the agreement. Check which preventive tasks, fault support, visits, labour and parts are included, and ask how to make a warranty claim.",
        link: { href: "/services/it-support-amc", label: "See maintenance scope and AMC options" },
      },
    ]
  },
  {
    id: "support",
    title: "Support & Service",
    faqs: [
      {"question": "How do I keep my camera account secure?", "answer": "Use a strong, unique password, enable two-step verification if supported and share access only with trusted people. Never share your password or OTP in chat."},
      {"question": "Can I get help learning to use the system?", "answer": "Ask our team to walk you through live view, playback and saving a recording. Tell us your device model so we can guide you through the correct steps."},

      {
        question: "Do you provide remote support?",
        answer: "Remote troubleshooting may be suitable for supported equipment and software issues when authorised access and connectivity are available. Agree permissions and access ownership first. Physical faults or cabling problems may require a separately arranged onsite assessment."
      },
      {
        question: "How quickly do you respond to service calls?",
        answer: "Response timing depends on the reported issue, location, site access and support arrangement. Confirm how to report a fault and whether a response time is included in your support terms.",
      },
      {
        question: "What should I send if my CCTV goes offline or stops recording?",
        answer: "Share the recorder and camera models, the symptoms, how many cameras are affected and when the issue started. Check camera and recorder power. If only the app is offline, also check the router and internet connection. Avoid a factory reset. A cropped error screenshot can help. Keep passwords, recordings and customer details out of it.",
      },
      {
        question: "Can you upgrade my old CCTV setup?",
        answer: "An upgrade may be possible if the cameras, recorder, power supply and cables are compatible and in usable condition. Share the current model numbers, cabling and functions you need. Ask which equipment can stay and whether the change will interrupt recording.",
      },
    ]
  },
]

const subscribeToClientRender = () => () => {}

export function FAQPageContent() {
  const [activeCategory, setActiveCategory] = useState("general")
  const interactive = useSyncExternalStore(subscribeToClientRender, () => true, () => false)

  return (
    <section className="py-16 lg:py-24">
      <JsonLd data={faqPageSchema(faqCategories.flatMap(category => category.faqs))} />
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-4 gap-12">
          <div>
            <div className="sticky top-24 space-y-2">
              <div hidden={!interactive}>
                <p id="faq-categories" className="font-semibold text-foreground mb-4">Categories</p>
                <div role="group" aria-labelledby="faq-categories" className="grid grid-cols-2 gap-2 lg:grid-cols-1">
                  {faqCategories.map((category) => (
                    <button
                      key={category.id}
                      type="button"
                      onClick={() => setActiveCategory(category.id)}
                      aria-pressed={activeCategory === category.id}
                      aria-controls={`faq-${category.id}`}
                      className={cn(
                        "w-full text-left px-4 py-3 rounded-lg text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                        activeCategory === category.id
                          ? "bg-accent text-accent-foreground font-medium"
                          : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                      )}
                    >
                      {category.title}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Quick Contact */}
              <div className="mt-8 p-4 rounded-xl bg-card border border-border/50">
                <HelpCircle className="h-8 w-8 text-brand-green mb-3" />
                <h4 className="font-semibold text-foreground mb-2">Still have questions?</h4>
                <p className="text-sm text-muted-foreground mb-4">
                  Our team is here to help you.
                </p>
                <div className="space-y-2">
                  <Button
                    size="sm"
                    className="w-full bg-accent hover:bg-accent/90 text-accent-foreground rounded-full"
                    asChild
                  >
                    <a href="tel:+919872133840">
                      <Phone className="mr-2 h-4 w-4" />
                      Call Us
                    </a>
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="w-full rounded-full border-accent/50 text-brand-green hover:bg-accent/10"
                    asChild
                  >
                    <a href="https://wa.me/919872133840" target="_blank" rel="noopener noreferrer">
                      <FaWhatsapp className="mr-2 h-4 w-4" />
                      WhatsApp
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <div id="faq-answers" className="min-w-0 space-y-10 lg:col-span-3">
            {faqCategories.map((category) => (
              <section
                key={category.id}
                id={`faq-${category.id}`}
                aria-labelledby={`faq-heading-${category.id}`}
                hidden={interactive && activeCategory !== category.id}
              >
                <h2 id={`faq-heading-${category.id}`} className="font-display text-2xl lg:text-3xl font-bold text-foreground mb-8">
                  {category.title}
                </h2>
                <div className="space-y-4">
                  {category.faqs.map((faq) => {
                    // The new checklist link uses native fragment navigation to move keyboard focus.
                    const AnswerLink = faq.link?.native ? "a" : Link
                    return (
                      <details key={faq.question} name={`faq-${category.id}`} className="group rounded-2xl bg-card border border-border/50 open:border-accent/50">
                        <summary className="cursor-pointer list-none rounded-2xl p-5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:p-6 [&::-webkit-details-marker]:hidden">
                          <h3 className="flex items-center justify-between gap-4 font-medium text-foreground">
                            {faq.question}
                            <ChevronDown aria-hidden="true" className="size-5 shrink-0 text-muted-foreground group-open:rotate-180 group-open:text-brand-green" />
                          </h3>
                        </summary>
                        <p className="px-5 pb-5 text-muted-foreground leading-relaxed sm:px-6 sm:pb-6">
                          {faq.answer}
                          {faq.link && (
                            <> <AnswerLink href={faq.link.href} className="font-semibold text-brand-green underline underline-offset-4">{faq.link.label}</AnswerLink>.</>
                          )}
                        </p>
                      </details>
                    )
                  })}
                </div>
              </section>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-20 p-8 lg:p-12 rounded-3xl bg-gradient-to-br from-primary/20 via-accent/10 to-primary/20 border border-border/50 text-center">
          <h3 className="font-display text-2xl lg:text-3xl font-bold text-foreground mb-4">
            Ready to Secure Your Property?
          </h3>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
            Tell us about your property and the problem you want to solve so we can discuss the right setup.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button
              size="lg"
              className="bg-accent hover:bg-accent/90 text-accent-foreground rounded-full px-8 shadow-lg shadow-accent/25"
              asChild
            >
              <Link href="/contact">Contact Us Now</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="rounded-full px-8"
              asChild
            >
              <Link href="/services">View Our Services</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
