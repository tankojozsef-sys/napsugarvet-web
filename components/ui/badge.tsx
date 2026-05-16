import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-[#F4A442] text-white hover:bg-[#E8902B]",
        secondary:
          "border-transparent bg-[#4A7C59] text-white hover:bg-[#2D5F4C]",
        destructive:
          "border-transparent bg-[#DC2626] text-white hover:bg-red-700",
        outline: "text-[#1F2937] border-[#E5D9CC]",
        muted: "border-transparent bg-[#F5EFE6] text-[#1F2937]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }
