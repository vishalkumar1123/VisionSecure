import Link from "next/link"
import { pageHeading, pageMetadata } from "@/lib/seo"
export const metadata = pageMetadata("/")
import { Navbar } from "@/components/navbar"
import { HeroSlider } from "@/components/hero-slider"
import { TrustSection } from "@/components/trust-section"
import { ServicesSection } from "@/components/services-section"
import { WhyChooseUs } from "@/components/why-choose-us"
import { TestimonialsSection } from "@/components/testimonials-section"
import { BrandsSection } from "@/components/brands-section"
import { CTABanner } from "@/components/cta-banner"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"
import { OfficeMap } from "@/components/office-map"

const planningLinkClass = "underline underline-offset-4"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <a href="#home" className="sr-only fixed left-4 top-4 z-[10000] rounded-lg bg-background p-3 text-foreground focus:not-sr-only">Skip to main content</a>
      <Navbar />
      <HeroSlider heading={pageHeading("/") ?? "VisionSecure Smart Technologies"} />
      <TrustSection />
      <ServicesSection />
      <section className="page-container pb-16 text-center [&>p]:mx-auto [&>p]:max-w-4xl" aria-labelledby="planning-heading">
        <h2 id="planning-heading" className="text-3xl font-bold">Plan the Right System for Your Lucknow Property</h2>
        <p className="mt-4 leading-7 text-muted-foreground">
          For a new installation or an upgrade, start with the rooms, entry points and people who will use the system.
          Share your full site address, any equipment you already use and the problem you want to solve.
          Your site layout, system capacity, cabling and equipment compatibility affect the equipment we recommend and the installation quote.
        </p>
        <p className="mt-4 leading-7 text-muted-foreground">
          For camera placement and recording storage, see{" "}
          <Link href="/services/cctv-surveillance" className={planningLinkClass}>CCTV Installation Planning</Link>.
          Explore <Link href="/services/networking-solutions" className={planningLinkClass}>LAN &amp; Structured Cabling</Link> for wired connections or{" "}
          <Link href="/services/biometric-attendance" className={planningLinkClass}>Biometric Attendance Setup</Link> for staff reporting.
          For equipment you already have, review{" "}
          <Link href="/services/it-support-amc" className={planningLinkClass}>Maintenance Scope &amp; AMC Options</Link> before requesting support.
        </p>
        <h3 className="mt-6 text-xl font-semibold">Which service should I choose for my property?</h3>
        <p className="mt-3 leading-7 text-muted-foreground">
          CCTV lets you monitor and record activity.{" "}
          <Link href="/services/access-control-system" className={planningLinkClass}>Access Control</Link> manages who can enter, while biometric attendance records when staff clock in and out.
          Wired LAN connects fixed equipment.{" "}
          <Link href="/services/wifi-mesh-networking" className={planningLinkClass}>Wi-Fi &amp; Mesh Coverage</Link> helps devices connect wirelessly around your property.
          Tell us your main priority in <Link href="/contact" className={planningLinkClass}>your enquiry</Link> and mention any other systems you want to connect.
        </p>
      </section>
      <WhyChooseUs />
      <TestimonialsSection />
      <BrandsSection />
      <CTABanner />
      <ContactSection />
      <section className="page-container pb-20"><OfficeMap /></section>
      <Footer />
    </main>
  )
}
