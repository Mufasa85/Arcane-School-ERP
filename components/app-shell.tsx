"use client"

import { useState } from "react"
import { useApp } from "@/lib/app-context"
import { LoginScreen } from "@/components/login-screen"
import { AppSidebar } from "@/components/app-sidebar"
import { Topbar } from "@/components/topbar"
import type { ViewId } from "@/lib/nav"

import { DashboardView } from "@/components/views/dashboard-view"
import { SettingsView } from "@/components/views/settings-view"
import { UsersView } from "@/components/views/users-view"
import { StudentsView } from "@/components/views/students-view"
import { TeachersView } from "@/components/views/teachers-view"
import { ClassesView } from "@/components/views/classes-view"
import { CoursesView } from "@/components/views/courses-view"
import { SchedulesView } from "@/components/views/schedules-view"
import { AttendanceView } from "@/components/views/attendance-view"
import { GradesView } from "@/components/views/grades-view"
import { ReportCardView } from "@/components/views/report-card-view"
import { FinanceView } from "@/components/views/finance-view"
import { CommunicationView } from "@/components/views/communication-view"
import { StatisticsView } from "@/components/views/statistics-view"

function ViewRouter({ view }: { view: ViewId }) {
  switch (view) {
    case "dashboard":
      return <DashboardView />
    case "settings":
      return <SettingsView />
    case "users":
    case "roles":
      return <UsersView />
    case "students":
      return <StudentsView />
    case "teachers":
      return <TeachersView />
    case "classes":
      return <ClassesView />
    case "courses":
      return <CoursesView />
    case "schedules":
      return <SchedulesView />
    case "attendance":
      return <AttendanceView />
    case "grades":
      return <GradesView />
    case "reportcard":
      return <ReportCardView />
    case "fees":
    case "payments":
    case "receipts":
    case "debts":
    case "finance-reports":
      return <FinanceView />
    case "sms":
    case "emails":
    case "notifications":
      return <CommunicationView mode={view} />
    case "results":
    case "statistics":
      return <StatisticsView mode={view} />
    default:
      return <DashboardView />
  }
}

export function AppShell() {
  const { authenticated } = useApp()
  const [view, setView] = useState<ViewId>("dashboard")

  if (!authenticated) return <LoginScreen />

  return (
    <div className="flex h-svh w-full overflow-hidden bg-background text-foreground">
      <aside className="hidden w-64 shrink-0 border-r border-sidebar-border md:block">
        <AppSidebar view={view} onNavigate={setView} />
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar view={view} onNavigate={setView} />
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          <div className="mx-auto max-w-7xl">
            <ViewRouter view={view} />
          </div>
        </main>
      </div>
    </div>
  )
}
