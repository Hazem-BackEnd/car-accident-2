"use client"

import { ShieldAlert } from "lucide-react"
import { MaterialButton, MaterialTextField } from "../ui/material-components"

interface LoginScreenProps {
  onLogin: () => void
}

export function LoginScreen({ onLogin }: LoginScreenProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 bg-background animate-in fade-in zoom-in duration-300">
      <div className="w-full max-w-sm flex flex-col gap-8">
        <div className="flex flex-col items-center gap-4 mb-8">
          <div className="w-24 h-24 bg-primary/10 rounded-3xl flex items-center justify-center text-primary mb-4">
            <ShieldAlert size={48} />
          </div>
          <h1 className="text-3xl font-normal text-center text-foreground">Emergency Alert</h1>
          <p className="text-muted-foreground text-center">Authorized Personnel Only</p>
        </div>

        <div className="space-y-4">
          <MaterialTextField label="Username" type="text" />
          <MaterialTextField label="Password" type="password" />
        </div>

        <div className="pt-4">
          <MaterialButton className="w-full h-12 text-lg" onClick={onLogin}>
            Login
          </MaterialButton>
        </div>
      </div>
    </div>
  )
}
