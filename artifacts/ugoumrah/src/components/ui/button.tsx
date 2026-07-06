import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium tracking-wide transition-all duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0" +
" hover-elevate active-elevate-2",
  {
    variants: {
      variant: {
        default:
           // @replit: no hover, and add primary border
           "bg-primary text-primary-foreground border border-primary-border shadow-sm",
        destructive:
          "bg-destructive text-destructive-foreground shadow-sm border-destructive-border",
        outline:
          // @replit Shows the background color of whatever card / sidebar / accent background it is inside of.
          // Inherits the current text color. Uses shadow-xs. no shadow on active
          // No hover state
          " border-2 [border-color:var(--button-outline)] shadow-xs active:shadow-none ",
        secondary:
          // Warm Ivory fill with a Midnight Navy border — the brief's secondary CTA treatment.
          "border-2 bg-secondary text-secondary-foreground border-primary/25",
        gold:
          // Reserved for premium/high-intent actions only, per the design brief.
          "bg-[hsl(var(--heritage-gold))] text-[hsl(205_62%_10%)] border border-[hsl(var(--heritage-gold))] shadow-sm",
        // @replit no hover, transparent border
        ghost: "border border-transparent rounded-full",
        link: "text-primary underline-offset-4 hover:underline rounded-none",
      },
      size: {
        // @replit changed sizes — larger, more comfortable per the design brief
        default: "min-h-11 px-6 py-2.5",
        sm: "min-h-9 rounded-full px-4 text-xs",
        lg: "min-h-14 rounded-full px-9 text-base",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
