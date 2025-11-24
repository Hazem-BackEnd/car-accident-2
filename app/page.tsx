"use client"

import { useState } from "react"
import { LoginScreen } from "@/components/screens/login-screen"
import { HomeScreen } from "@/components/screens/home-screen"
import { DetailsScreen } from "@/components/screens/details-screen"
import { VideoScreen } from "@/components/screens/video-screen"
import { SettingsScreen } from "@/components/screens/settings-screen"

type Screen = "login" | "home" | "details" | "video" | "settings"

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("login")

  // Simple router simulation
  const navigate = (screen: Screen) => setCurrentScreen(screen)

  // Screen rendering logic
  const renderScreen = () => {
    switch (currentScreen) {
      case "login":
        return <LoginScreen onLogin={() => navigate("home")} />
      case "home":
        return (
          <HomeScreen onNavigateDetails={() => navigate("details")} onNavigateSettings={() => navigate("settings")} />
        )
      case "details":
        return <DetailsScreen onBack={() => navigate("home")} onOpenVideo={() => navigate("video")} />
      case "video":
        return <VideoScreen onBack={() => navigate("details")} />
      case "settings":
        return <SettingsScreen onBack={() => navigate("home")} onLogout={() => navigate("login")} />
      default:
        return <LoginScreen onLogin={() => navigate("home")} />
    }
  }

  return (
    <div className="flex justify-center min-h-screen bg-neutral-200 dark:bg-neutral-900 font-sans selection:bg-primary/20">
      {/* Mobile Frame Simulation for Desktop View */}
      <div className="w-full max-w-md bg-background shadow-2xl min-h-screen relative overflow-hidden">
        {renderScreen()}
      </div>
    </div>
  )
}
