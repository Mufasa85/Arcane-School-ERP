"use client"

import { cn } from "@/lib/utils"

export function SchoolLogo({
  text,
  logoUrl,
  size = "md",
  className,
}: {
  text: string
  logoUrl?: string
  size?: "sm" | "md" | "lg"
  className?: string
}) {
  const dims =
    size === "sm" ? "h-8 w-8 text-xs" : size === "lg" ? "h-14 w-14 text-lg" : "h-10 w-10 text-sm"
  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center rounded-lg font-semibold tracking-tight overflow-hidden",
        dims,
        className,
      )}
      style={{ backgroundColor: "var(--brand)", color: "var(--brand-foreground)" }}
      aria-hidden
    >
      {logoUrl ? (
        <img src={logoUrl} alt="Logo" className="size-full object-contain" />
      ) : (
        text
      )}
    </div>
  )
}
