"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { PERSONAL_INFO, SECTIONS } from "@/lib/constants";
import { EASE_OUT } from "@/components/motion/motion-wrapper";

/** Scroll distance after which the bar lifts off into the floating pill */
const PILL_AFTER = 24;

export function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState("hero");
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > PILL_AFTER);
            const atBottom =
                window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
            if (atBottom) {
                setActiveSection(SECTIONS[SECTIONS.length - 1].id);
                return;
            }
            for (const { id } of [...SECTIONS].reverse()) {
                const el = document.getElementById(id);
                if (el && el.getBoundingClientRect().top <= 120) {
                    setActiveSection(id);
                    break;
                }
            }
        };
        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        if (!menuOpen) return;
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [menuOpen]);

    const scrollToSection = (id: string) => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
        setMenuOpen(false);
    };

    const pill = scrolled || menuOpen;

    return (
        <>
            {/* Tap-away layer for the mobile menu */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.button
                        type="button"
                        aria-label="Close menu"
                        tabIndex={-1}
                        className="fixed inset-0 z-40 cursor-default bg-background/50 backdrop-blur-[2px] md:hidden"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        onClick={() => setMenuOpen(false)}
                    />
                )}
            </AnimatePresence>

            <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-3 sm:px-4">
                <nav
                    data-pill={pill || undefined}
                    className={cn(
                        "pointer-events-auto relative mx-auto flex w-full items-center justify-between",
                        // Width, offset and corners settle with a slight overshoot: the "pop"
                        "transition-[max-width,margin,padding,height,border-radius] duration-500 ease-[cubic-bezier(0.34,1.32,0.64,1)]",
                        pill
                            ? "mt-3 h-14 max-w-[min(760px,100%)] rounded-full pl-5 pr-2"
                            : "mt-0 h-16 max-w-[1160px] rounded-none px-2 sm:px-3"
                    )}
                >
                    {/* The glass body fades and springs in under the content */}
                    <div
                        aria-hidden
                        className={cn(
                            "glass absolute inset-0 -z-10 rounded-[inherit]",
                            "transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.34,1.4,0.64,1)]",
                            pill ? "scale-100 opacity-100" : "scale-[0.97] opacity-0"
                        )}
                    />

                    <button
                        type="button"
                        onClick={() => scrollToSection("hero")}
                        className="flex cursor-pointer items-center gap-2.5 font-display text-[15px] font-semibold tracking-[-0.01em] text-foreground"
                    >
                        <span
                            aria-hidden
                            className="size-2.5 rounded-full bg-background shadow-[0_0_0_1.5px_var(--color-primary),0_0_10px_1px_rgba(255,185,105,0.6)]"
                        />
                        {PERSONAL_INFO.name}
                    </button>

                    <ul className="hidden items-center gap-0.5 md:flex">
                        {SECTIONS.slice(1).map((section) => {
                            const active = activeSection === section.id;
                            return (
                                <li key={section.id} className="relative">
                                    {active && (
                                        <motion.span
                                            layoutId="nav-lens"
                                            aria-hidden
                                            className="absolute inset-0 rounded-full bg-white/[0.07] shadow-[inset_0_1px_0_rgba(255,255,255,0.14),inset_0_0_0_1px_rgba(255,255,255,0.06)]"
                                            transition={{ type: "spring", stiffness: 420, damping: 34 }}
                                        />
                                    )}
                                    <button
                                        type="button"
                                        onClick={() => scrollToSection(section.id)}
                                        aria-current={active ? "true" : undefined}
                                        className={cn(
                                            "relative h-9 cursor-pointer rounded-full px-3.5 text-sm transition-colors duration-[120ms]",
                                            active ? "text-foreground" : "text-foreground-muted hover:text-foreground"
                                        )}
                                    >
                                        {section.label}
                                    </button>
                                </li>
                            );
                        })}
                    </ul>

                    <div className="hidden md:block">
                        <a
                            href={PERSONAL_INFO.resumeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-touch-hover
                            className="glass glass-amber glass-btn inline-flex h-10 items-center rounded-full px-5 text-sm font-medium"
                        >
                            Resume
                        </a>
                    </div>

                    <button
                        type="button"
                        onClick={() => setMenuOpen((open) => !open)}
                        data-touch-hover
                        className="glass glass-btn flex size-10 cursor-pointer items-center justify-center rounded-full text-foreground md:hidden"
                        aria-label={menuOpen ? "Close menu" : "Open menu"}
                        aria-expanded={menuOpen}
                        aria-controls="mobile-menu"
                    >
                        {menuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
                    </button>

                    {/* Mobile menu: a glass sheet dropping from the pill */}
                    <AnimatePresence>
                        {menuOpen && (
                            <motion.div
                                id="mobile-menu"
                                className="glass absolute inset-x-0 top-full mt-2 rounded-[28px] p-2 md:hidden"
                                style={{ transformOrigin: "top center" }}
                                initial={{ opacity: 0, y: -8, scale: 0.96 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: -6, scale: 0.97 }}
                                transition={{ duration: 0.28, ease: EASE_OUT }}
                            >
                                <ul>
                                    {SECTIONS.map((section, i) => (
                                        <li key={section.id}>
                                            <button
                                                type="button"
                                                onClick={() => scrollToSection(section.id)}
                                                className={cn(
                                                    "flex h-12 w-full cursor-pointer items-center gap-4 rounded-[20px] px-4 text-left font-display text-lg transition-colors duration-[120ms] active:bg-white/[0.06]",
                                                    activeSection === section.id
                                                        ? "bg-white/[0.06] text-foreground"
                                                        : "text-foreground-muted"
                                                )}
                                            >
                                                <span className="font-mono text-[11px] tabular-nums text-secondary">
                                                    {String(i).padStart(2, "0")}
                                                </span>
                                                {section.label}
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                                <div className="mt-2 flex items-center gap-2 border-t border-white/[0.06] px-2 pt-3 pb-1">
                                    <a
                                        href={PERSONAL_INFO.resumeUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="glass glass-amber glass-btn inline-flex h-10 items-center rounded-full px-5 text-sm font-medium"
                                    >
                                        Resume
                                    </a>
                                    <a
                                        href={PERSONAL_INFO.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="px-3 text-sm text-foreground-muted active:text-foreground"
                                    >
                                        GitHub
                                    </a>
                                    <a
                                        href={PERSONAL_INFO.linkedin}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="px-3 text-sm text-foreground-muted active:text-foreground"
                                    >
                                        LinkedIn
                                    </a>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </nav>
            </header>
        </>
    );
}
