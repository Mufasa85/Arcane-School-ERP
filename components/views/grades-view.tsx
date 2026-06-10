"use client"

import { useMemo, useState } from "react"
import { Save } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { PageHeader, StatusPill } from "@/components/page-header"
import { useApp } from "@/lib/app-context"
import { students as allStudents, classes } from "@/lib/data"

export function GradesView() {
  const { currentSchool } = useApp()
  const sid = currentSchool.id
  const schoolClasses = useMemo(() => classes.filter((c) => c.schoolId === sid), [sid])
  const [classId, setClassId] = useState(schoolClasses[0]?.id ?? "")

  const roster = useMemo(
    () => allStudents.filter((s) => s.classId === classId).slice(0, 12),
    [classId],
  )

  // grades keyed by student id: { interro, exam }
  const [grades, setGrades] = useState<Record<string, { interro: number; exam: number }>>({})

  const getG = (id: string, seed: number) => {
    return grades[id] ?? { interro: 10 + (seed % 8), exam: 9 + ((seed * 2) % 9) }
  }

  const computed = roster
    .map((s, i) => {
      const g = getG(s.id, i + 3)
      // average: interro 40%, exam 60%, scaled /20
      const avg = +(g.interro * 0.4 + g.exam * 0.6).toFixed(2)
      const pct = Math.round((avg / 20) * 100)
      return { student: s, ...g, avg, pct }
    })
    .sort((a, b) => b.avg - a.avg)

  const update = (id: string, field: "interro" | "exam", value: number, seed: number) => {
    const base = getG(id, seed)
    setGrades((p) => ({ ...p, [id]: { ...base, [field]: Math.max(0, Math.min(20, value)) } }))
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Notes et évaluations"
        description="Encodez les interrogations et examens. Moyenne, pourcentage et rang calculés automatiquement."
        actions={
          <Button className="gap-2">
            <Save className="size-4" />
            Enregistrer
          </Button>
        }
      />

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

      <Card className="overflow-hidden p-0">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-14">Rang</TableHead>
                <TableHead>Élève</TableHead>
                <TableHead className="w-28">Interro /20</TableHead>
                <TableHead className="w-28">Examen /20</TableHead>
                <TableHead className="w-24">Moyenne</TableHead>
                <TableHead className="w-24">%</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {computed.map((row, idx) => (
                <TableRow key={row.student.id}>
                  <TableCell>
                    {idx === 0 ? (
                      <StatusPill label={`${idx + 1}er`} brand />
                    ) : (
                      <span className="text-sm font-medium tabular-nums">{idx + 1}e</span>
                    )}
                  </TableCell>
                  <TableCell className="font-medium">
                    {row.student.firstName} {row.student.lastName}
                  </TableCell>
                  <TableCell>
                    <Input
                      type="number"
                      min={0}
                      max={20}
                      value={row.interro}
                      onChange={(e) =>
                        update(row.student.id, "interro", Number(e.target.value), idx + 3)
                      }
                      className="h-8 w-20"
                    />
                  </TableCell>
                  <TableCell>
                    <Input
                      type="number"
                      min={0}
                      max={20}
                      value={row.exam}
                      onChange={(e) =>
                        update(row.student.id, "exam", Number(e.target.value), idx + 3)
                      }
                      className="h-8 w-20"
                    />
                  </TableCell>
                  <TableCell className="font-semibold tabular-nums">{row.avg}</TableCell>
                  <TableCell className="tabular-nums text-muted-foreground">{row.pct}%</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Card>
    </div>
  )
}
