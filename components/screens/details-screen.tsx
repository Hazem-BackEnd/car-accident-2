"use client"

import { ArrowLeft, Clock, MapPin, Play, Share2, Phone } from "lucide-react"
import { TopBar, MaterialButton } from "../ui/material-components"

interface DetailsScreenProps {
  onBack: () => void
  onOpenVideo: () => void
}

export function DetailsScreen({ onBack, onOpenVideo }: DetailsScreenProps) {
  return (
    <div className="min-h-screen bg-background animate-in slide-in-from-right duration-300">
      <TopBar
        title="Details"
        navigationIcon={
          <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800">
            <ArrowLeft size={24} />
          </button>
        }
        actions={
          <button className="p-2 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800">
            <Share2 size={24} />
          </button>
        }
      />

      <div className="p-4 space-y-6">
        {/* Map Placeholder */}
        <div className="w-full h-64 bg-emerald-50 dark:bg-emerald-950/30 rounded-3xl border border-emerald-100 dark:border-emerald-900 relative overflow-hidden group">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex flex-col items-center text-emerald-600 dark:text-emerald-400">
              <MapPin size={48} className="animate-bounce" />
              <span className="font-medium mt-2">Live Location</span>
            </div>
          </div>
          {/* Mock Map UI Elements */}
          <div className="absolute bottom-4 right-4 bg-white dark:bg-black p-2 rounded-lg shadow-md text-xs font-mono">
            lat: 34.0522
            <br />
            long: -118.2437
          </div>
        </div>

        {/* Info Header */}
        <div>
          <div className="flex items-center gap-3 mb-2">
            <span className="px-3 py-1 bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-300 rounded-md text-sm font-bold">
              CRITICAL SEVERITY
            </span>
            <span className="text-sm text-muted-foreground flex items-center gap-1">
              <Clock size={14} /> 10:42 AM
            </span>
          </div>
          <h1 className="text-3xl font-light mb-2">Highway Road 90</h1>
          <p className="text-muted-foreground">
            Detected accident involving two commercial vehicles at intersection 4.
          </p>
        </div>

        {/* Video Thumbnail Area */}
        <div className="space-y-3">
          <h3 className="font-medium text-lg">Evidence Footage</h3>
          <div
            className="aspect-video bg-neutral-900 rounded-2xl relative overflow-hidden cursor-pointer group"
            onClick={onOpenVideo}
          >
            <div className="absolute inset-0 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
              <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                <Play size={32} className="text-white fill-white ml-1" />
              </div>
            </div>
            <div className="absolute bottom-3 left-3 bg-black/60 text-white px-2 py-1 rounded text-xs font-mono">
              00:45
            </div>
          </div>
          <MaterialButton onClick={onOpenVideo} className="w-full h-12" startIcon={<Play size={18} />}>
            Open Full Video
          </MaterialButton>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-3 pt-4">
          <MaterialButton variant="outlined" className="w-full text-xs h-10">
            Log Report
          </MaterialButton>
          <MaterialButton
            variant="filled"
            className="w-full bg-green-600 hover:bg-green-700 text-xs h-10"
            startIcon={<Phone size={14} />}
          >
            Call Support
          </MaterialButton>
        </div>
      </div>
    </div>
  )
}
