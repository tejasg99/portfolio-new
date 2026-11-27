"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import {
    motion,
    useMotionValueEvent,
    useScroll,
    useTransform,
    type MotionValue,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FiGithub } from "react-icons/fi";
import { PROJECTS } from "@/lib/constants";
import type { Project } from "@/types";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { MotionWrapper } from "@/components/motion/motion-wrapper";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";

const COUNT = PROJECTS.length;
/** Share of the section's scroll spent holding the first and last card still */
const HOLD = 0.08;
/** Viewport heights of scroll per project */
const VH_PER_PROJECT = 110;

const pad = (n: number) => String(n).padStart(2, "0");

export function Projects() {
    const reducedMotion = useReducedMotion();
    if (reducedMotion) return <ProjectsStacked />;
    return <ProjectsCarousel />;
}

/* ------------------------------------------------------------------ */
/* Scroll-driven carousel: vertical scroll moves cards in from the    */
/* sides to the front, one at a time                                  */
/* ------------------------------------------------------------------ */

function ProjectsCarousel() {
    const sectionRef = useRef<HTMLElement>(null);
    const [active, setActive] = useState(0);

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start start", "end end"],
    });

    // 0 → first card in front, COUNT - 1 → last card in front
    const position = useTransform(scrollYProgress, [HOLD, 1 - HOLD], [0, COUNT - 1], {
        clamp: true,
    });

    useMotionValueEvent(position, "change", (v) => {
        const next = Math.round(v);
        if (next !== active) setActive(next);
    });

    const scrollToProject = (index: number) => {
        const section = sectionRef.current;
        if (!section) return;
        const travel = section.offsetHeight - window.innerHeight;
        const fraction = HOLD + (index / (COUNT - 1)) * (1 - 2 * HOLD);
        const top = section.getBoundingClientRect().top + window.scrollY + travel * fraction;
        window.scrollTo({ top, behavior: "smooth" });
    };

    return (
        <section
            ref={sectionRef}
            id="projects"
            className="relative"
            style={{ height: `${COUNT * VH_PER_PROJECT}vh` }}
        >
            <div className="sticky top-0 flex h-dvh flex-col overflow-hidden pb-6 pt-20 md:pb-10 md:pt-24">
                {/* Heading row */}
                <div className="mx-auto flex w-full max-w-6xl items-end justify-between gap-6 px-4 sm:px-6">
                    <SectionHeading index="03" label="Projects" title="Things I have built and shipped" />
                    <p className="hidden shrink-0 font-mono text-sm tabular-nums text-foreground-secondary sm:block">
                        <span className="text-foreground">{pad(active + 1)}</span> / {pad(COUNT)}
                    </p>
                </div>

                {/* Project index */}
                <div className="mx-auto mt-4 w-full max-w-6xl px-4 sm:px-6 md:mt-6">
                    <ol className="flex gap-1 overflow-x-auto overflow-y-hidden border-b border-border [scrollbar-width:none]">
                        {PROJECTS.map((project, i) => (
                            <li key={project.id}>
                                <button
                                    type="button"
                                    onClick={() => scrollToProject(i)}
                                    aria-current={active === i ? "true" : undefined}
                                    className={cn(
                                        "-mb-px flex h-10 cursor-pointer items-center gap-2 whitespace-nowrap border-b px-3 text-sm transition-colors duration-150",
                                        active === i
                                            ? "border-foreground text-foreground"
                                            : "border-transparent text-foreground-secondary hover:text-foreground"
                                    )}
                                >
                                    <span className="font-mono text-xs tabular-nums">{pad(i + 1)}</span>
                                    {project.title}
                                </button>
                            </li>
                        ))}
                    </ol>
                </div>

                {/* Stage */}
                <div className="relative mt-4 flex-1 md:mt-8">
                    {PROJECTS.map((project, i) => (
                        <CarouselSlide
                            key={project.id}
                            project={project}
                            index={i}
                            position={position}
                            onFocusWithin={() => scrollToProject(i)}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}

interface CarouselSlideProps {
    project: Project;
    index: number;
    position: MotionValue<number>;
    onFocusWithin: () => void;
}

function CarouselSlide({ project, index, position, onFocusWithin }: CarouselSlideProps) {
    // Signed distance from the front: negative = already passed (left), positive = coming (right)
    const distance = useTransform(position, (p) => index - p);

    // 78% leaves the next card peeking in at the edge, hinting at the sideways motion
    const x = useTransform(distance, (d) => `${d * 78}%`);
    const scale = useTransform(distance, (d) => 1 - Math.min(Math.abs(d), 1) * 0.14);
    const opacity = useTransform(distance, (d) => {
        const a = Math.abs(d);
        return a <= 1 ? 1 - a * 0.55 : Math.max(0, 0.45 - (a - 1) * 0.9);
    });
    const zIndex = useTransform(distance, (d) => 10 - Math.round(Math.abs(d) * 2));
    const pointerEvents = useTransform(distance, (d) => (Math.abs(d) < 0.5 ? "auto" : "none"));

    return (
        <motion.div
            className="absolute inset-0 flex items-stretch justify-center px-4 sm:px-6"
            style={{ x, scale, opacity, zIndex, pointerEvents }}
            onFocusCapture={onFocusWithin}
        >
            <ProjectCard project={project} index={index} className="h-full w-full max-w-6xl" />
        </motion.div>
    );
}

/* ------------------------------------------------------------------ */
/* Reduced motion: plain vertical list                                */
/* ------------------------------------------------------------------ */

function ProjectsStacked() {
    return (
        <SectionWrapper id="projects">
            <SectionHeading index="03" label="Projects" title="Things I have built and shipped" />
            <div className="mt-12 space-y-6">
                {PROJECTS.map((project, i) => (
                    <MotionWrapper key={project.id}>
                        <ProjectCard project={project} index={i} className="md:min-h-[520px]" />
                    </MotionWrapper>
                ))}
            </div>
        </SectionWrapper>
    );
}

/* ------------------------------------------------------------------ */
/* Card                                                               */
/* ------------------------------------------------------------------ */

function ProjectCard({ project, index, className }: { project: Project; index: number; className?: string }) {
    return (
        <article
            className={cn(
                "grid grid-rows-[auto_1fr] gap-5 overflow-hidden rounded-2xl border border-border bg-card p-4 shadow-(--shadow-float) md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:grid-rows-1 md:gap-8 md:p-6",
                className
            )}
        >
            {/* Preview first on mobile, right column on desktop */}
            <ProjectPreview
                project={project}
                className="h-20 sm:h-48 md:order-2 md:h-full max-md:[@media(max-height:700px)]:hidden"
            />

            <div className="flex min-h-0 flex-col md:py-2 [&>*]:shrink-0">
                <p className="flex items-center gap-2 text-sm text-foreground-secondary">
                    <span className="font-mono tabular-nums">{pad(index + 1)}</span>
                    <span aria-hidden>·</span>
                    <span>{project.kind}</span>
                </p>
                <h3 className="mt-2 text-2xl font-medium tracking-[-0.02em] text-foreground md:text-[28px] md:leading-9">
                    {project.title}
                </h3>
                <p className="mt-3 line-clamp-3 text-[15px] leading-6 text-foreground-muted md:line-clamp-none">
                    {project.summary}
                </p>

                {/* Highlights only where there is height for them */}
                <ul className="mt-4 hidden space-y-2 text-sm leading-5 text-foreground-muted lg:[@media(min-height:860px)]:block">
                    {project.highlights.slice(0, 3).map((item) => (
                        <li key={item} className="flex gap-3">
                            <span className="mt-2 h-px w-3 shrink-0 bg-foreground-tertiary" aria-hidden />
                            {item}
                        </li>
                    ))}
                </ul>

                <dl className="mt-4 flex gap-6 border-t border-border pt-3 md:mt-5 md:pt-4">
                    {project.figures.map((figure) => (
                        <div key={figure.label}>
                            <dt className="sr-only">{figure.label}</dt>
                            <dd className="font-mono text-lg tabular-nums text-foreground">{figure.value}</dd>
                            <dd className="text-xs text-foreground-secondary">{figure.label}</dd>
                        </div>
                    ))}
                </dl>

                <p className="mt-3 font-mono text-xs leading-5 text-foreground-secondary md:mt-4">
                    {project.stack.join("  ·  ")}
                </p>

                <div className="mt-auto flex flex-wrap gap-2 pt-4 md:pt-5">
                    {project.links.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={cn(
                                "inline-flex h-9 items-center gap-2 rounded-[10px] px-3 text-sm font-medium transition-[background-color,border-color,color] duration-150",
                                link.primary
                                    ? "bg-primary text-primary-foreground hover:bg-primary/88"
                                    : "border border-border text-foreground hover:bg-card-hover"
                            )}
                        >
                            {link.github ? <FiGithub className="size-4" aria-hidden /> : null}
                            {link.label}
                            {!link.github ? <ArrowUpRight className="size-4" aria-hidden /> : null}
                        </a>
                    ))}
                </div>
            </div>
        </article>
    );
}

function ProjectPreview({ project, className }: { project: Project; className?: string }) {
    return (
        <div
            className={cn(
                "flex min-h-0 flex-col overflow-hidden rounded-[10px] border border-border bg-background-secondary",
                className
            )}
        >
            <div className="flex h-8 shrink-0 items-center gap-2 border-b border-border px-3">
                <span className="size-2 rounded-full bg-foreground-tertiary/50" aria-hidden />
                <span className="truncate font-mono text-xs text-foreground-secondary">{project.previewUrl}</span>
            </div>
            <div className="relative flex-1">
                {project.image ? (
                    <Image
                        src={project.image}
                        alt={`${project.title} screenshot`}
                        fill
                        sizes="(min-width: 768px) 600px, 100vw"
                        className="object-cover object-top"
                    />
                ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 text-center">
                        <span className="text-lg font-medium text-foreground-tertiary">{project.title}</span>
                        <span className="font-mono text-xs text-foreground-tertiary">Screenshot to be added</span>
                    </div>
                )}
            </div>
        </div>
    );
}
