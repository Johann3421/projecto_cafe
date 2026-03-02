import { forwardRef, InputHTMLAttributes } from "react"
import { cn } from "@/lib/utils"

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, id, ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label
            htmlFor={id}
            className="text-label-caption"
          >
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={id}
          className={cn(
            "h-11 w-full rounded-xl border bg-white px-4 font-sans text-sm",
            "placeholder:text-steam-400 focus:outline-none focus:ring-2 focus:ring-espresso-300 focus:border-espresso-500",
            "transition-shadow duration-150",
            error
              ? "border-red-400 focus:ring-red-300"
              : "border-cream-300",
            className
          )}
          {...props}
        />
        {error && (
          <p className="text-xs text-red-500 font-sans">{error}</p>
        )}
      </div>
    )
  }
)

Input.displayName = "Input"
export default Input
