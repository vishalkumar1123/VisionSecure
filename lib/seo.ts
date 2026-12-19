import type { Metadata } from "next"
import pages from "./seo-pages.json"
export const SITE_ORIGIN = "https://visionsecuretech.in"
export const pageHeading = (path: string) => pages.find(page => page.path === path)?.heading

const socialPreviewImage = {
  url: `${SITE_ORIGIN}/images/visionsecure-social-preview.jpg`,
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "VisionSecure Smart Technologies: CCTV, networking and access control in Lucknow",
}

export function pageMetadata(path: string): Metadata {
  const page = pages.find(page => page.path === path)
  if (!page) return {}
  const { title, description } = page
  const url = SITE_ORIGIN + path
  return {
<<<<<<< HEAD
    title,
    description,
    keywords: page.keywords,
    alternates: { canonical: url },
=======
    title: page.title,
    description: page.description,
    alternates: { canonical: SITE_ORIGIN + path },
>>>>>>> feat/seo-aeo-geo-local-improvements
    robots: { index: true, follow: true },
    openGraph: {
      title,
      description,
      url,
      type: "website",
      siteName: "VisionSecure Smart Technologies",
      images: [socialPreviewImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [socialPreviewImage],
    },
  }
}
