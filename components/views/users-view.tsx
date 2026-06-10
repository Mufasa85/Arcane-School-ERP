"use client"

import { useMemo, useState } from "react"
import { useApp } from "@/lib/app-context"
import { users as allUsers } from "@/lib/data"
import { PageHeader, StatusPill } from "@/components/page-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, ShieldCheck } from "lucide-react"

const ROLE_PERMISSIONS: Record<string, string[]> = {
  Directeur: ["Accès total", "Gestion des utilisateurs", "Rapports", "Paramètres"],
  Administrateur: ["Élèves", "Enseignants", "Classes", "Présences"],
  Enseignant: ["Notes", "Présences de ses classes"],
  Comptable: ["Finance", "Paiements", "Reçus"],
  Secrétaire: ["Inscriptions", "Documents"],
}

function initials(name: string) {
  return name.split(" ").slice(0, 2).map((p) => p[0]).join("").toUpperCase()
}

export function UsersView() {
  const { currentSchool: school } = useApp()
  const [roleFilter, setRoleFilter] = useState("Tous")

  const schoolUsers = useMemo(
    () => allUsers.filter((u) => u.schoolId === school.id),
    [school.id],
  )
  const filtered = useMemo(
    () => (roleFilter === "Tous" ? schoolUsers : schoolUsers.filter((u) => u.role === roleFilter)),
    [schoolUsers, roleFilter],
  )

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Utilisateurs & rôles"
        description="Gérez les comptes du personnel et leurs permissions d'accès."
        action={
          <Dialog>
            <DialogTrigger asChild>
              <Button className="gap-2">
                <Plus className="size-4" /> Ajouter un utilisateur
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Nouvel utilisateur</DialogTitle>
              </DialogHeader>
              <div className="grid gap-4 py-2">
                <div className="grid gap-2">
                  <Label>Nom complet</Label>
                  <Input placeholder="Nom et prénom" />
                </div>
                <div className="grid gap-2">
                  <Label>Email</Label>
                  <Input type="email" placeholder="email@ecole.cd" />
                </div>
                <div className="grid gap-2">
                  <Label>Rôle</Label>
                  <Select defaultValue="Enseignant">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.keys(ROLE_PERMISSIONS).map((r) => (
                        <SelectItem key={r} value={r}>{r}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <DialogFooter>
                <Button>Créer le compte</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {Object.entries(ROLE_PERMISSIONS).map(([role, perms]) => (
          <Card key={role}>
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-sm">
                <ShieldCheck className="size-4 text-muted-foreground" />
                {role}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="flex flex-col gap-1 text-xs text-muted-foreground">
                {perms.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <CardTitle className="text-base">Comptes ({filtered.length})</CardTitle>
          <Select value={roleFilter} onValueChange={setRoleFilter}>
            <SelectTrigger className="sm:w-44">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Tous">Tous les rôles</SelectItem>
              {Object.keys(ROLE_PERMISSIONS).map((r) => (
                <SelectItem key={r} value={r}>{r}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Utilisateur</TableHead>
                  <TableHead>Rôle</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((u) => (
                  <TableRow key={u.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="size-9">
                          <AvatarFallback className="text-xs">{initials(u.name)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium leading-tight">{u.name}</p>
                          <p className="text-xs text-muted-foreground">{u.email}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary">{u.role}</Badge>
                    </TableCell>
                    <TableCell>
                      <StatusPill
                        label={u.status}
                        tone={u.status === "Actif" ? "solid" : u.status === "Suspendu" ? "outline" : "neutral"}
                      />
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm">
                        {u.status === "Actif" ? "Suspendre" : "Réactiver"}
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
