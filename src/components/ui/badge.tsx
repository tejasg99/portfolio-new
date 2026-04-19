import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium transition-all duration-300",
  {
    variants: {
      variant: {
        default:
          "bg-[var(--color-muted)] text-[var(--color-foreground-secondary)]",
        secondary:
          "bg-[var(--color-background-secondary)] text-[var(--color-foreground-muted)] border border-[var(--color-border)]",
        outline:
          "border border-[var(--color-border)] text-[var(--color-foreground-secondary)] bg-transparent",
        // Monochrome primary badge
        primary:
          "bg-[var(--color-foreground)]/10 text-[var(--color-foreground-muted)] border border-[var(--color-foreground)]/15",
        // Monochrome accent badge (same as primary for neutrality)
        accent:
          "bg-[var(--color-foreground)]/10 text-[var(--color-foreground-muted)] border border-[var(--color-foreground)]/15",
        // Neutral gradient badge
        gradient:
          "bg-[var(--color-foreground)]/8 text-[var(--color-foreground-muted)] border border-[var(--color-foreground)]/10",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
  VariantProps<typeof badgeVariants> { }

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };