"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { PERSONAL_INFO, SECTIONS } from "@/lib/constants";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { EASE_OUT } from "@/components/motion/motion-wrapper";

export function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState("hero");
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 8);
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
        document.body.style.overflow = menuOpen ? "hidden" : "";
        return () => {
            document.body.style.overflow = "";
        };
    }, [menuOpen]);

    const scrollToSection = (id: string) => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
        setMenuOpen(false);
    };

    return (
        <>
            <header
                className={cn(
                    "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-150",
                    scrolled || menuOpen
                        ? "border-border bg-background/85 backdrop-blur-md"
                        : "border-transparent bg-transparent"
                )}
            >
                <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
                    <button
                        type="button"
                        onClick={() => scrollToSection("hero")}
                        className="cursor-pointer text-[15px] font-medium text-foreground"
                    >
                        {PERSONAL_INFO.name}
                    </button>

                    <ul className="hidden items-center gap-1 md:flex">
                        {SECTIONS.slice(1).map((section) => (
                            <li key={section.id}>
                                <button
                                    type="button"
                                    onClick={() => scrollToSection(section.id)}
                                    aria-current={activeSection === section.id ? "true" : undefined}
                                    className={cn(
                                        "h-9 cursor-pointer rounded-lg px-3 text-sm transition-colors duration-150",
                                        activeSection === section.id
                                            ? "bg-background-tertiary text-foreground"
                                            : "text-foreground-muted hover:text-foreground"
                                    )}
                                >
                                    {section.label}
                                </button>
                            </li>
                        ))}
                    </ul>

                    <div className="hidden items-center gap-2 md:flex">
                        <ThemeToggle />
                        <a
                            href={PERSONAL_INFO.resumeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-9 items-center rounded-[10px] bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors duration-150 hover:bg-primary/88"
                        >
                            Resume
                        </a>
                    </div>

                    <div className="flex items-center gap-2 md:hidden">
                        <ThemeToggle />
                        <button
                            type="button"
                            onClick={() => setMenuOpen((open) => !open)}
                            className="flex size-9 cursor-pointer items-center justify-center rounded-[10px] border border-border text-foreground transition-colors duration-150 hover:bg-card-hover"
                            aria-label={menuOpen ? "Close menu" : "Open menu"}
                            aria-expanded={menuOpen}
                        >
                            {menuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
                        </button>
                    </div>
                </nav>
            </header>

            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        className="fixed inset-x-0 bottom-0 top-16 z-40 bg-background md:hidden"
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.2, ease: EASE_OUT }}
                    >
                        <nav className="flex flex-col px-4 pt-4">
                            {SECTIONS.map((section, i) => (
                                <button
                                    key={section.id}
                                    type="button"
                                    onClick={() => scrollToSection(section.id)}
                                    className={cn(
                                        "flex h-14 cursor-pointer items-center gap-4 border-b border-border text-left text-xl",
                                        activeSection === section.id ? "text-foreground" : "text-foreground-muted"
                                    )}
                                >
                                    <span className="font-mono text-xs tabular-nums text-foreground-secondary">
                                        {String(i).padStart(2, "0")}
                                    </span>
                                    {section.label}
                                </button>
                            ))}
                            <div className="mt-8 flex gap-6 text-sm text-foreground-muted">
                                <a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer">GitHub</a>
                                <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
                                <a href={PERSONAL_INFO.resumeUrl} target="_blank" rel="noopener noreferrer">Resume</a>
                            </div>
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
