import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cn } from "@/lib/utils"

export function Button({ className, variant = "default", size = "default", asChild = false, ...props }) {
  const base = "inline-flex items-center justify-center whitespace-nowrap rounded-lg font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer"
  
  const variants = {
    default: "bg-pine text-white hover:bg-pine-2 active:scale-95",
    destructive: "bg-red-500 text-white hover:bg-red-600",
    outline: "border-2 border-pine text-pine hover:bg-mist",
    secondary: "bg-mist text-pine hover:bg-line",
    ghost: "hover:bg-mist",
    link: "text-pine underline-offset-4 hover:underline",
    sun: "bg-sun text-white hover:bg-sun-soft shadow-lg shadow-sun/30 active:scale-95",
  }
  
  const sizes = {
    sm: "h-10 px-4 text-sm",
    default: "h-14 px-8 py-3 text-base",
    lg: "h-16 px-10 text-lg",
    icon: "h-10 w-10",
  }
  
  const Comp = asChild ? Slot : "button"
  return React.createElement(Comp, {
    className: cn(base, variants[variant], sizes[size], className),
    ...props,
  })
}
