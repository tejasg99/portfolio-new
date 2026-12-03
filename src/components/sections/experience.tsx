"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { SectionHeading } from "@/components/ui/section-heading";
import { EXPERIENCE } from "@/lib/constants";
import { TechChip } from "@/components/ui/tech-chip";
import { MotionWrapper } from "@/components/motion/motion-wrapper";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { Building2, Calendar } from "lucide-react";

export function Experience() {
    const reducedMotion = useReducedMotion();
    const containerRef = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end center"],
    });

    // Timeline fills as you scroll (transform only)
    const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

    return (
        <SectionWrapper id="experience">
            <MotionWrapper>
                <SectionHeading
                    index="04"
                    label="Experience"
                    title="Where I've worked"
                    description="Internships where I shipped frontend and mobile features to production."
                />
            </MotionWrapper>

            <div className="mt-16" ref={containerRef}>
                <div className="relative">
                    {/* Timeline line */}
                    <div className="absolute left-4 top-0 h-full w-px bg-border md:left-1/2 md:-translate-x-px">
                        <motion.div
                            className="h-full w-full origin-top bg-gradient-to-b from-primary via-primary-container to-secondary/40 shadow-[0_0_8px_rgba(255,185,105,0.5)]"
                            style={{ scaleY: reducedMotion ? 1 : lineScale }}
                        />
                    </div>

                    <div className="space-y-12">
                        {EXPERIENCE.map((exp, index) => (
                            <ExperienceItem key={exp.id} experience={exp} index={index} />
                        ))}
                    </div>
                </div>
            </div>
        </SectionWrapper>
    );
}

interface ExperienceItemProps {
    experience: (typeof EXPERIENCE)[0];
    index: number;
}

function ExperienceItem({ experience, index }: ExperienceItemProps) {
    const isEven = index % 2 === 0;

    return (
        <MotionWrapper className="relative grid gap-6 md:grid-cols-2 md:gap-12">
            {/* Timeline dot */}
            <div className="absolute left-4 top-1 z-10 -translate-x-1/2 md:left-1/2">
                <div className="size-3 rounded-full border border-primary bg-background shadow-[0_0_10px_1px_rgba(255,185,105,0.45)]" />
            </div>

            {/* Date - desktop */}
            <div className={`hidden md:block ${!isEven ? "md:order-2 md:pl-12 md:text-left" : "text-right md:pr-12"}`}>
                <span className="inline-flex items-center gap-2 font-mono text-xs text-secondary">
                    <Calendar className="size-4 text-secondary/70" aria-hidden />
                    {experience.period}
                </span>
            </div>

            {/* Content */}
            <div className={`pl-12 md:pl-0 ${!isEven ? "md:pr-12" : "md:pl-12"}`}>
                <span className="mb-3 inline-flex items-center gap-2 font-mono text-xs text-secondary md:hidden">
                    <Calendar className="size-4 text-secondary/70" aria-hidden />
                    {experience.period}
                </span>

                <div data-touch-hover className="space-y-4 rounded-2xl border border-border bg-card p-5 transition-colors duration-[120ms] hov:border-card-border-hover sm:p-6">
                    <div>
                        <h3 className="font-display text-lg font-semibold tracking-[-0.2px] text-foreground">{experience.title}</h3>
                        <p className="mt-1 flex items-center gap-2 text-sm text-foreground-muted">
                            <Building2 className="size-4 text-foreground-secondary" aria-hidden />
                            {experience.company}
                        </p>
                    </div>

                    <p className="text-[15px] leading-6 text-foreground-muted">{experience.description}</p>

                    <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
                        {experience.technologies.map((tech) => (
                            <TechChip key={tech} name={tech} size="sm" />
                        ))}
                    </ul>
                </div>
            </div>
        </MotionWrapper>
    );
}
