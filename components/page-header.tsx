"use client"

import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

export function PageHeader({
  title,
  description,
  actions,
  action,
}: {
  title: string
  description?: string
  actions?: ReactNode
  // Backward-compat for older components that used `action`.
  action?: ReactNode
}) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h2 className="text-xl font-semibold tracking-tight text-balance">{title}</h2>
        {description && (
          <p className="mt-1 text-sm text-muted-foreground text-pretty">{description}</p>
        )}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  )
}

const tones: Record<string, string> = {
  neutral: "bg-muted text-muted-foreground",
  solid: "",
  outline: "border border-border text-foreground",
}

export function StatusPill({
  label,
  tone = "neutral",
  brand = false,
}: {
  label: string
  tone?: keyof typeof tones
  brand?: boolean
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium",
        !brand && tones[tone],
      )}
      style={brand ? { backgroundColor: "var(--brand-muted)", color: "var(--brand)" } : undefined}
    >
      {label}
    </span>
  )
}
