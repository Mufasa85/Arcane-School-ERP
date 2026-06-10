"use client"

import { useMemo, useState } from "react"
import { Plus, Search, Upload, MoreHorizontal, Pencil, Trash2, Eye } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { PageHeader, StatusPill } from "@/components/page-header"
import { useApp } from "@/lib/app-context"
import { students as allStudents, classes } from "@/lib/data"
import type { Student } from "@/lib/types"

function initials(s: Student) {
  return (s.firstName[0] + s.lastName[0]).toUpperCase()
}

export function StudentsView() {
  const { currentSchool } = useApp()
  const sid = currentSchool.id

  const schoolClasses = useMemo(() => classes.filter((c) => c.schoolId === sid), [sid])
  const baseStudents = useMemo(
    () => allStudents.filter((s) => s.schoolId === sid),
    [sid],
  )

  const [extra, setExtra] = useState<Student[]>([])
  const [removed, setRemoved] = useState<string[]>([])
  const [query, setQuery] = useState("")
  const [classFilter, setClassFilter] = useState("all")
  const [genderFilter, setGenderFilter] = useState("all")
  const [addOpen, setAddOpen] = useState(false)
  const [detail, setDetail] = useState<Student | null>(null)

  const list = useMemo(() => {
    return [...baseStudents, ...extra]
      .filter((s) => !removed.includes(s.id))
      .filter((s) => (classFilter === "all" ? true : s.classId === classFilter))
      .filter((s) => (genderFilter === "all" ? true : s.gender === genderFilter))
      .filter((s) => {
        if (!query.trim()) return true
        const q = query.toLowerCase()
        return (
          `${s.firstName} ${s.lastName}`.toLowerCase().includes(q) ||
          s.matricule.toLowerCase().includes(q)
        )
      })
  }, [baseStudents, extra, removed, classFilter, genderFilter, query])

  const className = (id: string) => {
    const c = schoolClasses.find((x) => x.id === id)
    return c ? `${c.level} ${c.section}` : "—"
  }

  function handleAdd(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const first = String(fd.get("firstName") || "")
    const last = String(fd.get("lastName") || "")
    const clsId = String(fd.get("classId") || schoolClasses[0]?.id)
    const newStudent: Student = {
      id: `new-${Date.now()}`,
      schoolId: sid,
      matricule: `${sid.slice(4, 7).toUpperCase()}-25${String(900 + extra.length).slice(0, 3)}`,
      firstName: first,
      lastName: last,
      gender: (String(fd.get("gender")) as "M" | "F") || "M",
      birthDate: String(fd.get("birthDate") || "2012-01-01"),
      classId: clsId,
      address: String(fd.get("address") || "Kinshasa"),
      guardian: String(fd.get("guardian") || "—"),
      guardianPhone: String(fd.get("guardianPhone") || "—"),
      status: "Actif",
      enrolledOn: new Date().toISOString().slice(0, 10),
    }
    setExtra((prev) => [newStudent, ...prev])
    setAddOpen(false)
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Gestion des élèves"
        description={`${list.length} élève(s) — ${currentSchool.shortName}`}
        actions={
          <>
            <Button variant="outline" className="gap-2">
              <Upload className="size-4" />
              Import Excel
            </Button>
            <Button className="gap-2" onClick={() => setAddOpen(true)}>
              <Plus className="size-4" />
              Ajouter un élève
            </Button>
          </>
        }
      />

      <Card className="p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Rechercher par nom ou matricule..."
              className="pl-9"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <Select value={classFilter} onValueChange={setClassFilter}>
            <SelectTrigger className="w-full sm:w-48">
              <SelectValue placeholder="Classe" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Toutes les classes</SelectItem>
              {schoolClasses.map((c) => (
                <SelectItem key={c.id} value={c.id}>
                  {c.level} {c.section}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={genderFilter} onValueChange={setGenderFilter}>
            <SelectTrigger className="w-full sm:w-36">
              <SelectValue placeholder="Sexe" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tous</SelectItem>
              <SelectItem value="M">Garçons</SelectItem>
              <SelectItem value="F">Filles</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </Card>

      <Card className="overflow-hidden p-0">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Élève</TableHead>
                <TableHead>Matricule</TableHead>
                <TableHead>Classe</TableHead>
                <TableHead>Sexe</TableHead>
                <TableHead>Tuteur</TableHead>
                <TableHead>Statut</TableHead>
                <TableHead className="w-12" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {list.length === 0 && (
                <TableRow>
                  <TableCell colSpan={7} className="py-10 text-center text-sm text-muted-foreground">
                    Aucun élève ne correspond à votre recherche.
                  </TableCell>
                </TableRow>
              )}
              {list.map((s) => (
                <TableRow
                  key={s.id}
                  className="cursor-pointer"
                  onClick={() => setDetail(s)}
                >
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="size-8">
                        <AvatarFallback className="bg-muted text-xs">{initials(s)}</AvatarFallback>
                      </Avatar>
                      <span className="font-medium">
                        {s.firstName} {s.lastName}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="font-mono text-xs text-muted-foreground">
                    {s.matricule}
                  </TableCell>
                  <TableCell>{className(s.classId)}</TableCell>
                  <TableCell>{s.gender === "M" ? "Garçon" : "Fille"}</TableCell>
                  <TableCell className="text-muted-foreground">{s.guardian}</TableCell>
                  <TableCell>
                    {s.status === "Actif" ? (
                      <StatusPill label="Actif" brand />
                    ) : (
                      <StatusPill label="Inactif" tone="neutral" />
                    )}
                  </TableCell>
                  <TableCell onClick={(e) => e.stopPropagation()}>
                    <DropdownMenu>
                      <DropdownMenuTrigger className="inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent text-sm font-medium whitespace-nowrap transition-all outline-none select-none hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50 size-8">
                        <MoreHorizontal className="size-4" />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => setDetail(s)}>
                          <Eye className="mr-2 size-4" />
                          Voir la fiche
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Pencil className="mr-2 size-4" />
                          Modifier
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          className="text-destructive focus:text-destructive"
                          onClick={() => setRemoved((p) => [...p, s.id])}
                        >
                          <Trash2 className="mr-2 size-4" />
                          Supprimer
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Card>

      {/* Add dialog */}
      <Dialog open={addOpen} onOpenChange={setAddOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Ajouter un élève</DialogTitle>
            <DialogDescription>Inscrivez un nouvel élève dans {currentSchool.shortName}.</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleAdd} className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="firstName">Prénom</Label>
              <Input id="firstName" name="firstName" required />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="lastName">Nom</Label>
              <Input id="lastName" name="lastName" required />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="gender">Sexe</Label>
              <Select name="gender" defaultValue="M">
                <SelectTrigger id="gender">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="M">Garçon</SelectItem>
                  <SelectItem value="F">Fille</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="birthDate">Date de naissance</Label>
              <Input id="birthDate" name="birthDate" type="date" />
            </div>
            <div className="col-span-2 flex flex-col gap-2">
              <Label htmlFor="classId">Classe</Label>
              <Select name="classId" defaultValue={schoolClasses[0]?.id}>
                <SelectTrigger id="classId">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {schoolClasses.map((c) => (
                    <SelectItem key={c.id} value={c.id}>
                      {c.level} {c.section}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="guardian">Parent / Tuteur</Label>
              <Input id="guardian" name="guardian" />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="guardianPhone">Téléphone</Label>
              <Input id="guardianPhone" name="guardianPhone" />
            </div>
            <div className="col-span-2 flex flex-col gap-2">
              <Label htmlFor="address">Adresse</Label>
              <Input id="address" name="address" />
            </div>
            <DialogFooter className="col-span-2">
              <Button type="button" variant="outline" onClick={() => setAddOpen(false)}>
                Annuler
              </Button>
              <Button type="submit">Enregistrer</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Detail dialog */}
      <Dialog open={!!detail} onOpenChange={(o) => !o && setDetail(null)}>
        <DialogContent className="max-w-lg">
          {detail && (
            <>
              <DialogHeader>
                <DialogTitle>Fiche élève</DialogTitle>
              </DialogHeader>
              <div className="flex items-center gap-4">
                <Avatar className="size-16">
                  <AvatarFallback className="bg-muted text-lg">{initials(detail)}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-lg font-semibold">
                    {detail.firstName} {detail.lastName}
                  </p>
                  <p className="font-mono text-xs text-muted-foreground">{detail.matricule}</p>
                  <div className="mt-1">
                    {detail.status === "Actif" ? (
                      <StatusPill label="Actif" brand />
                    ) : (
                      <StatusPill label="Inactif" />
                    )}
                  </div>
                </div>
              </div>
              <dl className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
                <Field label="Sexe" value={detail.gender === "M" ? "Garçon" : "Fille"} />
                <Field label="Date de naissance" value={detail.birthDate} />
                <Field label="Classe" value={className(detail.classId)} />
                <Field label="Inscrit le" value={detail.enrolledOn} />
                <Field label="Parent / Tuteur" value={detail.guardian} />
                <Field label="Téléphone" value={detail.guardianPhone} />
                <Field label="Adresse" value={detail.address} full />
              </dl>
              <DialogFooter>
                <Button variant="outline" onClick={() => setDetail(null)}>
                  Fermer
                </Button>
                <Button>
                  <Pencil className="mr-2 size-4" />
                  Modifier
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}

function Field({ label, value, full }: { label: string; value: string; full?: boolean }) {
  return (
    <div className={full ? "col-span-2" : ""}>
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className="font-medium">{value}</dd>
    </div>
  )
}
