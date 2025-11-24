"use client"

import type React from "react"

import { ArrowLeft, Bell, LogOut, Moon, Shield, User } from "lucide-react"
import { TopBar, MaterialButton } from "../ui/material-components"
import { useState } from "react"
import { cn } from "@/lib/utils"

interface SettingsScreenProps {
  onBack: () => void
  onLogout: () => void
}

function SettingsItem({
  icon,
  label,
  action,
  danger = false,
}: { icon: React.ReactNode; label: string; action?: React.ReactNode; danger?: boolean }) {
  return (
    <div className="flex items-center justify-between p-4 hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors cursor-pointer rounded-xl">
      <div className="flex items-center gap-4">
        <div className={cn("text-neutral-500", danger && "text-red-500")}>{icon}</div>
        <span className={cn("font-medium", danger && "text-red-600")}>{label}</span>
      </div>
      {action}
    </div>
  )
}

export function SettingsScreen({ onBack, onLogout }: SettingsScreenProps) {
  const [notifications, setNotifications] = useState(true)

  return (
    <div className="min-h-screen bg-background animate-in slide-in-from-right duration-300">
      <TopBar
        title="Settings"
        navigationIcon={
          <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800">
            <ArrowLeft size={24} />
          </button>
        }
      />

      <div className="p-4 space-y-6">
        {/* Profile Section */}
        <div className="flex items-center gap-4 p-4 bg-neutral-100 dark:bg-neutral-900 rounded-3xl mb-6">
          <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-xl font-bold">
            AD
          </div>
          <div>
            <h2 className="font-semibold text-lg">Admin Officer</h2>
            <p className="text-sm text-muted-foreground">ID: #8839-2</p>
          </div>
        </div>

        <div className="space-y-2">
          <h3 className="text-sm font-medium text-primary ml-4 mb-2">Preferences</h3>

          <SettingsItem
            icon={<Bell size={20} />}
            label="Notifications"
            action={
              <div
                onClick={() => setNotifications(!notifications)}
                className={cn(
                  "w-12 h-7 rounded-full transition-colors relative cursor-pointer",
                  notifications ? "bg-primary" : "bg-neutral-300 dark:bg-neutral-700",
                )}
              >
                <div
                  className={cn(
                    "w-5 h-5 bg-white rounded-full absolute top-1 transition-transform shadow-sm",
                    notifications ? "translate-x-6" : "translate-x-1",
                  )}
                />
              </div>
            }
          />

          <SettingsItem
            icon={<Moon size={20} />}
            label="Dark Mode"
            action={<span className="text-sm text-muted-foreground">System</span>}
          />
        </div>

        <div className="space-y-2">
          <h3 className="text-sm font-medium text-primary ml-4 mb-2">Security</h3>
          <SettingsItem icon={<Shield size={20} />} label="Security Log" />
          <SettingsItem icon={<User size={20} />} label="Account Management" />
        </div>

        <div className="pt-8">
          <MaterialButton
            variant="outlined"
            className="w-full text-red-600 border-red-200 hover:bg-red-50 hover:text-red-700 dark:border-red-900 dark:hover:bg-red-950/30"
            onClick={onLogout}
            startIcon={<LogOut size={18} />}
          >
            Log Out
          </MaterialButton>
        </div>
      </div>
    </div>
  )
}
