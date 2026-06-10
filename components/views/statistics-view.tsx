"use client"

import { useMemo } from "react"
import { useApp } from "@/lib/app-context"
import { students, teachers, classes, payments, enrollmentTrend, paymentTrend } from "@/lib/data"
import { PageHeader } from "@/components/page-header"
import { StatCard } from "@/components/stat-card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart"
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, XAxis, YAxis } from "recharts"
import { GraduationCap, UserCog, School, Percent } from "lucide-react"
import type { ViewId } from "@/lib/nav"

const trendConfig: ChartConfig = {
  eleves: { label: "Élèves", color: "var(--chart-2)" },
  montant: { label: "Montant", color: "var(--chart-3)" },
}

export function StatisticsView({ mode }: { mode: ViewId }) {
  const { currentSchool } = useApp()
  const sid = currentSchool.id

  const sStudents = useMemo(() => students.filter((s) => s.schoolId === sid), [sid])
  const sClasses = useMemo(() => classes.filter((c) => c.schoolId === sid), [sid])
  const genderData = useMemo(() => {
    const m = sStudents.filter((s) => s.gender === "M").length
    const f = sStudents.length - m
    return [
      { name: "Garçons", value: m },
      { name: "Filles", value: f },
    ]
  }, [sStudents])

  const classDist = useMemo(
    () => sClasses.map((c) => ({ classe: `${c.level} ${c.section}`, eleves: c.enrolled })),
    [sClasses],
  )

  if (mode === "results") {
    const ranking = sClasses.map((c, i) => ({
      classe: `${c.level} ${c.section}`,
      moyenne: (11 + ((i * 7) % 6) + (i % 3) * 0.5).toFixed(2),
      reussite: 70 + ((i * 11) % 25),
    }))
    return (
      <div className="flex flex-col gap-6">
        <PageHeader title="Résultats" description="Synthèse des performances académiques par classe." />
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Moyennes et taux de réussite</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Classe</TableHead>
                  <TableHead className="text-right">Moyenne /20</TableHead>
                  <TableHead className="text-right">Taux de réussite</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {ranking.map((r) => (
                  <TableRow key={r.classe}>
                    <TableCell className="font-medium">{r.classe}</TableCell>
                    <TableCell className="text-right tabular-nums">{r.moyenne}</TableCell>
                    <TableCell className="text-right tabular-nums">{r.reussite}%</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Statistiques" description="Indicateurs clés et tendances de l'établissement." />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Élèves" value={sStudents.length} icon={GraduationCap} />
        <StatCard label="Enseignants" value={teachers.filter((t) => t.schoolId === sid).length} icon={UserCog} />
        <StatCard label="Classes" value={sClasses.length} icon={School} />
        <StatCard
          label="Taux d'occupation"
          value={`${Math.round(
            (sClasses.reduce((a, c) => a + c.enrolled, 0) /
              Math.max(1, sClasses.reduce((a, c) => a + c.capacity, 0))) * 100,
          )}%`}
          icon={Percent}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Évolution des effectifs</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer config={trendConfig} className="h-64 w-full">
              <AreaChart data={enrollmentTrend[sid]} margin={{ left: 4, right: 8 }}>
                <CartesianGrid vertical={false} strokeDasharray="3 3" />
                <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
                <YAxis tickLine={false} axisLine={false} width={36} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Area dataKey="eleves" type="monotone" stroke="var(--color-eleves)" fill="var(--color-eleves)" fillOpacity={0.15} />
              </AreaChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Répartition par genre</CardTitle>
          </CardHeader>
          <CardContent className="flex items-center justify-center">
            <ChartContainer
              config={{ Garçons: { label: "Garçons", color: "var(--chart-1)" }, Filles: { label: "Filles", color: "var(--chart-4)" } }}
              className="h-64 w-full"
            >
              <PieChart>
                <ChartTooltip content={<ChartTooltipContent />} />
                <Pie data={genderData} dataKey="value" nameKey="name" innerRadius={55} outerRadius={90} paddingAngle={2}>
                  <Cell fill="var(--chart-1)" />
                  <Cell fill="var(--chart-4)" />
                </Pie>
              </PieChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Effectif par classe</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer config={{ eleves: { label: "Élèves", color: "var(--chart-2)" } }} className="h-64 w-full">
              <BarChart data={classDist} margin={{ left: 4, right: 8 }}>
                <CartesianGrid vertical={false} strokeDasharray="3 3" />
                <XAxis dataKey="classe" tickLine={false} axisLine={false} tickMargin={8} fontSize={11} />
                <YAxis tickLine={false} axisLine={false} width={36} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="eleves" fill="var(--color-eleves)" radius={6} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
