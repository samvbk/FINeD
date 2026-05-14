import * as React from "react"
import { cn } from "@/lib/utils"

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, error, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex w-full rounded-md border border-[#E8E8EC] bg-white px-[14px] py-[10px] text-[14px] text-[#0A0A0A] transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-[#9C9C9C] focus-visible:outline-none focus-visible:border-[#6366F1] focus-visible:ring-[3px] focus-visible:ring-[#6366F1]/12 disabled:cursor-not-allowed disabled:opacity-50",
          error && "border-[#EF4444] focus-visible:border-[#EF4444] focus-visible:ring-[#EF4444]/12",
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Input.displayName = "Input"

export { Input }
