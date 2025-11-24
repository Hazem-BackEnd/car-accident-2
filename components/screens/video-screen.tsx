"use client"

import { ArrowLeft, Pause, Play, Maximize2, Volume2, SkipBack, SkipForward } from "lucide-react"
import { useState } from "react"

interface VideoScreenProps {
  onBack: () => void
}

export function VideoScreen({ onBack }: VideoScreenProps) {
  const [isPlaying, setIsPlaying] = useState(true)

  return (
    <div className="fixed inset-0 bg-black text-white z-50 flex flex-col animate-in fade-in duration-300">
      {/* Overlay Header */}
      <div className="absolute top-0 left-0 right-0 p-4 bg-gradient-to-b from-black/80 to-transparent z-10 flex items-center">
        <button onClick={onBack} className="p-2 hover:bg-white/10 rounded-full">
          <ArrowLeft size={24} />
        </button>
        <span className="ml-4 font-medium">Camera Feed #402 - 10:42:15 AM</span>
      </div>

      {/* Main Video Area */}
      <div className="flex-1 flex items-center justify-center relative bg-neutral-900">
        <div
          className="w-full aspect-video bg-neutral-800 relative group cursor-pointer"
          onClick={() => setIsPlaying(!isPlaying)}
        >
          {/* Mock Video Content */}
          <div className="absolute inset-0 flex items-center justify-center opacity-30">
            <span className="text-4xl font-bold tracking-widest">[ CCTV FOOTAGE ]</span>
          </div>

          {!isPlaying && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/20">
              <Play size={64} className="fill-white" />
            </div>
          )}
        </div>
      </div>

      {/* Controls */}
      <div className="p-6 bg-neutral-900 space-y-6 pb-12">
        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="h-1 bg-neutral-700 rounded-full overflow-hidden cursor-pointer">
            <div className="h-full w-1/3 bg-primary rounded-full" />
          </div>
          <div className="flex justify-between text-xs text-neutral-400 font-mono">
            <span>00:15</span>
            <span>00:45</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-between">
          <Volume2 size={24} className="text-neutral-400" />

          <div className="flex items-center gap-8">
            <SkipBack size={28} className="text-neutral-400" />
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="w-16 h-16 bg-white text-black rounded-full flex items-center justify-center hover:scale-105 transition-transform"
            >
              {isPlaying ? <Pause size={32} className="fill-black" /> : <Play size={32} className="fill-black ml-1" />}
            </button>
            <SkipForward size={28} className="text-neutral-400" />
          </div>

          <Maximize2 size={24} className="text-neutral-400" />
        </div>
      </div>
    </div>
  )
}
