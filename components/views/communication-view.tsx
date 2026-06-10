"use client"

import { useState } from "react"
import { useApp } from "@/lib/app-context"
import { notifications as allNotifs } from "@/lib/data"
import { PageHeader } from "@/components/page-header"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { MessageSquare, Mail, Bell, Send } from "lucide-react"
import type { ViewId } from "@/lib/nav"

export function CommunicationView({ mode }: { mode: ViewId }) {
  const { currentSchool } = useApp()
  const [sent, setSent] = useState(false)
  const notifs = allNotifs.filter((n) => n.schoolId === currentSchool.id)

  if (mode === "notifications") {
    return (
      <div className="flex flex-col gap-6">
        <PageHeader title="Notifications" description="Historique des alertes et événements de l'établissement." />
        <Card>
          <CardContent className="divide-y p-0">
            {notifs.map((n) => (
              <div key={n.id} className="flex items-start gap-3 px-5 py-4">
                <span className="mt-1 flex size-8 shrink-0 items-center justify-center rounded-full bg-muted">
                  <Bell className="size-4 text-muted-foreground" />
                </span>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium">{n.title}</p>
                    <Badge variant="secondary" className="text-[10px] capitalize">{n.type}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{n.detail}</p>
                </div>
                <span className="text-xs text-muted-foreground">{n.time}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    )
  }

  const isSms = mode === "sms"
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title={isSms ? "SMS" : "Emails"}
        description={
          isSms
            ? "Envoyez des SMS groupés aux parents et au personnel."
            : "Composez et envoyez des emails à vos destinataires."
        }
      />
      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              {isSms ? <MessageSquare className="size-4" /> : <Mail className="size-4" />}
              Nouveau message
            </CardTitle>
            <CardDescription>La diffusion est simulée dans cette maquette.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
            <div className="grid gap-2">
              <Label>Destinataires</Label>
              <Select defaultValue="parents">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="parents">Tous les parents</SelectItem>
                  <SelectItem value="teachers">Enseignants</SelectItem>
                  <SelectItem value="class">Une classe spécifique</SelectItem>
                  <SelectItem value="debtors">Parents avec solde impayé</SelectItem>
                </SelectContent>
              </Select>
            </div>
            {!isSms && (
              <div className="grid gap-2">
                <Label>Objet</Label>
                <Input placeholder="Objet du message" />
              </div>
            )}
            <div className="grid gap-2">
              <Label>Message</Label>
              <Textarea
                rows={isSms ? 4 : 7}
                placeholder={isSms ? "Votre SMS (160 caractères)..." : "Votre message..."}
                onChange={() => setSent(false)}
              />
            </div>
            <div className="flex items-center justify-between">
              {sent ? (
                <span className="text-sm text-muted-foreground">Message envoyé (simulation).</span>
              ) : (
                <span />
              )}
              <Button className="gap-2" onClick={() => setSent(true)}>
                <Send className="size-4" /> Envoyer
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Modèles rapides</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-2">
            {["Rappel de paiement", "Convocation réunion parents", "Absence signalée", "Bulletin disponible"].map((t) => (
              <button
                key={t}
                className="rounded-lg border px-3 py-2 text-left text-sm transition-colors hover:bg-muted"
              >
                {t}
              </button>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
