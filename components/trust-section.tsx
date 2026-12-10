import { Award, Building2, Users, Wrench } from "lucide-react"

export const trustMetrics = {
  years: "5+",
  installations: "150+",
  clients: "200+",
}

const stats = [
  { icon: Award, value: trustMetrics.years, label: "Years of Experience", description: "Trusted expertise in Lucknow" },
  { icon: Building2, value: trustMetrics.installations, label: "Installations", description: "Across Lucknow & UP" },
  { icon: Users, value: trustMetrics.clients, label: "Happy Clients", description: "Homes & businesses secured" },
  { icon: Wrench, value: "100%", label: "Support", description: "Customer Assistance" },
]

export function TrustSection() {
  return <section className="relative overflow-hidden py-20 lg:py-24">
    <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/30 to-background dark:bg-none" />
    <div className="container relative z-10 mx-auto px-4 lg:px-8">
      <div className="grid grid-cols-2 gap-6 lg:grid-cols-4 lg:gap-8">
        {stats.map(stat => { const Icon = stat.icon; return <article key={stat.label} className="group relative rounded-2xl border border-border/50 bg-card p-6 text-center shadow-sm transition hover:-translate-y-1 hover:border-accent/50 hover:shadow-lg lg:p-8">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-brand-green"><Icon className="h-6 w-6" aria-hidden="true" /></div>
          <p className="font-display text-3xl font-bold text-foreground lg:text-4xl">{stat.value}</p>
          <h2 className="mt-2 font-semibold text-foreground">{stat.label}</h2>
          <p className="mt-1 text-sm text-muted-foreground">{stat.description}</p>
        </article> })}
      </div>
    </div>
  </section>
}
