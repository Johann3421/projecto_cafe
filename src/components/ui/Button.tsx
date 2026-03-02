import { forwardRef, ButtonHTMLAttributes } from "react"
import { cn } from "@/lib/utils"

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger" | "pos"
  size?: "sm" | "md" | "lg" | "xl" | "pos"
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
    const base =
      "inline-flex items-center justify-center font-sans font-600 rounded-xl transition-all duration-150 active:scale-95 disabled:opacity-50 disabled:pointer-events-none cursor-pointer"

    const variants = {
      primary: "bg-espresso-500 text-cream-50 hover:bg-espresso-700 shadow-warm hover:shadow-warm-hover",
      secondary: "bg-sage-500 text-white hover:bg-sage-700",
      outline: "border-2 border-espresso-300 text-espresso-700 hover:bg-espresso-50",
      ghost: "text-espresso-500 hover:bg-espresso-50",
      danger: "bg-red-600 text-white hover:bg-red-700",
      pos: "bg-emerald-500 text-white hover:bg-emerald-600 active:scale-95 transition-transform duration-75",
    }

    const sizes = {
      sm: "h-8 px-3 text-sm gap-1.5",
      md: "h-10 px-5 text-sm gap-2",
      lg: "h-12 px-6 text-base gap-2",
      xl: "h-14 px-8 text-lg gap-3",
      pos: "h-14 px-6 text-lg rounded-2xl gap-2",
    }

    return (
      <button
        ref={ref}
        className={cn(base, variants[variant], sizes[size], className)}
        {...props}
      >
        {children}
      </button>
    )
  }
)

Button.displayName = "Button"
export default Button
