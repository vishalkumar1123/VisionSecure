import type { Metadata } from "next"
import { Inter, Manrope } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import Providers from "@/components/providers"
import { Toaster } from "@/components/ui/sonner"
import { PublicClickTracking } from "@/components/public-click-tracking"
import GoogleAnalytics from "@/components/google-analytics"
import ClarityProvider from "@/components/clarity"
import Schema from "@/components/schema"
import { FloatingSupport } from "@/components/floating-support"
import { SiteLanguage } from "@/components/site-language"

import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
})
export const metadata: Metadata = {
  metadataBase: new URL("https://visionsecuretech.in"),
  title:
    "VisionSecure Smart Technologies | CCTV, Biometric & Security Solutions",

  description:
    "Protect your home and business with advanced CCTV surveillance, biometric attendance, access control systems, and smart home automation solutions.",

  icons: {
    icon: { url: "/favicon.png", sizes: "96x96", type: "image/png" },
    apple: { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
  },

  openGraph: {
    title: "VisionSecure Smart Technologies",

    description:
      "Smart Security Solutions for Homes & Businesses",

    type: "website",

    siteName: "VisionSecure Smart Technologies",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className="scroll-smooth"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
    >
      {/* Grammarly and similar writing extensions may add body attributes before React hydrates. */}
      <body
        className={`${inter.variable} ${manrope.variable} font-sans antialiased`}
        suppressHydrationWarning
      >
      <ClarityProvider />
       <Schema />
         <Providers>
          <SiteLanguage />
          {children}
          <FloatingSupport />
          <Toaster richColors position="top-right" />
         </Providers>
         <PublicClickTracking />
         <GoogleAnalytics />
        {process.env.NODE_ENV === "production" && <Analytics />}
        
      </body>
    </html>
  )
}
