"use client";

import { SectionWrapper } from "@/components/ui/section-wrapper";
import { SectionHeading } from "@/components/ui/section-heading";
import { SkillIcon } from "@/components/ui/skill-icon";
import { MotionWrapper } from "@/components/motion/motion-wrapper";
import { SKILL_GROUPS } from "@/lib/constants";

export function Skills() {
    return (
        <SectionWrapper id="skills">
            <MotionWrapper>
                <SectionHeading
                    index="02"
                    label="Skills"
                    title="The stack I work in"
                    description="Python and FastAPI for APIs, Next.js and the MERN stack for products, and the tooling that gets both into production."
                />
            </MotionWrapper>

            <MotionWrapper delay={0.05} className="mt-12">
                <div className="divide-y divide-border border-y border-border">
                    {SKILL_GROUPS.map((group) => (
                        <div key={group.name} className="grid gap-4 py-6 md:grid-cols-[220px_minmax(0,1fr)] md:gap-8">
                            <h3 className="flex items-baseline gap-3 text-sm text-foreground">
                                {group.name}
                                <span className="font-mono text-xs tabular-nums text-foreground-secondary">
                                    {String(group.items.length).padStart(2, "0")}
                                </span>
                            </h3>
                            <ul className="flex flex-wrap gap-x-6 gap-y-3">
                                {group.items.map((item) => (
                                    <li key={item} className="flex items-center gap-2 text-sm text-foreground-muted">
                                        <SkillIcon name={item} className="text-foreground-secondary" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </MotionWrapper>
        </SectionWrapper>
    );
}
