"use client"

import { useMemo, useState } from "react"
import { Download, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { PageHeader } from "@/components/page-header"
import { useApp } from "@/lib/app-context"
import { students as allStudents, classes } from "@/lib/data"
import { cn } from "@/lib/utils"

type Status = "Présent" | "Absent" | "Retard" | "Justifié"
const statuses: Status[] = ["Présent", "Absent", "Retard", "Justifié"]

export function AttendanceView() {
  const { currentSchool } = useApp()
  const sid = currentSchool.id
  const schoolClasses = useMemo(() => classes.filter((c) => c.schoolId === sid), [sid])
  const [classId, setClassId] = useState(schoolClasses[0]?.id ?? "")
  const [period, setPeriod] = useState("jour")

  const roster = useMemo(
    () => allStudents.filter((s) => s.classId === classId).slice(0, 12),
    [classId],
  )

  const [marks, setMarks] = useState<Record<string, Status>>({})

  const counts = statuses.map((st) => ({
    st,
    n: roster.filter((s) => (marks[s.id] ?? "Présent") === st).length,
  }))

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Présences"
        description="Marquez la présence des élèves et générez les rapports."
        actions={
          <Button variant="outline" className="gap-2">
            <Download className="size-4" />
            Rapport {period}
          </Button>
        }
      />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Select value={classId} onValueChange={setClassId}>
          <SelectTrigger className="w-full sm:w-64">
            <SelectValue placeholder="Choisir une classe" />
          </SelectTrigger>
          <SelectContent>
            {schoolClasses.map((c) => (
              <SelectItem key={c.id} value={c.id}>
                {c.level} {c.section}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Tabs value={period} onValueChange={setPeriod}>
          <TabsList>
            <TabsTrigger value="jour">Journalier</TabsTrigger>
            <TabsTrigger value="hebdo">Hebdomadaire</TabsTrigger>
            <TabsTrigger value="mois">Mensuel</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {counts.map(({ st, n }) => (
          <Card key={st} className="p-4">
            <p className="text-xs text-muted-foreground">{st}</p>
            <p className="mt-1 text-2xl font-semibold tabular-nums">{n}</p>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Appel — {roster.length} élèves</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-2">
          {roster.map((s) => {
            const current = marks[s.id] ?? "Présent"
            return (
              <div
                key={s.id}
                className="flex flex-col gap-3 rounded-lg border border-border p-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-center gap-3">
                  <Avatar className="size-8">
                    <AvatarFallback className="bg-muted text-xs">
                      {(s.firstName[0] + s.lastName[0]).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <span className="text-sm font-medium">
                    {s.firstName} {s.lastName}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {statuses.map((st) => {
                    const active = current === st
                    return (
                      <button
                        key={st}
                        onClick={() => setMarks((p) => ({ ...p, [s.id]: st }))}
                        className={cn(
                          "inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors",
                          active
                            ? "border-transparent"
                            : "border-border text-muted-foreground hover:bg-accent",
                        )}
                        style={
                          active
                            ? { backgroundColor: "var(--brand)", color: "var(--brand-foreground)" }
                            : undefined
                        }
                      >
                        {active && <Check className="size-3" />}
                        {st}
                      </button>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </CardContent>
      </Card>
    </div>
  )
}
