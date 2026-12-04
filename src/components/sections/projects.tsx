"use client";

import { useRef, useSyncExternalStore } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FiGithub } from "react-icons/fi";
import { PROJECTS } from "@/lib/constants";
import type { Project } from "@/types";
import { SectionHeading } from "@/components/ui/section-heading";
import { TechChip } from "@/components/ui/tech-chip";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { MotionWrapper } from "@/components/motion/motion-wrapper";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";
import { CardBody, CardContainer, CardItem, useCanTilt } from "@/components/ui/3d-card";

const COUNT = PROJECTS.length;
/** Share of the section's scroll spent holding the first and last card still */
const HOLD = 0.08;
/** Viewport heights of scroll per project */
const VH_PER_PROJECT = 110;

/**
 * The sideways carousel needs a wide and tall enough viewport to show a whole
 * card at once. Phones and short landscape screens get the stacked list.
 */
const CAROUSEL_QUERY = "(min-width: 768px) and (min-height: 600px)";

function subscribeCarousel(onChange: () => void) {
    const mql = window.matchMedia(CAROUSEL_QUERY);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
}

function useCarouselFits() {
    return useSyncExternalStore(
        subscribeCarousel,
        () => window.matchMedia(CAROUSEL_QUERY).matches,
        () => true
    );
}

export function Projects() {
    const reducedMotion = useReducedMotion();
    const carouselFits = useCarouselFits();
    if (reducedMotion || !carouselFits) return <ProjectsStacked />;
    return <ProjectsCarousel />;
}

/* ------------------------------------------------------------------ */
/* Scroll-driven carousel: vertical scroll moves cards in from the    */
/* sides to the front, one at a time                                  */
/* ------------------------------------------------------------------ */

function ProjectsCarousel() {
    const sectionRef = useRef<HTMLElement>(null);

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start start", "end end"],
    });

    // 0 → first card in front, COUNT - 1 → last card in front
    const position = useTransform(scrollYProgress, [HOLD, 1 - HOLD], [0, COUNT - 1], {
        clamp: true,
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
            <div className="sticky top-0 flex h-dvh flex-col overflow-hidden pb-6 pt-20 md:pb-8 md:pt-24">
                <div className="mx-auto w-full max-w-[1160px] px-5 sm:px-6">
                    <SectionHeading index="03" label="Projects" title="Things I have built and shipped" />
                </div>

                {/* Stage: each card is as tall as its content, centered in the space left */}
                <div className="relative mt-6 min-h-0 flex-1 md:mt-8">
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
            className="absolute inset-0 flex items-center justify-center px-5 sm:px-6"
            style={{ x, scale, opacity, zIndex, pointerEvents }}
            onFocusCapture={onFocusWithin}
        >
            <ProjectCard project={project} className="w-full max-w-[1160px]" fill />
        </motion.div>
    );
}

/* ------------------------------------------------------------------ */
/* Phones, short screens and reduced motion: plain vertical list      */
/* ------------------------------------------------------------------ */

function ProjectsStacked() {
    return (
        <SectionWrapper id="projects">
            <SectionHeading index="03" label="Projects" title="Things I have built and shipped" />
            <div className="mt-12 space-y-6">
                {PROJECTS.map((project) => (
                    <MotionWrapper key={project.id}>
                        <ProjectCard project={project} />
                    </MotionWrapper>
                ))}
            </div>
        </SectionWrapper>
    );
}

/* ------------------------------------------------------------------ */
/* Card                                                               */
/* ------------------------------------------------------------------ */

/**
 * The card is as tall as its copy, pills and links, so nothing is cut however
 * many technologies a project lists. With `fill` (the carousel) the screenshot
 * column stretches to that height and crops from the top; otherwise the
 * screenshot shows whole at its own aspect ratio.
 *
 * On desktop (real hover, wide screen, motion allowed) the card tilts toward
 * the pointer and the screenshot and copy lift off it slightly (3D card).
 */
function ProjectCard({ project, className, fill }: { project: Project; className?: string; fill?: boolean }) {
    // `overflow: hidden` would flatten the 3D layers, so it only applies when the tilt is off
    const tilt = useCanTilt();
    return (
        <CardContainer containerClassName={className}>
            <CardBody
                as="article"
                className={cn(
                    "grid gap-5 rounded-2xl border border-border bg-card bg-[radial-gradient(80%_60%_at_100%_0%,rgba(232,155,60,0.09),transparent_70%)] p-4 shadow-(--shadow-float) md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:gap-8 md:p-6",
                    !tilt && "overflow-hidden"
                )}
            >
                {/* Screenshot first on narrow screens, right column on wide ones */}
                <ProjectPreview project={project} fill={fill} className="md:order-2" />

                <CardItem translateZ={24} className="flex flex-col md:py-2">
                    <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-secondary">{project.kind}</p>
                    <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.3px] text-foreground md:text-[28px] md:leading-9">
                        {project.title}
                    </h3>
                    <p
                        className={cn(
                            "mt-3 text-[15px] leading-6 text-foreground-muted",
                            fill && "[@media(max-height:760px)]:line-clamp-3"
                        )}
                    >
                        {project.summary}
                    </p>

                    {/* Highlights only where there is height for them */}
                    {fill && (
                        <ul className="mt-4 hidden space-y-2 text-sm leading-5 text-foreground-muted lg:[@media(min-height:940px)]:block">
                            {project.highlights.slice(0, 3).map((item) => (
                                <li key={item} className="flex gap-3">
                                    <span className="mt-2 h-px w-3 shrink-0 bg-primary/60" aria-hidden />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    )}

                    {/* On very short screens the figures give way so pills and links stay in view */}
                    <dl
                        className={cn(
                            "mt-4 flex gap-6 border-t border-border pt-3 md:mt-5 md:pt-4",
                            fill && "[@media(max-height:680px)]:hidden"
                        )}
                    >
                        {project.figures.map((figure) => (
                            <div key={figure.label}>
                                <dt className="sr-only">{figure.label}</dt>
                                <dd className="font-mono text-lg tabular-nums text-primary">{figure.value}</dd>
                                <dd className="text-xs text-foreground-secondary">{figure.label}</dd>
                            </div>
                        ))}
                    </dl>

                    <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Built with">
                        {project.stack.map((tech) => (
                            <TechChip key={tech} name={tech} size="sm" />
                        ))}
                    </ul>

                    <div className="mt-auto flex flex-wrap gap-2 pt-5">
                        {project.links.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                data-touch-hover
                                className={cn(
                                    "glass glass-btn inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm font-medium",
                                    link.primary ? "glass-amber" : "text-foreground"
                                )}
                            >
                                {link.github ? <FiGithub className="size-4" aria-hidden /> : null}
                                {link.label}
                                {!link.github ? <ArrowUpRight className="size-4" aria-hidden /> : null}
                            </a>
                        ))}
                    </div>
                </CardItem>
            </CardBody>
        </CardContainer>
    );
}

function ProjectPreview({ project, fill, className }: { project: Project; fill?: boolean; className?: string }) {
    return (
        <CardItem
            translateZ={40}
            className={cn(
                "flex min-h-0 flex-col overflow-hidden rounded-[10px] border border-border bg-background-secondary",
                className
            )}
        >
            <div className="flex h-8 shrink-0 items-center gap-2 border-b border-border px-3">
                <span className="size-2 rounded-full bg-primary/70 shadow-[0_0_6px_rgba(255,185,105,0.6)]" aria-hidden />
                <span className="truncate font-mono text-xs text-foreground-secondary">{project.previewUrl}</span>
            </div>
            {project.image && project.imageSize ? (
                <div className={cn("relative", fill && "md:min-h-0 md:flex-1")}>
                    <Image
                        src={project.image}
                        alt={`${project.title} screenshot`}
                        width={project.imageSize.width}
                        height={project.imageSize.height}
                        sizes="(min-width: 768px) 600px, 100vw"
                        className={cn(
                            "block h-auto w-full",
                            fill && "md:absolute md:inset-0 md:h-full md:object-cover md:object-top"
                        )}
                    />
                </div>
            ) : (
                <div className="flex aspect-[16/10] flex-col items-center justify-center gap-1 text-center">
                    <span className="text-lg font-medium text-foreground-tertiary">{project.title}</span>
                    <span className="font-mono text-xs text-foreground-tertiary">Screenshot to be added</span>
                </div>
            )}
        </CardItem>
    );
}
