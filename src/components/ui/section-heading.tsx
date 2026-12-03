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
            <p className="flex items-center gap-3 font-mono text-[11px] uppercase leading-4 tracking-[0.12em] text-secondary">
                <span
                    aria-hidden
                    className="size-1.5 rounded-full bg-primary shadow-[0_0_8px_1px_rgba(255,185,105,0.55)]"
                />
                <span className="tabular-nums">
                    {index} / {label}
                </span>
            </p>
            <h2 className="mt-4 font-display text-[26px] font-semibold leading-8 tracking-[-0.4px] text-foreground text-balance md:text-4xl md:leading-[42px] md:tracking-[-0.75px]">
                {title}
            </h2>
            {description && (
                <p className="mt-4 text-base leading-[26px] text-foreground-muted">{description}</p>
            )}
        </div>
    );
}
