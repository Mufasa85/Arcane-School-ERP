"use client"

import { Check, ChevronsUpDown } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { SchoolLogo } from "@/components/school-logo"
import { useApp } from "@/lib/app-context"
import { cn } from "@/lib/utils"

export function SchoolSwitcher({ collapsed = false }: { collapsed?: boolean }) {
  const { schools, currentSchool, setCurrentSchoolId } = useApp()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className={cn(
          "flex w-full items-center gap-3 rounded-lg border border-border bg-card p-2 text-left transition-colors hover:bg-accent",
          collapsed && "justify-center",
        )}
      >
        <SchoolLogo text={currentSchool.logoText} logoUrl={currentSchool.logoUrl} size="sm" />
        {!collapsed && (
          <>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium leading-tight">{currentSchool.shortName}</p>
              <p className="truncate text-xs text-muted-foreground">{currentSchool.type}</p>
            </div>
            <ChevronsUpDown className="size-4 shrink-0 text-muted-foreground" />
          </>
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-64">
        <DropdownMenuLabel className="text-xs text-muted-foreground">
          Établissements
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        {schools.map((s) => (
          <DropdownMenuItem
            key={s.id}
            onClick={() => setCurrentSchoolId(s.id)}
            className="gap-3 py-2"
          >
            <SchoolLogo text={s.logoText} logoUrl={s.logoUrl} size="sm" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{s.shortName}</p>
              <p className="truncate text-xs text-muted-foreground">{s.type}</p>
            </div>
            {s.id === currentSchool.id && <Check className="size-4 shrink-0" />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
