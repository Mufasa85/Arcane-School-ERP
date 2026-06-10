"use client"

import {
  GraduationCap,
  UserCog,
  School,
  ClipboardCheck,
  CreditCard,
  Award,
  Bell,
  Activity as ActivityIcon,
} from "lucide-react"
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
} from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import { StatCard } from "@/components/stat-card"
import { useApp } from "@/lib/app-context"
import {
  students,
  teachers,
  classes,
  payments,
  enrollmentTrend,
  paymentTrend,
  notifications,
  activities,
} from "@/lib/data"

const enrollConfig: ChartConfig = {
  eleves: { label: "Élèves", color: "var(--chart-2)" },
}
const payConfig: ChartConfig = {
  montant: { label: "Montant (USD)", color: "var(--chart-3)" },
}

export function DashboardView() {
  const { currentSchool } = useApp()
  const sid = currentSchool.id

  const schoolStudents = students.filter((s) => s.schoolId === sid)
  const schoolTeachers = teachers.filter((t) => t.schoolId === sid)
  const schoolClasses = classes.filter((c) => c.schoolId === sid)
  const schoolPayments = payments.filter((p) => p.schoolId === sid)
  const paidThisMonth = schoolPayments.reduce((sum, p) => sum + p.amount, 0)

  const enroll = enrollmentTrend[sid] ?? []
  const pay = paymentTrend[sid] ?? []
  const schoolNotifs = notifications.filter((n) => n.schoolId === sid)
  const schoolActs = activities.filter((a) => a.schoolId === sid)

  const stats = [
    { label: "Élèves inscrits", value: String(schoolStudents.length * 11), icon: GraduationCap, delta: 4, hint: "ce trimestre" },
    { label: "Enseignants", value: String(schoolTeachers.length), icon: UserCog, delta: 2, hint: "actifs" },
    { label: "Classes", value: String(schoolClasses.length), icon: School, hint: "ouvertes" },
    { label: "Présences du jour", value: "94%", icon: ClipboardCheck, delta: 1, hint: "vs hier" },
    { label: "Paiements du mois", value: `$${paidThisMonth.toLocaleString("fr-FR")}`, icon: CreditCard, delta: 8, hint: "encaissés" },
    { label: "Taux de réussite", value: "87%", icon: Award, delta: 3, hint: "1er trimestre" },
  ]

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map((s) => (
          <StatCard key={s.label} {...s} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Évolution des inscriptions</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer config={enrollConfig} className="h-[260px] w-full">
              <AreaChart data={enroll} margin={{ left: -16, right: 8, top: 8 }}>
                <defs>
                  <linearGradient id="fillEleves" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--color-eleves)" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="var(--color-eleves)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} strokeDasharray="3 3" />
                <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
                <YAxis tickLine={false} axisLine={false} tickMargin={8} width={40} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Area
                  dataKey="eleves"
                  type="monotone"
                  stroke="var(--color-eleves)"
                  strokeWidth={2}
                  fill="url(#fillEleves)"
                />
              </AreaChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Paiements mensuels</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer config={payConfig} className="h-[260px] w-full">
              <BarChart data={pay} margin={{ left: -8, right: 8, top: 8 }}>
                <CartesianGrid vertical={false} strokeDasharray="3 3" />
                <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
                <YAxis tickLine={false} axisLine={false} tickMargin={8} width={48} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="montant" fill="var(--color-montant)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Bell className="size-4 text-muted-foreground" />
              Notifications récentes
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-1">
            {schoolNotifs.map((n) => (
              <div
                key={n.id}
                className="flex items-start gap-3 rounded-lg px-2 py-2.5 transition-colors hover:bg-accent"
              >
                <span
                  className="mt-1.5 size-2 shrink-0 rounded-full"
                  style={{ backgroundColor: "var(--brand)" }}
                />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium">{n.title}</p>
                  <p className="text-sm text-muted-foreground text-pretty">{n.detail}</p>
                </div>
                <span className="shrink-0 text-xs text-muted-foreground">{n.time}</span>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <ActivityIcon className="size-4 text-muted-foreground" />
              Activités récentes
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col">
            {schoolActs.map((a, i) => (
              <div key={a.id} className="flex gap-3">
                <div className="flex flex-col items-center">
                  <span className="size-2 rounded-full bg-muted-foreground" />
                  {i < schoolActs.length - 1 && <span className="w-px flex-1 bg-border" />}
                </div>
                <div className="pb-4">
                  <p className="text-sm">
                    <span className="font-medium">{a.actor}</span>{" "}
                    <span className="text-muted-foreground">{a.action}</span>
                  </p>
                  <p className="text-xs text-muted-foreground">{a.time}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
