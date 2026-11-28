import type { CSSProperties } from "react";
import { SkillIcon, hasSkillIcon } from "@/components/ui/skill-icon";
import { cn } from "@/lib/utils";

/**
 * Brand colors for each technology. A second color gives a two-tone glow
 * (Python's blue and yellow). Marks that are black or white in their own
 * branding glow in the page's foreground so they read in both themes.
 */
const BRAND: Record<string, [string, string?]> = {
    Python: ["#3776AB", "#FFD43B"],
    TypeScript: ["#3178C6"],
    JavaScript: ["#F7DF1E"],
    SQL: ["#00A3E0"],
    HTML: ["#E34F26"],
    CSS: ["#1572B6"],
    FastAPI: ["#009688"],
    SQLAlchemy: ["#D71F00"],
    Alembic: ["#6BA81E"],
    Pydantic: ["#E92063"],
    Pytest: ["#0A9EDC"],
    "Node.js": ["#5FA04E"],
    "REST APIs": ["#FF6C37"],
    JWT: ["#FB015B", "#00B9F1"],
    PostgreSQL: ["#4169E1"],
    MongoDB: ["#47A248"],
    Prisma: ["#5A67D8"],
    Mongoose: ["#B12A2A"],
    Supabase: ["#3ECF8E"],
    React: ["#61DAFB"],
    "React Native": ["#61DAFB"],
    "Tailwind CSS": ["#06B6D4"],
    "Framer Motion": ["#FF4D8D", "#FFD43B"],
    Zod: ["#3E67B1"],
    NextAuth: ["#7C3AED", "#3B82F6"],
    "Android Studio": ["#3DDC84"],
    "Chrome Extensions MV3": ["#4285F4", "#FBBC05"],
    "Service Workers": ["#F59E0B"],
    "Side Panel API": ["#4285F4"],
    OPFS: ["#34A853"],
    Redux: ["#764ABC"],
    "TanStack Query": ["#FF4154", "#FFD94C"],
    Docker: ["#2496ED"],
    "GitHub Actions": ["#2088FF"],
    Git: ["#F05032"],
    Render: ["#46E3B7"],
    Neon: ["#00E599"],
    Postman: ["#FF6C37"],
    Linux: ["#FCC624"],
};

const MONO = "var(--color-foreground)";

export function TechChip({ name, size = "md", className }: { name: string; size?: "sm" | "md"; className?: string }) {
    const [a, b] = BRAND[name] ?? [MONO];
    const style = { "--brand": a, "--brand-2": b ?? a } as CSSProperties;

    return (
        <li
            style={style}
            className={cn(
                "group/chip relative inline-flex cursor-default items-center gap-2 rounded-full border border-border bg-background-secondary text-foreground-muted",
                size === "md" ? "h-8 pl-2.5 pr-3 text-[13px]" : "h-7 pl-2 pr-2.5 text-xs",
                !hasSkillIcon(name) && (size === "md" ? "pl-3" : "pl-2.5"),
                "transition-[border-color,color,box-shadow,background-color] duration-200 ease-out",
                "hover:border-[color-mix(in_srgb,var(--brand)_55%,transparent)] hover:bg-card hover:text-foreground",
                "hover:shadow-[0_0_0_1px_color-mix(in_srgb,var(--brand)_35%,transparent),-8px_0_24px_-4px_color-mix(in_srgb,var(--brand)_70%,transparent),8px_0_24px_-4px_color-mix(in_srgb,var(--brand-2)_70%,transparent)]",
                className
            )}
        >
            {hasSkillIcon(name) && (
                <SkillIcon
                    name={name}
                    className="size-3.5 text-foreground-secondary transition-colors duration-200 group-hover/chip:text-[var(--brand)]"
                />
            )}
            {name}
        </li>
    );
}
