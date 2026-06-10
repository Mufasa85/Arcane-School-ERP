"use client"

import { useMemo, useState } from "react"
import { Printer, Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { PageHeader } from "@/components/page-header"
import { SchoolLogo } from "@/components/school-logo"
import { useApp } from "@/lib/app-context"
import { students as allStudents, classes, courses as allCourses } from "@/lib/data"

export function ReportCardView() {
  const { currentSchool } = useApp()
  const sid = currentSchool.id
  const schoolClasses = useMemo(() => classes.filter((c) => c.schoolId === sid), [sid])
  const [classId, setClassId] = useState(schoolClasses[0]?.id ?? "")
  const roster = useMemo(
    () => allStudents.filter((s) => s.classId === classId),
    [classId],
  )
  const [studentId, setStudentId] = useState(roster[0]?.id ?? "")

  const student = roster.find((s) => s.id === studentId) ?? roster[0]
  const cls = schoolClasses.find((c) => c.id === classId)
  const courseList = allCourses.filter((c) => c.schoolId === sid).slice(0, 6)

  // deterministic grades for this student
  const seed = student ? student.id.length + roster.indexOf(student) : 0
  const rows = courseList.map((co, i) => {
    const interro = 10 + ((seed + i * 3) % 9)
    const exam = 9 + ((seed * 2 + i * 5) % 10)
    const total = +(interro * 0.4 + exam * 0.6).toFixed(1)
    return { course: co.name, coef: co.coefficient, interro, exam, total }
  })
  const weighted = rows.reduce((s, r) => s + r.total * r.coef, 0)
  const coefSum = rows.reduce((s, r) => s + r.coef, 0)
  const general = +(weighted / coefSum).toFixed(2)
  const pct = Math.round((general / 20) * 100)
  const rank = (roster.indexOf(student) % 5) + 1

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Bulletins"
        description="Aperçu et impression du bulletin scolaire officiel."
        actions={
          <>
            <Button variant="outline" className="gap-2" onClick={() => window.print()}>
              <Printer className="size-4" />
              Imprimer
            </Button>
            <Button className="gap-2">
              <Download className="size-4" />
              Export PDF
            </Button>
          </>
        }
      />

      <div className="flex flex-col gap-3 sm:flex-row print:hidden">
        <Select
          value={classId}
          onValueChange={(v) => {
            setClassId(v)
            const r = allStudents.filter((s) => s.classId === v)
            setStudentId(r[0]?.id ?? "")
          }}
        >
          <SelectTrigger className="w-full sm:w-56">
            <SelectValue placeholder="Classe" />
          </SelectTrigger>
          <SelectContent>
            {schoolClasses.map((c) => (
              <SelectItem key={c.id} value={c.id}>
                {c.level} {c.section}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={studentId} onValueChange={setStudentId}>
          <SelectTrigger className="w-full sm:w-64">
            <SelectValue placeholder="Élève" />
          </SelectTrigger>
          <SelectContent>
            {roster.map((s) => (
              <SelectItem key={s.id} value={s.id}>
                {s.firstName} {s.lastName}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Bulletin sheet */}
      <Card className="mx-auto w-full max-w-3xl p-8 sm:p-10">
        {/* header */}
        <div className="flex items-start justify-between border-b border-border pb-5">
          <div className="flex items-center gap-3">
            <SchoolLogo text={currentSchool.logoText} size="lg" />
            <div>
              <h3 className="text-lg font-bold tracking-tight">{currentSchool.name}</h3>
              <p className="text-xs text-muted-foreground">{currentSchool.address}</p>
              <p className="text-xs text-muted-foreground">
                {currentSchool.phone} · {currentSchool.email}
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm font-semibold uppercase tracking-wide">Bulletin</p>
            <p className="text-xs text-muted-foreground">Année {currentSchool.schoolYear}</p>
            <p className="text-xs text-muted-foreground">1er Trimestre</p>
          </div>
        </div>

        {/* student info */}
        <div className="flex items-center justify-between py-5">
          <div className="flex items-center gap-4">
            <div className="flex size-16 items-center justify-center rounded-md bg-muted text-lg font-semibold">
              {student ? (student.firstName[0] + student.lastName[0]).toUpperCase() : "—"}
            </div>
            <dl className="text-sm">
              <div className="flex gap-2">
                <dt className="text-muted-foreground">Élève :</dt>
                <dd className="font-medium">
                  {student?.firstName} {student?.lastName}
                </dd>
              </div>
              <div className="flex gap-2">
                <dt className="text-muted-foreground">Matricule :</dt>
                <dd className="font-mono text-xs">{student?.matricule}</dd>
              </div>
              <div className="flex gap-2">
                <dt className="text-muted-foreground">Classe :</dt>
                <dd className="font-medium">
                  {cls?.level} {cls?.section}
                </dd>
              </div>
            </dl>
          </div>
          <div
            className="rounded-lg px-4 py-3 text-center"
            style={{ backgroundColor: "var(--brand-muted)" }}
          >
            <p className="text-xs text-muted-foreground">Moyenne générale</p>
            <p className="text-2xl font-bold tabular-nums" style={{ color: "var(--brand)" }}>
              {general}/20
            </p>
            <p className="text-xs text-muted-foreground">
              {rank}e / {roster.length} · {pct}%
            </p>
          </div>
        </div>

        {/* grades table */}
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="border-y border-border text-left">
              <th className="py-2 font-medium">Cours</th>
              <th className="py-2 text-center font-medium">Coef.</th>
              <th className="py-2 text-center font-medium">Interro</th>
              <th className="py-2 text-center font-medium">Examen</th>
              <th className="py-2 text-center font-medium">Total /20</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.course} className="border-b border-border">
                <td className="py-2">{r.course}</td>
                <td className="py-2 text-center text-muted-foreground tabular-nums">{r.coef}</td>
                <td className="py-2 text-center tabular-nums">{r.interro}</td>
                <td className="py-2 text-center tabular-nums">{r.exam}</td>
                <td className="py-2 text-center font-semibold tabular-nums">{r.total}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td colSpan={4} className="py-2 text-right font-medium">
                Moyenne générale
              </td>
              <td className="py-2 text-center font-bold tabular-nums">{general}</td>
            </tr>
          </tfoot>
        </table>

        {/* signature + stamp */}
        <div className="mt-8 flex items-end justify-between">
          <div className="text-center">
            <div className="mb-1 h-12 w-40 border-b border-dashed border-muted-foreground" />
            <p className="text-xs text-muted-foreground">Signature du Directeur</p>
            <p className="text-sm font-medium">{currentSchool.director}</p>
          </div>
          <div
            className="flex size-24 rotate-[-8deg] items-center justify-center rounded-full border-2 p-2 text-center text-[10px] font-semibold uppercase leading-tight"
            style={{ borderColor: "var(--brand)", color: "var(--brand)" }}
          >
            {currentSchool.shortName}
            <br />
            Cachet officiel
          </div>
        </div>
      </Card>
    </div>
  )
}
