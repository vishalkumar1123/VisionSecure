"use client"

import type { ReactElement } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { signOut } from "next-auth/react"
import { PopoverClose } from "@radix-ui/react-popover"
import {
  BarChart3,
  BookOpen,
  Bot,
  Cable,
  ChevronDown,
  ClipboardList,
  ContactRound,
  FileSearch,
  Files,
  Gauge,
  Globe,
  Headset,
  History,
  Inbox,
  LayoutDashboard,
  LogOut,
  MousePointer2,
  Search,
  Settings,
  UserCog,
  Users,
} from "lucide-react"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"

const menu = [
  { title: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
  { title: "Leads", href: "/admin/leads", icon: Users },
  { title: "Analytics", href: "/admin/analytics", icon: BarChart3 },
  { title: "Users", href: "/admin/users", icon: UserCog },
  { title: "Settings", href: "/admin/settings", icon: Settings },
  { title: "Activity Log", href: "/admin/activity-logs", icon: History },
]

const groups = [
  {
    title: "Website & Marketing",
    icon: Globe,
    links: [
      { title: "Website Overview", href: "/admin/website-analytics", icon: LayoutDashboard },
      { title: "Traffic Analytics", href: "/admin/website-analytics/traffic", icon: MousePointer2 },
      { title: "Google Search", href: "/admin/website-analytics/search", icon: Search },
      { title: "Keywords", href: "/admin/website-analytics/keywords", icon: FileSearch },
      { title: "Pages", href: "/admin/website-analytics/pages", icon: Files },
      { title: "Indexing", href: "/admin/website-analytics/indexing", icon: ClipboardList },
      { title: "Site Performance", href: "/admin/website-analytics/performance", icon: Gauge },
    ],
  },
  {
    title: "Customer Center",
    icon: Headset,
    links: [
      { title: "Inbox", href: "/admin/inbox", icon: Inbox },
      { title: "Customers", href: "/admin/customer-center/customers", icon: ContactRound },
      { title: "Requests", href: "/admin/customer-center/requests", icon: ClipboardList },
      { title: "AI Knowledge", href: "/admin/customer-center/knowledge", icon: BookOpen },
      { title: "AI Agent", href: "/admin/customer-center/agent", icon: Bot },
      { title: "Integrations", href: "/admin/settings/integrations", icon: Cable },
    ],
  },
]

const railItem = "admin-rail-item flex size-11 shrink-0 items-center justify-center rounded-full border border-transparent"
const listItem = "admin-nav-link flex min-h-10 items-center gap-2.5 rounded-xl border border-transparent px-2.5 py-2 text-sm font-medium"

function RailTooltip({ label, children }: { label: string; children: ReactElement }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>{children}</TooltipTrigger>
      <TooltipContent side="right" sideOffset={12} className="admin-dialog admin-rail-tooltip font-semibold">
        {label}
      </TooltipContent>
    </Tooltip>
  )
}

export default function AdminSidebar({ compact = false, onNavigate }: { compact?: boolean; onNavigate?: () => void }) {
  const pathname = usePathname()
  const activeGroup = groups.find(group => group.links.some(link => link.href === pathname))

  const logout = (
    <button
      type="button"
      onClick={() => void signOut({ callbackUrl: "/admin/login" })}
      aria-label="Logout"
      className={cn("text-destructive hover:bg-destructive/10", compact ? railItem : "flex min-h-11 w-full items-center justify-center gap-3 rounded-xl border border-border px-4 py-2 text-sm font-medium")}
    >
      <LogOut className="size-[18px]" aria-hidden="true" />
      {!compact && "Logout"}
    </button>
  )

  return (
    <aside className={cn("admin-sidebar flex min-h-0 w-full flex-col overflow-hidden", compact ? "admin-rail" : "h-full")}>
      {compact ? (
        <div className="flex justify-center px-2 pt-2.5 pb-2">
          <RailTooltip label="VisionSecure Admin">
            <Link href="/admin/dashboard" className="admin-sidebar-brand grid size-11 place-items-center rounded-full" aria-label="VisionSecure Admin Dashboard">
              <Image src="/favicon.png" alt="" width={96} height={96} unoptimized className="size-8 object-contain" />
            </Link>
          </RailTooltip>
        </div>
      ) : (
        <div className="admin-sidebar-header border-b border-border p-4">
          <Link href="/admin/dashboard" onClick={onNavigate} className="admin-sidebar-brand flex justify-center rounded-xl p-2.5" aria-label="VisionSecure Admin Dashboard">
            <Image src="/images/Visionsecuretech_logo.png" alt="VisionSecure Smart Technologies" width={849} height={294} priority className="h-11 w-auto object-contain" />
          </Link>
          <p className="mt-3 text-center text-[11px] font-semibold uppercase tracking-[.14em] text-muted-foreground">Admin workspace</p>
        </div>
      )}

      <div className={cn("min-h-0 flex-1 overflow-y-auto overscroll-contain", compact ? "admin-rail-scroll px-2 py-1" : "px-3 py-4")}>
        <nav aria-label="Management navigation" className={compact ? "flex flex-col items-center gap-1" : "space-y-1.5"}>
          {menu.map(({ title, href, icon: Icon }) => {
            const isActive = !activeGroup && (pathname === href || pathname.startsWith(href + "/"))
            const link = (
              <Link
                key={href}
                href={href}
                onClick={onNavigate}
                aria-current={isActive ? "page" : undefined}
                aria-label={compact ? title : undefined}
                className={compact ? railItem : cn(listItem, "min-h-11 font-semibold")}
              >
                <Icon className="size-[19px] shrink-0" aria-hidden="true" />
                {!compact && title}
              </Link>
            )
            return compact ? <RailTooltip key={href} label={title}>{link}</RailTooltip> : link
          })}

          {groups.map(({ title, icon: Icon, links }) => {
            const isActive = activeGroup?.title === title
            const groupLinks = links.map(({ title: label, href, icon: LinkIcon }) => {
              const link = (
                <Link key={href} href={href} onClick={onNavigate} aria-current={pathname === href ? "page" : undefined} className={listItem}>
                  <LinkIcon className="size-4 shrink-0" aria-hidden="true" />
                  {label}
                </Link>
              )
              return compact ? <PopoverClose key={href} asChild>{link}</PopoverClose> : link
            })

            if (compact) {
              return (
                <Popover key={title}>
                  <RailTooltip label={title}>
                    <PopoverTrigger asChild>
                      <button type="button" aria-label={title} data-active={isActive || undefined} className={railItem}>
                        <Icon className="size-[19px]" aria-hidden="true" />
                      </button>
                    </PopoverTrigger>
                  </RailTooltip>
                  <PopoverContent side="right" align="start" sideOffset={14} aria-label={title} className="admin-dialog admin-rail-menu w-56 space-y-0.5 rounded-2xl p-2">
                    <p className="px-2.5 pt-1 pb-2 text-sm font-bold">{title}</p>
                    {groupLinks}
                  </PopoverContent>
                </Popover>
              )
            }

            return (
              <details key={title} open={isActive} className="group border border-border p-1.5">
                <summary className="flex cursor-pointer list-none items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-semibold [&::-webkit-details-marker]:hidden">
                  <Icon className="size-[18px] shrink-0 text-brand-ink" aria-hidden="true" />
                  <span className="flex-1">{title}</span>
                  <ChevronDown className="size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" aria-hidden="true" />
                </summary>
                <div className="space-y-0.5">{groupLinks}</div>
              </details>
            )
          })}
        </nav>
      </div>

      <div className={cn("border-t border-border", compact ? "mx-2 flex justify-center py-2.5" : "p-3.5")}>
        {compact ? <RailTooltip label="Logout">{logout}</RailTooltip> : logout}
      </div>
    </aside>
  )
}
