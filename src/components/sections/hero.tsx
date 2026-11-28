"use client";

import { motion } from "framer-motion";
import { PERSONAL_INFO } from "@/lib/constants";
import { HeroScene } from "@/components/stageshow/hero-scene";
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
            <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,560px)] lg:gap-14">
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

                {/* One habit ticked off across mobile, API and web */}
                <motion.div {...rise(0.2)} className="w-full min-w-0">
                    <HeroScene />
                </motion.div>
            </div>
        </section>
    );
}
