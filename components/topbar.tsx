"use client"

import { Menu, Search, Moon, Sun, Bell, LogOut, ChevronDown } from "lucide-react"
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { AppSidebar } from "@/components/app-sidebar"
import { useApp } from "@/lib/app-context"
import { viewLabels, type ViewId } from "@/lib/nav"
import { notifications } from "@/lib/data"

export function Topbar({
  view,
  onNavigate,
}: {
  view: ViewId
  onNavigate: (v: ViewId) => void
}) {
  const { currentSchool, theme, toggleTheme, logout } = useApp()
  const schoolNotifs = notifications.filter((n) => n.schoolId === currentSchool.id)

  return (
    <header
      className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b px-4 backdrop-blur md:px-6"
      style={{
        backgroundColor: "var(--topbar-bg)",
        borderColor: "var(--topbar-icon)",
      }}
    >
      {/* Mobile menu */}
      <Sheet>
        <SheetTrigger
          className="md:hidden inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent text-sm font-medium whitespace-nowrap transition-all outline-none select-none size-8"
          style={{ color: "var(--topbar-icon)" }}
          aria-label="Ouvrir le menu"
          onMouseEnter={(e) => {
            e.currentTarget.style.color = "var(--topbar-hover)"
            e.currentTarget.style.backgroundColor = "var(--topbar-hover-bg)"
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = "var(--topbar-icon)"
            e.currentTarget.style.backgroundColor = "transparent"
          }}
        >
          <Menu className="size-5" />
        </SheetTrigger>
        <SheetContent side="left" className="w-72 p-0">
          <SheetTitle className="sr-only">Navigation</SheetTitle>
          <AppSidebar view={view} onNavigate={onNavigate} />
        </SheetContent>
      </Sheet>

      <div className="hidden flex-col leading-tight md:flex">
        <h1 className="text-base font-semibold tracking-tight" style={{ color: "var(--topbar-text)" }}>
          {viewLabels[view]}
        </h1>
        <p className="text-xs" style={{ color: "var(--topbar-icon)" }}>{currentSchool.name}</p>
      </div>

      <div className="relative ml-auto hidden max-w-xs flex-1 sm:block">
        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2" style={{ color: "var(--topbar-icon)" }} />
        <Input placeholder="Rechercher..." className="h-9 pl-9" />
      </div>

      <Button
        variant="ghost"
        size="icon"
        onClick={toggleTheme}
        aria-label="Basculer le thème"
        className="transition-all duration-200"
        style={{ color: "var(--topbar-icon)" }}
        onMouseEnter={(e) => {
          e.currentTarget.style.color = "var(--topbar-hover)"
          e.currentTarget.style.backgroundColor = "var(--topbar-hover-bg)"
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.color = "var(--topbar-icon)"
          e.currentTarget.style.backgroundColor = "transparent"
        }}
      >
        {theme === "light" ? <Moon className="size-5" /> : <Sun className="size-5" />}
      </Button>

      {/* Notifications */}
      <DropdownMenu>
        <DropdownMenuTrigger
          className="relative inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent text-sm font-medium whitespace-nowrap transition-all duration-200 outline-none select-none size-8"
          style={{ color: "var(--topbar-icon)" }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = "var(--topbar-hover)"
            e.currentTarget.style.backgroundColor = "var(--topbar-hover-bg)"
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = "var(--topbar-icon)"
            e.currentTarget.style.backgroundColor = "transparent"
          }}
        >
          <Bell className="size-5" />
          {schoolNotifs.length > 0 && (
            <span
              className="absolute right-1.5 top-1.5 size-2 rounded-full"
              style={{ backgroundColor: "var(--topbar-accent)" }}
            />
          )}
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-80">
          <DropdownMenuLabel className="flex items-center justify-between">
            Notifications
            <Badge variant="secondary" className="text-[10px]">
              {schoolNotifs.length}
            </Badge>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          {schoolNotifs.slice(0, 5).map((n) => (
            <DropdownMenuItem key={n.id} className="flex flex-col items-start gap-0.5 py-2">
              <span className="text-sm font-medium">{n.title}</span>
              <span className="text-xs text-muted-foreground">{n.detail}</span>
              <span className="text-[11px] text-muted-foreground">{n.time}</span>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>

      {/* User menu */}
      <DropdownMenu>
        <DropdownMenuTrigger 
          className="flex items-center gap-2 rounded-full pl-1 outline-none transition-all duration-200"
          style={{ padding: "4px" }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = "var(--topbar-hover-bg)"
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = "transparent"
          }}
        >
          <Avatar className="size-8">
            <AvatarFallback
              style={{ backgroundColor: "var(--topbar-accent)", color: "var(--brand-foreground)" }}
              className="text-xs font-medium"
            >
              {currentSchool.director.split(" ").slice(-1)[0].slice(0, 2).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <ChevronDown className="hidden size-4 sm:block" style={{ color: "var(--topbar-icon)" }} />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56">
          <DropdownMenuLabel className="flex flex-col">
            <span className="text-sm font-medium">{currentSchool.director}</span>
            <span className="text-xs font-normal text-muted-foreground">Directeur</span>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={() => onNavigate("settings")}>
            Paramètres de l'école
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => onNavigate("users")}>Utilisateurs</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={logout} className="text-destructive focus:text-destructive">
            <LogOut className="mr-2 size-4" />
            Se déconnecter
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  )
}
