"use client"

import { useMemo, useState } from "react"
import { useApp } from "@/lib/app-context"
import { payments as allPayments, students as allStudents, classes } from "@/lib/data"
import { PageHeader, StatusPill } from "@/components/page-header"
import { StatCard } from "@/components/stat-card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"
import { Wallet, TrendingDown, CircleCheck, Clock, Search, Plus, Receipt, Printer } from "lucide-react"
import type { Payment } from "@/lib/types"

function money(n: number) {
  return new Intl.NumberFormat("fr-FR", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n)
}

export function FinanceView() {
  const { currentSchool: school } = useApp()
  const [query, setQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("Tous")
  const [receipt, setReceipt] = useState<Payment | null>(null)

  const schoolStudents = useMemo(
    () => allStudents.filter((s) => s.schoolId === school.id),
    [school.id],
  )
  const studentName = (id: string) => {
    const s = schoolStudents.find((x) => x.id === id)
    return s ? `${s.firstName} ${s.lastName}` : "—"
  }
  const studentClass = (id: string) => {
    const s = schoolStudents.find((x) => x.id === id)
    const c = classes.find((cl) => cl.id === s?.classId)
    return c ? `${c.level} ${c.section}` : "—"
  }

  const schoolPayments = useMemo(
    () => allPayments.filter((p) => p.schoolId === school.id),
    [school.id],
  )

  const stats = useMemo(() => {
    const collected = schoolPayments.reduce((acc, p) => acc + p.amount, 0)
    const expected = schoolPayments.reduce((acc, p) => acc + p.total, 0)
    const debt = expected - collected
    const paidCount = schoolPayments.filter((p) => p.status === "Payé").length
    const lateCount = schoolPayments.filter((p) => p.status === "En retard").length
    return { collected, expected, debt, paidCount, lateCount, rate: expected ? Math.round((collected / expected) * 100) : 0 }
  }, [schoolPayments])

  const filtered = useMemo(() => {
    return schoolPayments.filter((p) => {
      const matchQuery = studentName(p.studentId).toLowerCase().includes(query.toLowerCase())
      const matchStatus = statusFilter === "Tous" || p.status === statusFilter
      return matchQuery && matchStatus
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [schoolPayments, query, statusFilter])

  const debtors = useMemo(
    () => schoolPayments.filter((p) => p.status !== "Payé").sort((a, b) => (b.total - b.amount) - (a.total - a.amount)),
    [schoolPayments],
  )

  const methodData = useMemo(() => {
    const map: Record<string, number> = { Espèces: 0, "Mobile Money": 0, Virement: 0 }
    schoolPayments.forEach((p) => (map[p.method] += p.amount))
    return Object.entries(map).map(([method, montant]) => ({ method, montant }))
  }, [schoolPayments])

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Finance"
        description="Frais scolaires, paiements, reçus et créances."
        action={
          <Dialog>
            <DialogTrigger asChild>
              <Button className="gap-2">
                <Plus className="size-4" />
                Enregistrer un paiement
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Nouveau paiement</DialogTitle>
              </DialogHeader>
              <div className="grid gap-4 py-2">
                <div className="grid gap-2">
                  <Label>Élève</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionner un élève" />
                    </SelectTrigger>
                    <SelectContent>
                      {schoolStudents.slice(0, 20).map((s) => (
                        <SelectItem key={s.id} value={s.id}>
                          {s.firstName} {s.lastName}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label>Montant (USD)</Label>
                    <Input type="number" placeholder="600" />
                  </div>
                  <div className="grid gap-2">
                    <Label>Mode</Label>
                    <Select defaultValue="Espèces">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Espèces">Espèces</SelectItem>
                        <SelectItem value="Mobile Money">Mobile Money</SelectItem>
                        <SelectItem value="Virement">Virement</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button>Enregistrer</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Encaissé" value={money(stats.collected)} icon={Wallet} hint={`${stats.rate}% du prévu`} />
        <StatCard label="Créances" value={money(stats.debt)} icon={TrendingDown} hint={`${stats.lateCount} en retard`} />
        <StatCard label="Paiements complets" value={stats.paidCount} icon={CircleCheck} />
        <StatCard label="Prévu (année)" value={money(stats.expected)} icon={Clock} />
      </div>

      <Tabs defaultValue="paiements" className="w-full">
        <TabsList>
          <TabsTrigger value="paiements">Paiements</TabsTrigger>
          <TabsTrigger value="creances">Créances</TabsTrigger>
          <TabsTrigger value="rapport">Rapport</TabsTrigger>
        </TabsList>

        <TabsContent value="paiements" className="mt-4">
          <Card>
            <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <CardTitle className="text-base">Historique des paiements</CardTitle>
              <div className="flex flex-col gap-2 sm:flex-row">
                <div className="relative">
                  <Search className="absolute left-2.5 top-2.5 size-4 text-muted-foreground" />
                  <Input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Rechercher un élève..."
                    className="pl-8 sm:w-56"
                  />
                </div>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="sm:w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Tous">Tous les statuts</SelectItem>
                    <SelectItem value="Payé">Payé</SelectItem>
                    <SelectItem value="Partiel">Partiel</SelectItem>
                    <SelectItem value="En retard">En retard</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Élève</TableHead>
                      <TableHead>Classe</TableHead>
                      <TableHead>Mode</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead className="text-right">Payé</TableHead>
                      <TableHead className="text-right">Solde</TableHead>
                      <TableHead>Statut</TableHead>
                      <TableHead className="text-right">Reçu</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filtered.map((p) => (
                      <TableRow key={p.id}>
                        <TableCell className="font-medium">{studentName(p.studentId)}</TableCell>
                        <TableCell className="text-muted-foreground">{studentClass(p.studentId)}</TableCell>
                        <TableCell className="text-muted-foreground">{p.method}</TableCell>
                        <TableCell className="text-muted-foreground tabular-nums">{p.date}</TableCell>
                        <TableCell className="text-right tabular-nums">{money(p.amount)}</TableCell>
                        <TableCell className="text-right tabular-nums text-muted-foreground">
                          {money(p.total - p.amount)}
                        </TableCell>
                        <TableCell>
                          <StatusPill label={p.status} tone={p.status === "Payé" ? "solid" : p.status === "En retard" ? "outline" : "neutral"} />
                        </TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="icon" onClick={() => setReceipt(p)}>
                            <Receipt className="size-4" />
                            <span className="sr-only">Voir le reçu</span>
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                    {filtered.length === 0 && (
                      <TableRow>
                        <TableCell colSpan={8} className="h-24 text-center text-muted-foreground">
                          Aucun paiement trouvé.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="creances" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Élèves avec solde impayé</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Élève</TableHead>
                      <TableHead>Classe</TableHead>
                      <TableHead className="text-right">Dû</TableHead>
                      <TableHead className="text-right">Payé</TableHead>
                      <TableHead className="text-right">Solde</TableHead>
                      <TableHead>Statut</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {debtors.map((p) => (
                      <TableRow key={p.id}>
                        <TableCell className="font-medium">{studentName(p.studentId)}</TableCell>
                        <TableCell className="text-muted-foreground">{studentClass(p.studentId)}</TableCell>
                        <TableCell className="text-right tabular-nums">{money(p.total)}</TableCell>
                        <TableCell className="text-right tabular-nums">{money(p.amount)}</TableCell>
                        <TableCell className="text-right tabular-nums font-medium">{money(p.total - p.amount)}</TableCell>
                        <TableCell>
                          <StatusPill label={p.status} tone={p.status === "Payé" ? "solid" : p.status === "En retard" ? "outline" : "neutral"} />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="rapport" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Encaissements par mode de paiement</CardTitle>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={{ montant: { label: "Montant", color: "var(--chart-1)" } }}
                className="h-72 w-full"
              >
                <BarChart data={methodData} margin={{ left: 8, right: 8 }}>
                  <CartesianGrid vertical={false} strokeDasharray="3 3" />
                  <XAxis dataKey="method" tickLine={false} axisLine={false} tickMargin={8} />
                  <YAxis tickLine={false} axisLine={false} width={48} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="montant" fill="var(--color-montant)" radius={6} />
                </BarChart>
              </ChartContainer>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Receipt dialog */}
      <Dialog open={!!receipt} onOpenChange={(o) => !o && setReceipt(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reçu de paiement</DialogTitle>
          </DialogHeader>
          {receipt && (
            <div className="rounded-lg border bg-card p-5 text-sm">
              <div className="flex items-center justify-between border-b pb-3">
                <div>
                  <p className="font-semibold">{school.name}</p>
                  <p className="text-xs text-muted-foreground">{school.address}</p>
                </div>
                <span className="font-mono text-xs text-muted-foreground">#{receipt.id.toUpperCase()}</span>
              </div>
              <dl className="grid grid-cols-2 gap-y-2 py-4">
                <dt className="text-muted-foreground">Élève</dt>
                <dd className="text-right font-medium">{studentName(receipt.studentId)}</dd>
                <dt className="text-muted-foreground">Classe</dt>
                <dd className="text-right">{studentClass(receipt.studentId)}</dd>
                <dt className="text-muted-foreground">Date</dt>
                <dd className="text-right tabular-nums">{receipt.date}</dd>
                <dt className="text-muted-foreground">Mode</dt>
                <dd className="text-right">{receipt.method}</dd>
              </dl>
              <div className="flex items-center justify-between border-t pt-3">
                <span className="font-medium">Montant payé</span>
                <span className="text-lg font-semibold tabular-nums">{money(receipt.amount)}</span>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" className="gap-2" onClick={() => window.print()}>
              <Printer className="size-4" />
              Imprimer
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
