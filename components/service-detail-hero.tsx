import Image from "next/image"
import Link from "next/link"
import {
  heroDescriptionClass,
  heroHeadingClass,
  heroLabelClass,
  heroPrimaryLinkClass,
  heroSecondaryLinkClass,
} from "@/lib/hero-styles"

type ServiceDetailHeroProps = {
  heading: string
  label: string
  description: string
  image: string
  imageAlt: string
  quoteHref: string
  quoteLabel: string
}

export function ServiceDetailHero({ heading, label, description, image, imageAlt, quoteHref, quoteLabel }: ServiceDetailHeroProps) {
  return (
    <section aria-labelledby="service-heading" className="bg-[#061b32] pt-[72px] text-white">
      <div className="relative isolate overflow-hidden">
        <Image src={image} alt={imageAlt} fill sizes="100vw" loading="eager" fetchPriority="high" className="object-cover object-center" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-linear-to-r from-[#03182e]/95 via-[#03182e]/85 to-[#03182e]/80 lg:to-[#03182e]/35" />
        <div className="page-container relative flex min-h-[29rem] items-center py-12 sm:min-h-[32rem] sm:py-16 lg:min-h-[36rem] lg:py-20">
          <div className="max-w-3xl">
            <p className={heroLabelClass}>{label}</p>
            <h1 id="service-heading" className={heroHeadingClass}>{heading}</h1>
            <p className={heroDescriptionClass}>{description}</p>
            <div className="mt-7 flex flex-wrap gap-4">
              <Link href={quoteHref} className={heroPrimaryLinkClass}>{quoteLabel}</Link>
              <a href="#service-scope" className={heroSecondaryLinkClass}>See What’s Included</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
