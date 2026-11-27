import { cn } from "@/lib/utils";

interface SectionHeadingProps {
    /** Two-digit section number, shown in mono before the label */
    index: string;
    label: string;
    title: string;
    description?: string;
    className?: string;
}

export function SectionHeading({ index, label, title, description, className }: SectionHeadingProps) {
    return (
        <div className={cn("max-w-2xl", className)}>
            <p className="flex items-center gap-3 text-sm text-foreground-secondary">
                <span className="font-mono tabular-nums">{index}</span>
                <span className="h-px w-6 bg-border" aria-hidden />
                <span>{label}</span>
            </p>
            <h2 className="mt-4 text-3xl font-medium leading-[1.15] tracking-[-0.02em] text-foreground text-balance md:text-4xl">
                {title}
            </h2>
            {description && (
                <p className="mt-4 text-base leading-7 text-foreground-muted">{description}</p>
            )}
        </div>
    );
}
