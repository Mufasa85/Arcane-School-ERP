"use client"

import { cn } from "@/lib/utils"
import { navGroups, type ViewId } from "@/lib/nav"
import { SchoolSwitcher } from "@/components/school-switcher"
import { useApp } from "@/lib/app-context"

export function AppSidebar({
  view,
  onNavigate,
  onItemClick,
}: {
  view: ViewId
  onNavigate: (v: ViewId) => void
  onItemClick?: () => void
}) {
  const { currentSchool } = useApp()
  
  return (
    <div
      className="flex h-full flex-col"
      style={{ backgroundColor: "var(--sidebar-bg)" }}
    >
      <div
        className="flex items-center gap-2 border-b px-4 py-4"
        style={{ borderColor: "color-mix(in oklch, var(--sidebar-icon) 20%, transparent)" }}
      >
        <div
          className="flex size-8 items-center justify-center rounded-md text-sm font-bold overflow-hidden"
          style={{ backgroundColor: "var(--sidebar-accent)", color: "var(--brand-foreground)" }}
        >
          {currentSchool.logoUrl ? (
            <img 
              src={currentSchool.logoUrl} 
              alt="Logo" 
              className="size-full object-contain"
            />
          ) : (
            currentSchool.logoText || "A"
          )}
        </div>
        <div className="leading-tight">
          <p className="text-sm font-semibold tracking-tight" style={{ color: "var(--sidebar-text)" }}>Arcane School</p>
          <p className="text-[11px]" style={{ color: "var(--sidebar-icon)" }}>ERP scolaire</p>
        </div>
      </div>

      <div className="px-3 py-3">
        <SchoolSwitcher />
      </div>

      <nav className="flex-1 overflow-y-auto px-3 pb-4">
        {navGroups.map((group) => (
          <div key={group.label} className="mb-4">
            <p className="px-2 pb-1.5 text-[11px] font-medium uppercase tracking-wide" style={{ color: "var(--sidebar-icon)" }}>
              {group.label}
            </p>
            <ul className="flex flex-col gap-0.5">
              {group.items.map((item) => {
                const Icon = item.icon
                const active = view === item.id
                return (
                  <li key={item.id}>
                    <button
                      onClick={() => {
                        onNavigate(item.id)
                        onItemClick?.()
                      }}
                      className={cn(
                        "flex w-full items-center gap-2.5 rounded-md px-2 py-1.5 text-sm transition-all duration-200",
                      )}
                      style={
                        active
                          ? {
                              backgroundColor: "var(--sidebar-active-bg)",
                              color: "0.15 0 0" // Black text when active
                            }
                          : {
                              color: "var(--sidebar-icon)",
                              backgroundColor: "transparent"
                            }
                      }
                      onMouseEnter={(e) => {
                        if (!active) {
                          e.currentTarget.style.backgroundColor = "var(--sidebar-hover-bg)"
                          e.currentTarget.style.color = "var(--sidebar-hover-text)"
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (!active) {
                          e.currentTarget.style.backgroundColor = "transparent"
                          e.currentTarget.style.color = "var(--sidebar-icon)"
                        }
                      }}
                    >
                      <Icon className="size-4 shrink-0" />
                      <span className="truncate">{item.label}</span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </nav>
    </div>
  )
}
