"use client"

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react"
import { schools as initialSchools } from "@/lib/data"
import type { School } from "@/lib/types"

interface AppState {
  authenticated: boolean
  login: () => void
  logout: () => void
  schools: School[]
  updateSchool: (patch: Partial<School>) => void
  currentSchool: School
  setCurrentSchoolId: (id: string) => void
  theme: "light" | "dark"
  toggleTheme: () => void
}

const AppContext = createContext<AppState | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [authenticated, setAuthenticated] = useState(false)
  const [schools, setSchools] = useState<School[]>(initialSchools)
  const [currentSchoolId, setCurrentSchoolId] = useState(initialSchools[0].id)
  const [theme, setTheme] = useState<"light" | "dark">("light")

  const currentSchool = useMemo(
    () => schools.find((s) => s.id === currentSchoolId) ?? schools[0],
    [schools, currentSchoolId],
  )

  // Apply dark mode class
  useEffect(() => {
    const root = document.documentElement
    if (theme === "dark") root.classList.add("dark")
    else root.classList.remove("dark")
  }, [theme])

  // Helper to create a lighter version of OKLCH color for hover effects
  const lighterColor = (oklch: string, amount: number = 0.1): string => {
    const parts = oklch.split(" ")
    const l = parseFloat(parts[0])
    const c = parseFloat(parts[1])
    const h = parseFloat(parts[2])
    const newL = Math.min(l + amount, 0.98)
    return `${newL.toFixed(3)} ${c} ${h}`
  }

  // Helper to create a darker version of OKLCH color
  const darkerColor = (oklch: string, amount: number = 0.15): string => {
    const parts = oklch.split(" ")
    const l = parseFloat(parts[0])
    const c = parseFloat(parts[1])
    const h = parseFloat(parts[2])
    const newL = Math.max(l - amount, 0.15)
    return `${newL.toFixed(3)} ${c} ${h}`
  }

  // Apply the active school's brand accent as CSS variables
  useEffect(() => {
    const root = document.documentElement
    root.style.setProperty("--brand", `oklch(${currentSchool.brand})`)
    root.style.setProperty("--brand-foreground", `oklch(${currentSchool.brandForeground})`)
    const [l, c, h] = currentSchool.brand.split(" ")
    root.style.setProperty("--brand-muted", `oklch(${l} ${c} ${h} / 0.12)`)

    // Apply topbar colors
    root.style.setProperty("--topbar-bg", `oklch(${currentSchool.topbarBg})`)
    root.style.setProperty("--topbar-text", `oklch(${currentSchool.topbarText})`)
    root.style.setProperty("--topbar-icon", `oklch(${currentSchool.topbarIcon})`)
    root.style.setProperty("--topbar-accent", `oklch(${currentSchool.topbarAccent})`)
    
    // Apply topbar hover color (lighter version of accent)
    root.style.setProperty("--topbar-hover", `oklch(${lighterColor(currentSchool.topbarAccent, 0.15)})`)
    root.style.setProperty("--topbar-hover-bg", `oklch(${currentSchool.topbarAccent} / 0.08)`)

    // Apply sidebar colors
    root.style.setProperty("--sidebar-bg", `oklch(${currentSchool.sidebarBg})`)
    root.style.setProperty("--sidebar-text", `oklch(${currentSchool.sidebarText})`)
    root.style.setProperty("--sidebar-icon", `oklch(${currentSchool.sidebarIcon})`)
    root.style.setProperty("--sidebar-accent", `oklch(${currentSchool.sidebarAccent})`)
    
    // Apply sidebar hover colors (lighter versions)
    root.style.setProperty("--sidebar-hover", `oklch(${lighterColor(currentSchool.sidebarAccent, 0.15)})`)
    root.style.setProperty("--sidebar-hover-bg", `oklch(${currentSchool.sidebarAccent} / 0.12)`)
    root.style.setProperty("--sidebar-hover-text", "oklch(0.15 0 0)") // Black text on hover
    root.style.setProperty("--sidebar-active-bg", `oklch(${currentSchool.sidebarAccent} / 0.18)`)

    // Apply chart colors based on sidebar accent
    // Primary chart color = sidebar accent
    root.style.setProperty("--chart-1", `oklch(${currentSchool.sidebarAccent})`)
    // Secondary chart colors = variations of sidebar accent with different hues
    root.style.setProperty("--chart-2", `oklch(${darkerColor(currentSchool.sidebarAccent, 0.05)})`)
    root.style.setProperty("--chart-3", `oklch(${lighterColor(currentSchool.sidebarAccent, 0.1)})`)
    root.style.setProperty("--chart-4", `oklch(${currentSchool.sidebarAccent} / 0.7)`)
    root.style.setProperty("--chart-5", `oklch(${currentSchool.sidebarAccent} / 0.5)`)
  }, [currentSchool])

  const value: AppState = {
    authenticated,
    login: () => setAuthenticated(true),
    logout: () => setAuthenticated(false),
    schools,
    updateSchool: (patch) =>
      setSchools((prev) =>
        prev.map((s) => (s.id === currentSchoolId ? { ...s, ...patch } : s)),
      ),
    currentSchool,
    setCurrentSchoolId,
    theme,
    toggleTheme: () => setTheme((t) => (t === "light" ? "dark" : "light")),
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error("useApp must be used within AppProvider")
  return ctx
}
