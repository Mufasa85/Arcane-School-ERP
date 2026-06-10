"use client"

import { useMemo, useState } from "react"
import { Plus, LayoutGrid, List, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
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
import { classes as allClasses } from "@/lib/data"
import { cn } from "@/lib/utils"

export function ClassesView() {
  const { currentSchool } = useApp()
  const [mode, setMode] = useState<"card" | "table">("card")

  const list = useMemo(
    () => allClasses.filter((c) => c.schoolId === currentSchool.id),
    [currentSchool.id],
  )

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Gestion des classes"
        description={`${list.length} classe(s) — ${currentSchool.shortName}`}
        actions={
          <>
            <div className="flex items-center rounded-md border border-border p-0.5">
              <Button
                variant="ghost"
                size="icon"
                className={cn("size-8", mode === "card" && "bg-accent")}
                onClick={() => setMode("card")}
                aria-label="Vue carte"
              >
                <LayoutGrid className="size-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className={cn("size-8", mode === "table" && "bg-accent")}
                onClick={() => setMode("table")}
                aria-label="Vue tableau"
              >
                <List className="size-4" />
              </Button>
            </div>
            <Button className="gap-2">
              <Plus className="size-4" />
              Nouvelle classe
            </Button>
          </>
        }
      />

      {mode === "card" ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {list.map((c) => {
            const pct = Math.round((c.enrolled / c.capacity) * 100)
            return (
              <Card key={c.id} className="p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-lg font-semibold tracking-tight">{c.level}</p>
                    <p className="text-sm text-muted-foreground">
                      Section {c.section}
                      {c.option !== "—" && ` · ${c.option}`}
                    </p>
                  </div>
                  <span
                    className="rounded-md px-2 py-1 text-xs font-medium"
                    style={{ backgroundColor: "var(--brand-muted)", color: "var(--brand)" }}
                  >
                    {c.enrolled}/{c.capacity}
                  </span>
                </div>
                <CardContent className="mt-4 flex flex-col gap-3 p-0">
                  <div>
                    <div className="mb-1 flex items-center justify-between text-xs text-muted-foreground">
                      <span>Effectif</span>
                      <span>{pct}%</span>
                    </div>
                    <Progress value={pct} className="h-1.5" />
                  </div>
                  <div className="flex items-center gap-2 border-t border-border pt-3 text-sm">
                    <User className="size-4 text-muted-foreground" />
                    <span className="text-muted-foreground">Titulaire :</span>
                    <span className="font-medium">{c.titulaire}</span>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      ) : (
        <Card className="overflow-hidden p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Niveau</TableHead>
                  <TableHead>Section</TableHead>
                  <TableHead>Option</TableHead>
                  <TableHead>Titulaire</TableHead>
                  <TableHead>Effectif</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {list.map((c) => (
                  <TableRow key={c.id}>
                    <TableCell className="font-medium">{c.level}</TableCell>
                    <TableCell>{c.section}</TableCell>
                    <TableCell className="text-muted-foreground">{c.option}</TableCell>
                    <TableCell>{c.titulaire}</TableCell>
                    <TableCell className="tabular-nums">
                      {c.enrolled}/{c.capacity}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </Card>
      )}
    </div>
  )
}
