import * as React from "react"
import { cn } from "@/lib/utils"

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "active" | "success" | "warning" | "error"
}

function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-[12px] font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-[#6366F1] focus:ring-offset-2",
        {
          "bg-gray-100 text-gray-600": variant === "default",
          "bg-[#6366F1] text-white": variant === "active",
          "bg-[#10B981]/10 text-[#10B981]": variant === "success",
          "bg-[#F59E0B]/10 text-[#F59E0B]": variant === "warning",
          "bg-[#EF4444]/10 text-[#EF4444]": variant === "error",
        },
        className
      )}
      {...props}
    />
  )
}

export { Badge }
