"use client"

import type React from "react"
import { cn } from "@/lib/utils"

// Material 3 Style Button
interface MaterialButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "filled" | "outlined" | "text"
  startIcon?: React.ReactNode
}

export function MaterialButton({ children, className, variant = "filled", startIcon, ...props }: MaterialButtonProps) {
  const baseStyles =
    "flex items-center justify-center gap-2 px-6 py-2.5 rounded-full font-medium transition-all active:scale-95 disabled:opacity-50 disabled:pointer-events-none"

  const variants = {
    filled: "bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm",
    outlined: "border border-input bg-transparent hover:bg-accent hover:text-accent-foreground text-primary",
    text: "bg-transparent hover:bg-accent hover:text-accent-foreground text-primary",
  }

  return (
    <button className={cn(baseStyles, variants[variant], className)} {...props}>
      {startIcon}
      {children}
    </button>
  )
}

// Material 3 Style Text Field
interface MaterialTextFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string
}

export function MaterialTextField({ label, className, ...props }: MaterialTextFieldProps) {
  return (
    <div className="relative group">
      <input
        className={cn(
          "peer w-full px-4 pt-6 pb-2 bg-neutral-100 dark:bg-neutral-800 rounded-t-lg border-b-2 border-transparent focus:border-primary outline-none transition-all placeholder-transparent",
          className,
        )}
        placeholder={label}
        {...props}
      />
      <label
        className="absolute left-4 top-4 text-xs text-muted-foreground transition-all 
        peer-placeholder-shown:text-base peer-placeholder-shown:top-4 
        peer-focus:top-1 peer-focus:text-xs peer-focus:text-primary
        pointer-events-none"
      >
        {label}
      </label>
    </div>
  )
}

// Material 3 Card
export function MaterialCard({
  children,
  className,
  onClick,
}: { children: React.ReactNode; className?: string; onClick?: () => void }) {
  return (
    <div
      onClick={onClick}
      className={cn(
        "bg-card text-card-foreground rounded-3xl border shadow-sm overflow-hidden transition-all hover:shadow-md",
        onClick && "cursor-pointer active:scale-[0.98]",
        className,
      )}
    >
      {children}
    </div>
  )
}

// Material Top Bar
export function TopBar({
  title,
  navigationIcon,
  actions,
  scrollBehavior = "pinned",
}: {
  title: string
  navigationIcon?: React.ReactNode
  actions?: React.ReactNode
  scrollBehavior?: "pinned" | "center-aligned"
}) {
  return (
    <div className="h-16 flex items-center px-4 bg-background/80 backdrop-blur-md sticky top-0 z-50 border-b border-border/10">
      {navigationIcon && <div className="mr-4 text-foreground">{navigationIcon}</div>}
      <h1
        className={cn(
          "text-xl font-normal text-foreground flex-1",
          scrollBehavior === "center-aligned" && "text-center",
        )}
      >
        {title}
      </h1>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </div>
  )
}
