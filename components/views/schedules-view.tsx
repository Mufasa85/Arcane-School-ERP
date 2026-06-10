"use client"

import { useMemo } from "react"
import { Printer } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { PageHeader } from "@/components/page-header"
import { useApp } from "@/lib/app-context"
import { courses as allCourses } from "@/lib/data"

const days = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi"]
const slots = ["08:00", "09:00", "10:15", "11:15", "13:00", "14:00"]

export function SchedulesView() {
  const { currentSchool } = useApp()
  const courseList = useMemo(
    () => allCourses.filter((c) => c.schoolId === currentSchool.id),
    [currentSchool.id],
  )

  const cell = (d: number, s: number) => {
    // deterministic pseudo-fill
    const idx = (d * 7 + s * 3) % (courseList.length + 2)
    if (idx >= courseList.length) return null
    return courseList[idx]
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Horaires"
        description={`Emploi du temps hebdomadaire — ${currentSchool.shortName}`}
        actions={
          <Button variant="outline" className="gap-2">
            <Printer className="size-4" />
            Imprimer
          </Button>
        }
      />
      <Card className="overflow-x-auto p-0">
        <table className="w-full min-w-[720px] border-collapse">
          <thead>
            <tr className="border-b border-border">
              <th className="w-20 p-3 text-left text-xs font-medium text-muted-foreground">
                Horaire
              </th>
              {days.map((d) => (
                <th key={d} className="p-3 text-left text-sm font-medium">
                  {d}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {slots.map((slot, si) => (
              <tr key={slot} className="border-b border-border last:border-0">
                <td className="p-3 align-top text-xs text-muted-foreground tabular-nums">{slot}</td>
                {days.map((d, di) => {
                  const c = cell(di, si)
                  return (
                    <td key={d} className="p-2 align-top">
                      {c ? (
                        <div
                          className="rounded-md border border-border p-2"
                          style={{ backgroundColor: "var(--brand-muted)" }}
                        >
                          <p className="text-sm font-medium" style={{ color: "var(--brand)" }}>
                            {c.name}
                          </p>
                          <p className="text-xs text-muted-foreground">{c.teacher}</p>
                        </div>
                      ) : (
                        <div className="rounded-md p-2 text-center text-xs text-muted-foreground">
                          —
                        </div>
                      )}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  )
}
