"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { HERO_ENDPOINTS, PERSONAL_INFO } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { EASE_OUT } from "@/components/motion/motion-wrapper";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

export function Hero() {
    const reducedMotion = useReducedMotion();

    const rise = (delay: number) =>
        reducedMotion
            ? {}
            : {
                initial: { opacity: 0, y: 8 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.45, ease: EASE_OUT, delay },
            };

    return (
        <section id="hero" className="relative flex min-h-dvh w-full items-center px-4 pb-16 pt-28 sm:px-6 md:pt-24">
            <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,480px)] lg:gap-16">
                {/* Copy */}
                <div>
                    <motion.p {...rise(0)} className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-foreground-muted">
                        <span className="text-foreground">{PERSONAL_INFO.name}</span>
                        <span className="h-px w-4 bg-foreground-tertiary" aria-hidden />
                        <span>{PERSONAL_INFO.title}, {PERSONAL_INFO.location}</span>
                    </motion.p>

                    <motion.h1
                        {...rise(0.05)}
                        className="mt-6 max-w-[16ch] text-[40px] font-medium leading-[1.06] tracking-[-0.03em] text-foreground text-balance sm:text-5xl lg:text-[60px]"
                    >
                        {PERSONAL_INFO.headline}
                    </motion.h1>

                    <motion.p {...rise(0.1)} className="mt-6 max-w-xl text-lg leading-7 text-foreground-muted">
                        {PERSONAL_INFO.tagline}
                    </motion.p>

                    <motion.div {...rise(0.15)} className="mt-10 flex flex-wrap items-center gap-3">
                        <Button size="xl" onClick={() => scrollTo("projects")}>
                            View projects
                        </Button>
                        <Button size="xl" variant="secondary" onClick={() => scrollTo("contact")}>
                            Get in touch
                        </Button>
                    </motion.div>

                    <motion.p {...rise(0.2)} className="mt-8 flex items-center gap-2 text-sm text-foreground-secondary">
                        <span className="size-1.5 rounded-full bg-positive" aria-hidden />
                        Available for opportunities
                    </motion.p>
                </div>

                {/* Product view: the real API behind AI Habit Coach */}
                <motion.div {...rise(0.2)}>
                    <ApiPanel />
                </motion.div>
            </div>
        </section>
    );
}

function ApiPanel() {
    return (
        <figure className="overflow-hidden rounded-2xl border border-border bg-card shadow-(--shadow-float)">
            <div className="flex h-11 items-center justify-between border-b border-border px-4">
                <span className="font-mono text-xs text-foreground-muted">ai-habit-coach / API</span>
                <a
                    href="https://ai-habit-coach-6vmk.onrender.com/docs"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-xs text-foreground-secondary transition-colors duration-150 hover:text-foreground"
                >
                    Swagger docs
                    <ArrowUpRight className="size-3.5" aria-hidden />
                </a>
            </div>

            <ul className="divide-y divide-border">
                {HERO_ENDPOINTS.map((endpoint) => (
                    <li key={endpoint.path} className="grid h-11 grid-cols-[48px_minmax(0,1fr)_auto] items-center gap-3 px-4">
                        <span className="font-mono text-[11px] text-foreground-secondary">{endpoint.method}</span>
                        <span className="truncate font-mono text-[13px] text-foreground">{endpoint.path}</span>
                        <span className="hidden text-xs text-foreground-secondary sm:block">{endpoint.note}</span>
                    </li>
                ))}
            </ul>

            <figcaption className="grid grid-cols-3 border-t border-border bg-background-secondary">
                {[
                    { value: "223", label: "tests" },
                    { value: "97%", label: "coverage" },
                    { value: "7", label: "migrations" },
                ].map((stat, i) => (
                    <div key={stat.label} className={i > 0 ? "border-l border-border px-4 py-3" : "px-4 py-3"}>
                        <p className="font-mono text-base tabular-nums text-foreground">{stat.value}</p>
                        <p className="text-xs text-foreground-secondary">{stat.label}</p>
                    </div>
                ))}
            </figcaption>
        </figure>
    );
}
