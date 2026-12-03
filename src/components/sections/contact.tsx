"use client";

import { ArrowUp, ArrowUpRight, FileText, Mail } from "lucide-react";
import { FiGithub, FiLinkedin } from "react-icons/fi";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { SectionHeading } from "@/components/ui/section-heading";
import { MotionWrapper } from "@/components/motion/motion-wrapper";
import { Button } from "@/components/ui/button";
import { PERSONAL_INFO } from "@/lib/constants";

const links = [
    { label: "GitHub", href: PERSONAL_INFO.github, icon: FiGithub },
    { label: "LinkedIn", href: PERSONAL_INFO.linkedin, icon: FiLinkedin },
    { label: "Resume", href: PERSONAL_INFO.resumeUrl, icon: FileText },
];

export function Contact() {
    const year = new Date().getFullYear();

    return (
        <SectionWrapper id="contact" className="pb-12 md:pb-12">
            <div className="grid gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-16">
                <MotionWrapper>
                    <SectionHeading
                        index="05"
                        label="Contact"
                        title="Looking for a developer who can own the complete solution?"
                        description="I'm open to new roles and interesting projects. Email is the quickest way to reach me."
                    />
                    <div className="mt-8 flex flex-wrap items-center gap-3">
                        <Button size="xl" asChild>
                            <a href={`mailto:${PERSONAL_INFO.email}`}>
                                <Mail aria-hidden />
                                Send an email
                            </a>
                        </Button>
                        <a
                            href={`mailto:${PERSONAL_INFO.email}`}
                            data-touch-hover
                            className="break-all px-2 font-mono text-sm text-foreground-muted underline decoration-primary/40 underline-offset-4 transition-colors duration-[120ms] hov:text-foreground hov:decoration-primary"
                        >
                            {PERSONAL_INFO.email}
                        </a>
                    </div>
                </MotionWrapper>

                <MotionWrapper delay={0.05}>
                    <ul className="divide-y divide-border border-y border-border">
                        {links.map((link) => (
                            <li key={link.label}>
                                <a
                                    href={link.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    data-touch-hover
                                    className="group flex h-14 items-center justify-between text-foreground-muted transition-colors duration-[120ms] hov:text-foreground"
                                >
                                    <span className="flex items-center gap-3 text-[15px]">
                                        <link.icon className="size-4 text-foreground-secondary transition-colors duration-[120ms] group-hover:text-primary group-data-[hovered]:text-primary" aria-hidden />
                                        {link.label}
                                    </span>
                                    <ArrowUpRight className="size-4 text-foreground-secondary transition-[transform,color] duration-[120ms] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary group-data-[hovered]:-translate-y-0.5 group-data-[hovered]:translate-x-0.5 group-data-[hovered]:text-primary" aria-hidden />
                                </a>
                            </li>
                        ))}
                    </ul>
                </MotionWrapper>
            </div>

            <footer className="mt-24 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 text-sm text-foreground-secondary sm:flex-row sm:items-center">
                <p>
                    © <span className="font-mono tabular-nums">{year}</span> {PERSONAL_INFO.name}
                </p>
                <button
                    type="button"
                    onClick={() => document.getElementById("hero")?.scrollIntoView({ behavior: "smooth" })}
                    className="flex cursor-pointer items-center gap-2 transition-colors duration-[120ms] hover:text-foreground"
                >
                    Back to top
                    <ArrowUp className="size-4" aria-hidden />
                </button>
            </footer>
        </SectionWrapper>
    );
}
