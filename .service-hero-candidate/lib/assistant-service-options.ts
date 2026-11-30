export const assistantServiceOptions = [
  { slug: "cctv-surveillance", title: "CCTV Surveillance" },
  { slug: "biometric-attendance", title: "Biometric Attendance" },
  { slug: "access-control-system", title: "Access Control System" },
  { slug: "networking-solutions", title: "Networking Solutions" },
  { slug: "wifi-mesh-networking", title: "WiFi & Mesh Networking" },
  { slug: "it-support-amc", title: "IT Support & AMC" },
  { slug: "server-networking-infrastructure", title: "Server & Networking Infrastructure" },
  { slug: "video-door-phone", title: "Video Door Phone" },
  { slug: "smart-door-locks", title: "Smart Door Locks" },
  { slug: "home-automation", title: "Home Automation" },
  { slug: "speaker-solutions", title: "Speaker Solutions" },
  { slug: "glass-break-alarm-system", title: "Glass Break Alarm System" },
  { slug: "emergency-alarm-system", title: "Emergency Alarm System" },
] as const

export const assistantServiceSlugs = assistantServiceOptions.map(option => option.slug) as [
  "cctv-surveillance",
  "biometric-attendance",
  "access-control-system",
  "networking-solutions",
  "wifi-mesh-networking",
  "it-support-amc",
  "server-networking-infrastructure",
  "video-door-phone",
  "smart-door-locks",
  "home-automation",
  "speaker-solutions",
  "glass-break-alarm-system",
  "emergency-alarm-system",
]

export type AssistantServiceSlug = (typeof assistantServiceOptions)[number]["slug"]
