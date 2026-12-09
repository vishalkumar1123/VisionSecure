"use client"

import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { signOut } from "next-auth/react"

import {
  LayoutDashboard,
  ChevronDown,
  Users,
  BarChart3,
  Settings,
  LogOut,
  UserCog,
  History,
} from "lucide-react"

const menus = [
  {
    title: "Dashboard",
    href: "/admin/dashboard",
    icon: LayoutDashboard,
  },

  {
    title: "Leads",
    href: "/admin/leads",
    icon: Users,
  },

  {
    title: "Analytics",
    href: "/admin/analytics",
    icon: BarChart3,
  },

  {
    title: "Users",
    href: "/admin/users",
    icon: UserCog,
  },

  {
    title: "Settings",
    href: "/admin/settings",
    icon: Settings,
  },
  { title: "Activity Log", href: "/admin/activity-logs", icon: History },
]

export default function AdminSidebar({ onNavigate }: { onNavigate?: () => void }) {

  const pathname = usePathname()

  return (
    <aside className="admin-sidebar flex h-full min-h-0 w-full flex-col overflow-hidden">

      {/* HEADER */}
      <div className="border-b border-border p-4">
        <Link href="/admin/dashboard" className="admin-sidebar-brand flex justify-center rounded-xl p-2.5" aria-label="VisionSecure Admin Dashboard">
          <Image src="/images/Visionsecuretech_logo.png" alt="VisionSecure Smart Technologies" width={230} height={64} priority className="h-11 w-auto object-contain" />
        </Link>
        <p className="mt-3 text-center text-[11px] font-semibold uppercase tracking-[.14em] text-muted-foreground">Admin workspace</p>
      </div>

      {/* MENU */}
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-4">

        <nav aria-label="Management navigation" className="space-y-1.5">

          {menus.map((menu) => {

            const Icon = menu.icon

            const isActive =
              pathname === menu.href ||
              pathname.startsWith(menu.href + "/")

            return (
              <Link
                key={menu.href}
                onClick={onNavigate}
                aria-current={isActive ? "page" : undefined}
                href={menu.href}
                className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                <Icon className="size-[18px] shrink-0" aria-hidden="true" />

                <span>
                  {menu.title}
                </span>
              </Link>
            )
          })}

          <details open={pathname.startsWith("/admin/website-analytics")} className="group rounded-2xl border border-border p-1.5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-1 px-2 py-2 text-sm font-semibold [&::-webkit-details-marker]:hidden">Website &amp; Marketing <ChevronDown className="size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" aria-hidden="true" /></summary>
            <div className="space-y-1">{[["", "Website Overview"], ["/traffic", "Traffic Analytics"], ["/search", "Google Search"], ["/keywords", "Keywords"], ["/pages", "Pages"], ["/indexing", "Indexing"], ["/performance", "Site Performance"]].map(([suffix, title]) => <Link key={suffix} href={`/admin/website-analytics${suffix}`} onClick={onNavigate} aria-current={pathname === `/admin/website-analytics${suffix}` ? "page" : undefined} className={`block rounded-xl px-3 py-2 text-sm ${pathname === `/admin/website-analytics${suffix}` ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:bg-muted"}`}>{title}</Link>)}</div>
          </details>
          <details open={pathname.startsWith("/admin/customer-center") || pathname === "/admin/inbox"} className="group rounded-2xl border border-border p-1.5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-1 px-2 py-2 text-sm font-semibold [&::-webkit-details-marker]:hidden">Customer Center <ChevronDown className="size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" aria-hidden="true" /></summary>
            <div className="space-y-1">{[["/admin/inbox", "Inbox"], ["/admin/customer-center/customers", "Customers"], ["/admin/customer-center/requests", "Requests"], ["/admin/customer-center/knowledge", "AI Knowledge"], ["/admin/customer-center/agent", "AI Agent"], ["/admin/settings/integrations", "Integrations"]].map(([href, title]) => <Link key={href} href={href} onClick={onNavigate} aria-current={pathname === href ? "page" : undefined} className={`block rounded-xl px-3 py-2 text-sm ${pathname === href ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:bg-muted"}`}>{title}</Link>)}</div>
          </details>
        </nav>

      </div>

      {/* FOOTER */}
      <div className="border-t border-border p-3.5">

        <button
          onClick={() =>
            signOut({
              callbackUrl: "/admin/login",
            })
          }
          className="flex min-h-11 w-full items-center justify-center gap-3 rounded-xl border border-border px-4 py-3 text-sm font-medium text-destructive transition-colors hover:bg-destructive/10"
        >
          <LogOut className="size-[18px]" aria-hidden="true" />

          Logout
        </button>

      </div>

    </aside>
  )
}
