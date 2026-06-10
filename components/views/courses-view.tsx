"use client"

import { useMemo } from "react"
import { Plus, BookOpen, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { PageHeader } from "@/components/page-header"
import { useApp } from "@/lib/app-context"
import { courses as allCourses } from "@/lib/data"

export function CoursesView() {
  const { currentSchool } = useApp()
  const list = useMemo(
    () => allCourses.filter((c) => c.schoolId === currentSchool.id),
    [currentSchool.id],
  )
  const totalHours = list.reduce((s, c) => s + c.hoursPerWeek, 0)

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Gestion des cours"
        description={`${list.length} matière(s) · ${totalHours}h hebdomadaires`}
        actions={
          <Button className="gap-2">
            <Plus className="size-4" />
            Ajouter un cours
          </Button>
        }
      />
      <Card className="overflow-hidden p-0">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Matière</TableHead>
                <TableHead>Coefficient</TableHead>
                <TableHead>Enseignant</TableHead>
                <TableHead>Heures / semaine</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {list.map((c) => (
                <TableRow key={c.id}>
                  <TableCell>
                    <div className="flex items-center gap-2.5 font-medium">
                      <span
                        className="flex size-8 items-center justify-center rounded-md"
                        style={{ backgroundColor: "var(--brand-muted)", color: "var(--brand)" }}
                      >
                        <BookOpen className="size-4" />
                      </span>
                      {c.name}
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="rounded-md bg-muted px-2 py-0.5 text-xs font-medium tabular-nums">
                      ×{c.coefficient}
                    </span>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{c.teacher}</TableCell>
                  <TableCell>
                    <span className="flex items-center gap-1.5 tabular-nums">
                      <Clock className="size-3.5 text-muted-foreground" />
                      {c.hoursPerWeek}h
                    </span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Card>
    </div>
  )
}
