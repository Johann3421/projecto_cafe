import { cn } from "@/lib/utils"

interface BadgeProps {
  children: React.ReactNode
  variant?: "default" | "queue" | "preparing" | "ready" | "vegan" | "glutenFree" | "success" | "info" | "warning" | "error"
  className?: string
  dot?: boolean
}

export default function Badge({ children, variant = "default", className, dot }: BadgeProps) {
  const variants: Record<string, string> = {
    default: "bg-espresso-100 text-espresso-700",
    queue: "bg-amber-400/20 text-amber-300",
    preparing: "bg-blue-400/20 text-blue-300",
    ready: "bg-emerald-400/20 text-emerald-300",
    vegan: "bg-sage-100 text-sage-700",
    glutenFree: "bg-cream-200 text-espresso-700",
    success: "bg-emerald-400/20 text-emerald-300",
    info: "bg-blue-400/20 text-blue-300",
    warning: "bg-amber-400/20 text-amber-300",
    error: "bg-rose-400/20 text-rose-300",
  }

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-sans font-600",
        variants[variant],
        className
      )}
    >
      {dot && (
        <span
          className={cn(
            "w-1.5 h-1.5 rounded-full",
            variant === "preparing" ? "animate-pulse-dot bg-blue-400" : "bg-current"
          )}
        />
      )}
      {children}
    </span>
  )
}
