"use client"

import Image from "next/image"
import { useState } from "react"
import { Eye, EyeOff, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useApp } from "@/lib/app-context"

export function LoginScreen() {
  const { login } = useApp()
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState("directeur@athenee-royal.cd")
  const [password, setPassword] = useState("demo1234")

  return (
    <div className="flex min-h-screen bg-background">
      {/* Left — form */}
      <div className="flex w-full flex-col justify-center px-6 py-12 sm:px-12 lg:w-1/2 lg:px-20">
        <div className="mx-auto w-full max-w-sm">
          <div className="mb-10 flex items-center gap-2.5">
            <div className="flex size-9 items-center justify-center rounded-md bg-foreground text-sm font-bold text-background">
              A
            </div>
            <div className="leading-tight">
              <p className="text-sm font-semibold tracking-tight">Arcane School ERP</p>
              <p className="text-xs text-muted-foreground">Gestion scolaire multi-établissements</p>
            </div>
          </div>

          <h1 className="text-2xl font-semibold tracking-tight text-balance">
            Connexion à votre espace
          </h1>
          <p className="mt-2 text-sm text-muted-foreground text-pretty">
            Accédez au tableau de bord de votre établissement et gérez vos élèves, enseignants et
            finances.
          </p>

          <form
            className="mt-8 flex flex-col gap-5"
            onSubmit={(e) => {
              e.preventDefault()
              login()
            }}
          >
            <div className="flex flex-col gap-2">
              <Label htmlFor="email">Adresse email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="vous@ecole.cd"
                required
              />
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Mot de passe</Label>
                <button
                  type="button"
                  className="text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                >
                  Mot de passe oublié ?
                </button>
              </div>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pr-10"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  aria-label={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
                >
                  {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
              </div>
            </div>

            <Button type="submit" className="mt-1 w-full gap-2">
              Se connecter
              <ArrowRight className="size-4" />
            </Button>
          </form>

          <p className="mt-8 text-center text-xs text-muted-foreground">
            Démo — cliquez sur « Se connecter » pour accéder à la maquette.
          </p>
        </div>
      </div>

      {/* Right — illustration */}
      <div className="relative hidden w-1/2 items-center justify-center overflow-hidden border-l border-border bg-muted lg:flex">
        <div className="absolute inset-0 flex items-center justify-center p-16">
          <Image
            src="/login-illustration.png"
            alt="Illustration éducation et gestion scolaire"
            width={640}
            height={640}
            className="h-auto w-full max-w-lg object-contain mix-blend-multiply dark:mix-blend-normal dark:opacity-90"
            priority
          />
        </div>
        <div className="absolute bottom-12 left-12 right-12">
          <blockquote className="text-lg font-medium leading-relaxed text-pretty">
            « Une seule plateforme pour gérer toute la vie scolaire — du primaire aux humanités et
            centres de formation. »
          </blockquote>
          <p className="mt-3 text-sm text-muted-foreground">
            Élèves · Enseignants · Présences · Finances · Bulletins
          </p>
        </div>
      </div>
    </div>
  )
}
