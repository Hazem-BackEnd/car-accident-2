"use client"

import { AlertTriangle, MapPin, Clock, Settings } from "lucide-react"
import { MaterialCard, TopBar, MaterialButton } from "../ui/material-components"

interface HomeScreenProps {
  onNavigateDetails: () => void
  onNavigateSettings: () => void
}

export function HomeScreen({ onNavigateDetails, onNavigateSettings }: HomeScreenProps) {
  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950 pb-20 animate-in slide-in-from-right duration-300">
      <TopBar
        title="Accident Monitoring"
        actions={
          <button
            onClick={onNavigateSettings}
            className="p-2 rounded-full hover:bg-neutral-200 dark:hover:bg-neutral-800 transition-colors"
          >
            <Settings size={24} />
          </button>
        }
      />

      <div className="p-4 space-y-4">
        <h2 className="text-sm font-medium text-muted-foreground ml-1 uppercase tracking-wider">Recent Alerts</h2>

        {/* Accident Alert Card */}
        <MaterialCard onClick={onNavigateDetails} className="bg-white dark:bg-neutral-900">
          <div className="relative h-48 bg-neutral-200 dark:bg-neutral-800">
            {/* Thumbnail Placeholder */}
            <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
              <span className="flex items-center gap-2">
                <AlertTriangle size={20} /> CCTV Feed #402
              </span>
            </div>
            {/* Severity Badge */}
            <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-medium shadow-sm">
              Critical
            </div>
          </div>

          <div className="p-5 space-y-4">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-xl font-semibold mb-1">Vehicle Collision</h3>
                <div className="flex items-center text-muted-foreground gap-1.5 text-sm">
                  <MapPin size={14} />
                  <span>Highway Road 90, Sector 4</span>
                </div>
              </div>
              <div className="flex items-center text-muted-foreground text-xs bg-neutral-100 dark:bg-neutral-800 px-2 py-1 rounded-md">
                <Clock size={12} className="mr-1" />
                <span>2 min ago</span>
              </div>
            </div>

            <MaterialButton
              variant="outlined"
              className="w-full justify-between group"
              onClick={(e) => {
                e.stopPropagation()
                onNavigateDetails()
              }}
            >
              View Accident Details
              <span className="text-lg group-hover:translate-x-1 transition-transform">→</span>
            </MaterialButton>
          </div>
        </MaterialCard>

        {/* Example of a resolved alert */}
        <MaterialCard className="bg-white dark:bg-neutral-900 opacity-75 grayscale hover:grayscale-0 transition-all">
          <div className="p-4 flex gap-4 items-center">
            <div className="w-16 h-16 bg-neutral-200 dark:bg-neutral-800 rounded-xl flex-shrink-0 flex items-center justify-center">
              <AlertTriangle size={20} className="text-yellow-500" />
            </div>
            <div className="flex-1">
              <h3 className="font-medium">Minor Traffic Stall</h3>
              <p className="text-sm text-muted-foreground">Main St. Junction</p>
            </div>
            <span className="text-xs text-muted-foreground">1h ago</span>
          </div>
        </MaterialCard>
      </div>
    </div>
  )
}
