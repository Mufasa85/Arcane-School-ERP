"use client"

import { useState } from "react"
import { useApp } from "@/lib/app-context"
import { PageHeader } from "@/components/page-header"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"
import { Check, Building2, Palette, Upload, X } from "lucide-react"
import { cn } from "@/lib/utils"

// Single color presets for both sidebar and accent
const COLOR_PRESETS: { name: string; value: string; fg: string }[] = [
  { name: "Noir", value: "0.15 0 0", fg: "0.985 0 0" },
  { name: "Indigo", value: "0.45 0.13 250", fg: "0.985 0 0" },
  { name: "Ardoise", value: "0.32 0.02 250", fg: "0.985 0 0" },
  { name: "Émeraude", value: "0.50 0.10 160", fg: "0.985 0 0" },
  { name: "Ambre", value: "0.62 0.13 65", fg: "0.205 0 0" },
  { name: "Terre", value: "0.55 0.14 35", fg: "0.985 0 0" },
  { name: "Rubis", value: "0.50 0.18 18", fg: "0.985 0 0" },
  { name: "Sarcelle", value: "0.52 0.09 200", fg: "0.985 0 0" },
  { name: "Violet", value: "0.50 0.12 300", fg: "0.985 0 0" },
]

// Helper to create a slightly lighter version of OKLCH color
function lighterColor(oklch: string, amount: number = 0.15): string {
  const parts = oklch.split(" ")
  const l = parseFloat(parts[0])
  const c = parseFloat(parts[1])
  const h = parseFloat(parts[2])
  const newL = Math.min(l + amount, 0.98)
  return `${newL.toFixed(3)} ${c} ${h}`
}

export function SettingsView() {
  const { currentSchool, updateSchool } = useApp()
  const [form, setForm] = useState(currentSchool)

  // keep form in sync if school switches
  if (form.id !== currentSchool.id) setForm(currentSchool)

  const set = <K extends keyof typeof form>(key: K, val: (typeof form)[K]) =>
    setForm((f) => ({ ...f, [key]: val }))

  const saveInfo = () => updateSchool(form)

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Paramètres de l'établissement" description="Personnalisez les informations et l'identité visuelle de votre école." />

      <Tabs defaultValue="identite" className="w-full">
        <TabsList>
          <TabsTrigger value="identite" className="gap-2">
            <Building2 className="size-4" /> Identité
          </TabsTrigger>
          <TabsTrigger value="theme" className="gap-2">
            <Palette className="size-4" /> Apparence
          </TabsTrigger>
        </TabsList>

        <TabsContent value="identite" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Informations générales</CardTitle>
              <CardDescription>Ces données apparaissent sur les bulletins, reçus et documents officiels.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-5 sm:grid-cols-2">
              <div className="grid gap-2 sm:col-span-2">
                <Label>Nom de l'établissement</Label>
                <Input value={form.name} onChange={(e) => set("name", e.target.value)} />
              </div>
              <div className="grid gap-2">
                <Label>Nom court</Label>
                <Input value={form.shortName} onChange={(e) => set("shortName", e.target.value)} />
              </div>
              <div className="grid gap-2">
                <Label>Directeur</Label>
                <Input value={form.director} onChange={(e) => set("director", e.target.value)} />
              </div>
              <div className="grid gap-2">
                <Label>Téléphone</Label>
                <Input value={form.phone} onChange={(e) => set("phone", e.target.value)} />
              </div>
              <div className="grid gap-2">
                <Label>Email</Label>
                <Input value={form.email} onChange={(e) => set("email", e.target.value)} />
              </div>
              <div className="grid gap-2 sm:col-span-2">
                <Label>Adresse</Label>
                <Input value={form.address} onChange={(e) => set("address", e.target.value)} />
              </div>
              <div className="grid gap-2">
                <Label>Année scolaire</Label>
                <Input value={form.schoolYear} onChange={(e) => set("schoolYear", e.target.value)} />
              </div>
              <div className="grid gap-2">
                <Label>Site web</Label>
                <Input value={form.website} onChange={(e) => set("website", e.target.value)} />
              </div>
              <div className="grid gap-2 sm:col-span-2">
                <Label>Devise / Slogan</Label>
                <Textarea
                  rows={2}
                  value={form.motto}
                  onChange={(e) => set("motto", e.target.value)}
                />
              </div>
              <div className="sm:col-span-2 flex justify-end">
                <Button onClick={saveInfo} className="gap-2">
                  <Check className="size-4" /> Enregistrer les modifications
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="theme" className="mt-4">
          <div className="grid gap-6">
            {/* Color Selection - applies to both sidebar and accent */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Couleur de l'interface</CardTitle>
                <CardDescription>
                  Choisissez une couleur. Elle sera appliquée à la barre latérale et aux éléments d'accentuation.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-6">
                <div className="flex flex-wrap gap-3">
                  {COLOR_PRESETS.map((p) => {
                    const isActive = form.sidebarAccent === p.value
                    return (
                      <button
                        key={p.name}
                        type="button"
                        onClick={() => {
                          // Apply color to sidebar (lighter background) and accent
                          const bgColor = lighterColor(p.value, 0.08)
                          // White text and icons for the sidebar
                          const whiteText = "0.985 0 0"
                          // Update sidebar AND brand/accent with the same color
                          set("sidebarBg", bgColor)
                          set("sidebarText", whiteText)
                          set("sidebarIcon", whiteText)
                          set("sidebarAccent", p.value)
                          set("brand", p.value)
                          set("brandForeground", p.fg)
                          updateSchool({ 
                            sidebarBg: bgColor,
                            sidebarText: whiteText,
                            sidebarIcon: whiteText,
                            sidebarAccent: p.value,
                            brand: p.value,
                            brandForeground: p.fg
                          })
                        }}
                        className={cn(
                          "size-10 rounded-full border-2 transition-all",
                          isActive ? "border-foreground ring-2 ring-foreground" : "border-transparent hover:scale-110"
                        )}
                        style={{ background: `oklch(${p.value})` }}
                        title={p.name}
                      />
                    )
                  })}
                </div>

                <Separator />

                <div className="grid gap-4">
                  <Label>Logo de l'établissement</Label>
                  <div className="flex items-center gap-4">
                    {/* Logo preview */}
                    <div 
                      className="flex size-16 items-center justify-center rounded-lg border-2 border-dashed overflow-hidden"
                      style={{ borderColor: "var(--sidebar-accent)" }}
                    >
                      {form.logoUrl ? (
                        <img 
                          src={form.logoUrl} 
                          alt="Logo" 
                          className="size-full object-contain"
                        />
                      ) : (
                        <span 
                          className="flex size-12 items-center justify-center rounded-md text-lg font-bold"
                          style={{ backgroundColor: "var(--brand)", color: "var(--brand-foreground)" }}
                        >
                          {form.logoText || "LOGO"}
                        </span>
                      )}
                    </div>
                    
                    {/* Upload controls */}
                    <div className="flex flex-col gap-2">
                      <label 
                        className="cursor-pointer inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium transition-colors hover:bg-muted px-4 py-2 border"
                        style={{ borderColor: "var(--sidebar-accent)" }}
                      >
                        <Upload className="size-4" />
                        <span>Télécharger un logo</span>
                        <input 
                          type="file" 
                          accept="image/*" 
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0]
                            if (file) {
                              const reader = new FileReader()
                              reader.onload = (event) => {
                                const url = event.target?.result as string
                                set("logoUrl", url)
                                updateSchool({ logoUrl: url })
                              }
                              reader.readAsDataURL(file)
                            }
                          }}
                        />
                      </label>
                      {form.logoUrl && (
                        <button
                          type="button"
                          onClick={() => {
                            set("logoUrl", "")
                            updateSchool({ logoUrl: "" })
                          }}
                          className="inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium transition-colors hover:bg-destructive/10 px-4 py-2 text-destructive"
                        >
                          <X className="size-4" />
                          <span>Supprimer</span>
                        </button>
                      )}
                    </div>
                  </div>
                  
                  {/* Logo text fallback */}
                  <div className="grid gap-2 mt-2">
                    <Label className="text-xs text-muted-foreground">Texte de secours (si pas de logo)</Label>
                    <Input
                      maxLength={3}
                      value={form.logoText}
                      onChange={(e) => {
                        set("logoText", e.target.value.toUpperCase())
                        updateSchool({ logoText: e.target.value.toUpperCase() })
                      }}
                      className="w-28"
                      placeholder="AR"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
