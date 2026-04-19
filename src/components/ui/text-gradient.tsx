import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface TextGradientProps {
    children: ReactNode;
    className?: string;
    variant?: "warm" | "amber" | "rose" | "purple";
}

export function TextGradient({
    children,
    className,
    variant = "warm",
}: TextGradientProps) {
    // All variants use neutral monochrome gradients now
    const variants = {
        warm: "from-[var(--color-foreground)] via-[var(--color-foreground-muted)] to-[var(--color-foreground-secondary)]",
        amber: "from-[var(--color-foreground)] to-[var(--color-foreground-muted)]",
        rose: "from-[var(--color-foreground-muted)] to-[var(--color-foreground-secondary)]",
        purple: "from-[var(--color-foreground-secondary)] to-[var(--color-foreground)]",
    };

    return (
        <span
            className={cn(
                "bg-linear-to-r bg-clip-text text-transparent",
                variants[variant],
                className
            )}
        >
            {children}
        </span>
    );
}