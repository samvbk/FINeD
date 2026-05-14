import * as React from "react"
import { cn } from "@/lib/utils"

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "destructive"
  size?: "sm" | "md" | "lg"
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center rounded-md font-medium transition-all duration-200 hover:-translate-y-[1px] disabled:pointer-events-none disabled:opacity-50",
          {
            "bg-[#6366F1] text-white hover:bg-[#4F46E5] hover:shadow-[0_4px_12px_rgba(99,102,241,0.35)] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[#6366F1]/12":
              variant === "primary",
            "bg-transparent border border-[#E8E8EC] text-[#0A0A0A] hover:bg-[#FAFAFA]":
              variant === "secondary",
            "bg-transparent text-[#6B6B6B] hover:text-[#0A0A0A] hover:bg-[#FAFAFA]":
              variant === "ghost",
            "bg-transparent border border-[#EF4444] text-[#EF4444] hover:bg-[#EF4444]/10":
              variant === "destructive",
            "h-[32px] px-3 text-[13px]": size === "sm",
            "h-[38px] px-4 text-[14px]": size === "md",
            "h-[44px] px-6 text-[15px]": size === "lg",
          },
          className
        )}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button }
