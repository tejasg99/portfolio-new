"use client";

import type { ReactNode } from "react";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { SectionHeading } from "@/components/ui/section-heading";
import { TechChip } from "@/components/ui/tech-chip";
import { MotionWrapper } from "@/components/motion/motion-wrapper";
import { BackendScene, CiScene, DatabaseScene, PlatformScene } from "@/components/stageshow/skill-scenes";
import { SKILL_GROUPS } from "@/lib/constants";
import { cn } from "@/lib/utils";

const group = (name: string) => SKILL_GROUPS.find((g) => g.name === name)!;

interface Tile {
    group: string;
    lead: string;
    rest: string;
    picture?: ReactNode;
    /** How the picture sits: bled off the tile's foot, or beside the copy */
    layout?: "fill" | "side";
    className: string;
}

/**
 * Hero tile top-left (two by two), the calm chip tiles beside it, then the
 * two components in the last row swapped left to right so neighbors differ.
 */
const TILES: Tile[] = [
    {
        group: "Backend",
        lead: "APIs that hold up.",
        rest: "Auth, migrations and tests that run in CI on every push.",
        picture: <BackendScene />,
        layout: "fill",
        className: "md:col-span-2 lg:row-span-2",
    },
    {
        group: "Languages",
        lead: "Typed where it counts.",
        rest: "Python on the server, TypeScript everywhere else.",
        className: "",
    },
    {
        group: "Databases",
        lead: "Data the database enforces.",
        rest: "Relational first, documents when they fit.",
        picture: <DatabaseScene />,
        className: "",
    },
    {
        group: "DevOps and tools",
        lead: "Shipped, not just written.",
        rest: "Containers, pipelines and hosting.",
        picture: <CiScene />,
        className: "",
    },
    {
        group: "Frontend and mobile",
        lead: "One product, every screen.",
        rest: "Web with Next.js, mobile with React Native.",
        picture: <PlatformScene />,
        layout: "side",
        className: "md:col-span-2",
    },
];

export function Skills() {
    return (
        <SectionWrapper id="skills">
            <MotionWrapper>
                <SectionHeading
                    index="02"
                    label="Skills"
                    title="The stack I work in"
                    description="Frontend, backend and mobile, plus the tooling that gets all three into production."
                />
            </MotionWrapper>

            <div className="mt-12 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
                {TILES.map((tile, i) => {
                    const { name, items } = group(tile.group);
                    return (
                        <MotionWrapper
                            key={tile.group}
                            data-touch-hover
                            delay={i * 0.06}
                            className={cn(
                                "flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors duration-[120ms] hov:border-card-border-hover",
                                tile.layout === "side" && "lg:grid lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start",
                                tile.className
                            )}
                        >
                            <div className={cn("p-6 pb-5", tile.layout === "side" && "lg:pb-6")}>
                                <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-secondary">{name}</h3>
                                <p className="mt-3 text-lg leading-snug tracking-[-0.01em] text-foreground-muted text-pretty">
                                    <span className="font-display font-semibold text-foreground">{tile.lead}</span> {tile.rest}
                                </p>
                                <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${name} technologies`}>
                                    {items.map((item) => (
                                        <TechChip key={item} name={item} />
                                    ))}
                                </ul>
                            </div>
                            {tile.picture &&
                                (tile.layout === "fill" ? (
                                    // Bleeds off the tile's foot: the tile's height decides the crop
                                    <div className="relative min-h-[240px] flex-1 overflow-hidden" aria-hidden>
                                        <div className="absolute inset-x-0 top-0">{tile.picture}</div>
                                    </div>
                                ) : (
                                    <div className={cn("mt-auto", tile.layout === "side" && "lg:mt-0 lg:pr-4 lg:pt-2")} aria-hidden>
                                        {tile.picture}
                                    </div>
                                ))}
                        </MotionWrapper>
                    );
                })}
            </div>
        </SectionWrapper>
    );
}
