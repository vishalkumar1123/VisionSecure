import Link from "next/link"
import { ArrowRight, Clock, Mail, MapPin, Phone } from "lucide-react"
import { pageMetadata } from "@/lib/seo"
import { localBusinessSchema } from "@/lib/schema"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { AboutSlider } from "@/components/about/about-slider"
import { Button } from "@/components/ui/button"

export const metadata = pageMetadata("/about")

function formatHours(time: string) {
  const [hours, minutes] = time.split(":")
  const hour = Number(hours)
  return `${hour % 12 || 12}:${minutes} ${hour < 12 ? "AM" : "PM"}`
}

export default function AboutPage() {
  const { name, address, email, telephone, openingHoursSpecification } = localBusinessSchema
  const phone = telephone.replace(/^(\+91)(\d{5})(\d{5})$/, "$1 $2 $3")
  const street = address.streetAddress.split(", ")
  const telephoneHref = `tel:${telephone}`

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <AboutSlider />
      <section aria-labelledby="about-office" className="border-t border-border bg-secondary">
        <div className="page-container section-space">
          <header className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[.16em] text-brand-green">Location &amp; Contact</p>
            <h2 id="about-office" className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Where to Find Us in Lucknow</h2>
            <p className="mt-4 text-base leading-7 text-muted-foreground sm:text-lg">Planning an installation or need help with an existing system? Share your Lucknow locality, property type, and the service you need. We’ll help you decide whether a site visit is needed.</p>
          </header>

          <div className="mt-8 grid overflow-hidden rounded-2xl border border-border bg-card shadow-sm md:grid-cols-2">
            <div className="min-w-0 p-6 sm:p-8 lg:p-10">
              <div className="flex items-center gap-3">
                <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-brand-green"><MapPin className="size-5" aria-hidden="true" /></span>
                <h3 className="min-w-0 font-display text-lg font-bold text-foreground">{name}</h3>
              </div>
              <address className="mt-4 space-y-3 not-italic leading-7 text-muted-foreground">
                <p>
                  <span className="block">{street.slice(0, 3).join(", ")}</span>
                  <span className="block">{street.slice(3).join(", ")}</span>
                  <span className="block">{address.addressLocality}, {address.addressRegion} {address.postalCode}</span>
                </p>
                <a className="flex min-h-11 w-fit items-center gap-3 rounded-md font-semibold text-brand-ink underline underline-offset-4 hover:text-brand-green" href={telephoneHref}>
                  <Phone className="size-4 shrink-0" aria-hidden="true" />{phone}
                </a>
                <a className="flex min-h-11 min-w-0 w-fit max-w-full items-center gap-3 rounded-md font-semibold text-brand-ink underline underline-offset-4 hover:text-brand-green" href={`mailto:${email}`}>
                  <Mail className="size-4 shrink-0" aria-hidden="true" /><span className="min-w-0 break-words">{email}</span>
                </a>
              </address>
            </div>

            <div className="min-w-0 border-t border-border bg-secondary/65 p-6 sm:p-8 md:border-t-0 md:border-l lg:p-10">
              <div className="flex items-center gap-3">
                <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-brand-green"><Clock className="size-5" aria-hidden="true" /></span>
                <h3 className="font-display text-lg font-bold text-foreground">Office Hours</h3>
              </div>
              <dl className="mt-4 space-y-2 leading-7 text-muted-foreground">
                {openingHoursSpecification.map(({ dayOfWeek, opens, closes }) => {
                  const days = dayOfWeek.map(day => day.split("/").at(-1))
                  const label = days.length === 1 ? days[0] : `${days[0]} to ${days.at(-1)}`
                  return (
                    <div key={label} className="flex flex-wrap gap-x-2">
                      <dt className="font-semibold text-foreground">{label}:</dt>
                      <dd><time dateTime={opens}>{formatHours(opens)}</time> – <time dateTime={closes}>{formatHours(closes)}</time></dd>
                    </div>
                  )
                })}
              </dl>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild size="lg" className="min-h-11 w-full rounded-full bg-accent text-accent-foreground hover:bg-accent/90 sm:w-auto">
                  <Link href="/contact">Discuss Your Project <ArrowRight aria-hidden="true" /></Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="min-h-11 w-full rounded-full text-brand-ink sm:w-auto">
                  <a href={telephoneHref}><Phone aria-hidden="true" /> Call Us</a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  )
}
