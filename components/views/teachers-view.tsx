"use client"

import { useMemo, useState } from "react"
import { Plus, MoreHorizontal, Pencil, Ban, Mail, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { PageHeader, StatusPill } from "@/components/page-header"
import { useApp } from "@/lib/app-context"
import { teachers as allTeachers } from "@/lib/data"

export function TeachersView() {
  const { currentSchool } = useApp()
  const [disabled, setDisabled] = useState<string[]>([])

  const list = useMemo(
    () => allTeachers.filter((t) => t.schoolId === currentSchool.id),
    [currentSchool.id],
  )

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Gestion des enseignants"
        description={`${list.length} enseignant(s) — ${currentSchool.shortName}`}
        actions={
          <Button className="gap-2">
            <Plus className="size-4" />
            Ajouter un enseignant
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {list.map((t) => {
          const off = disabled.includes(t.id) || t.status === "Désactivé"
          return (
            <Card key={t.id} className="p-5">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <Avatar className="size-12">
                    <AvatarFallback className="bg-muted">
                      {(t.firstName[0] + t.lastName[0]).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium leading-tight">
                      {t.firstName} {t.lastName}
                    </p>
                    {off ? (
                      <StatusPill label="Désactivé" tone="neutral" />
                    ) : (
                      <StatusPill label="Actif" brand />
                    )}
                  </div>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger className="inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent text-sm font-medium whitespace-nowrap transition-all outline-none select-none hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50 size-8">
                    <MoreHorizontal className="size-4" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>
                      <Pencil className="mr-2 size-4" />
                      Modifier
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      className="text-destructive focus:text-destructive"
                      onClick={() =>
                        setDisabled((p) =>
                          p.includes(t.id) ? p.filter((x) => x !== t.id) : [...p, t.id],
                        )
                      }
                    >
                      <Ban className="mr-2 size-4" />
                      {off ? "Réactiver" : "Désactiver"}
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              <CardContent className="mt-4 flex flex-col gap-3 p-0">
                <div className="flex flex-wrap gap-1.5">
                  {t.subjects.map((s) => (
                    <Badge key={s} variant="secondary" className="font-normal">
                      {s}
                    </Badge>
                  ))}
                </div>
                <div className="flex flex-col gap-1.5 text-sm text-muted-foreground">
                  <span className="flex items-center gap-2">
                    <Mail className="size-3.5" /> {t.email}
                  </span>
                  <span className="flex items-center gap-2">
                    <Phone className="size-3.5" /> {t.phone}
                  </span>
                </div>
                <div className="flex items-center justify-between border-t border-border pt-3 text-sm">
                  <div>
                    <p className="text-xs text-muted-foreground">Salaire</p>
                    <p className="font-medium tabular-nums">${t.salary}/mois</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground">Ancienneté</p>
                    <p className="font-medium tabular-nums">{t.seniority} ans</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
