"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { PERSONAL_INFO } from "@/lib/constants";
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
        <section id="hero" className="relative flex min-h-dvh w-full items-center overflow-x-clip px-5 pb-16 pt-28 sm:px-6 md:pt-24">
            <div className="mx-auto grid w-full max-w-[1160px] items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,460px)] lg:gap-16">
                {/* Portrait first on small screens, right column on wide ones */}
                <motion.div
                    {...(reducedMotion
                        ? {}
                        : {
                            initial: { opacity: 0, scale: 0.94 },
                            animate: { opacity: 1, scale: 1 },
                            transition: { duration: 0.8, ease: EASE_OUT, delay: 0.1 },
                        })}
                    className="mx-auto w-[min(68vw,300px)] sm:w-[340px] lg:order-2 lg:w-full lg:max-w-[420px]"
                >
                    <div className="horizon">
                        <div className="horizon-halo" aria-hidden />
                        <div className="horizon-disk" aria-hidden />
                        <div className="horizon-orbit" aria-hidden />
                        <div className="horizon-core">
                            <Image
                                src="/heroimg.PNG"
                                alt={`Portrait of ${PERSONAL_INFO.name}`}
                                width={622}
                                height={787}
                                priority
                                sizes="(min-width: 1024px) 440px, (min-width: 640px) 360px, 70vw"
                            />
                        </div>
                        <div className="horizon-ring" aria-hidden />
                    </div>
                </motion.div>

                {/* Copy */}
                <div className="text-center lg:text-left">
                    <motion.p
                        {...rise(0)}
                        className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-sm text-foreground-muted lg:justify-start"
                    >
                        <span className="text-foreground">{PERSONAL_INFO.name}</span>
                        <span className="h-px w-4 bg-secondary/50" aria-hidden />
                        <span>{PERSONAL_INFO.title}, {PERSONAL_INFO.location}</span>
                    </motion.p>

                    <motion.h1
                        {...rise(0.05)}
                        className="mx-auto mt-6 max-w-[18ch] font-display text-[34px] font-bold leading-[40px] tracking-[-0.6px] text-foreground text-balance sm:text-[44px] sm:leading-[50px] lg:mx-0 lg:text-[52px] lg:leading-[58px] lg:tracking-[-1.2px]"
                    >
                        {PERSONAL_INFO.headline}
                    </motion.h1>

                    <motion.p
                        {...rise(0.1)}
                        className="mx-auto mt-6 max-w-xl text-base leading-[26px] text-foreground-muted sm:text-lg sm:leading-7 lg:mx-0"
                    >
                        {PERSONAL_INFO.tagline}
                    </motion.p>

                    <motion.div
                        {...rise(0.15)}
                        className="mt-10 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
                    >
                        <Button size="xl" onClick={() => scrollTo("projects")}>
                            View projects
                        </Button>
                        <Button size="xl" variant="secondary" onClick={() => scrollTo("contact")}>
                            Get in touch
                        </Button>
                    </motion.div>

                    <motion.p
                        {...rise(0.2)}
                        className="mt-8 flex items-center justify-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-foreground-secondary lg:justify-start"
                    >
                        <span className="size-1.5 rounded-full bg-positive shadow-[0_0_8px_1px_rgba(110,231,183,0.6)]" aria-hidden />
                        Available for opportunities
                    </motion.p>
                </div>
            </div>
        </section>
    );
}
