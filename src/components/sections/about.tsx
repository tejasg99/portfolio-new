"use client";

import { SectionWrapper } from "@/components/ui/section-wrapper";
import { SectionHeading } from "@/components/ui/section-heading";
import { MotionWrapper } from "@/components/motion/motion-wrapper";
import { PERSONAL_INFO } from "@/lib/constants";

const facts = [
    { label: "Location", value: PERSONAL_INFO.location },
    { label: "Focus", value: "Web, mobile and backend" },
    { label: "Education", value: "MCA, Lovely Professional University" },
    { label: "Status", value: "Available for opportunities" },
];

export function About() {
    return (
        <SectionWrapper id="about">
            <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
                <MotionWrapper>
                    <SectionHeading index="01" label="About" title="Who I am and how I work" />
                </MotionWrapper>

                <MotionWrapper delay={0.05} className="space-y-5 text-base leading-[26px] text-foreground-muted md:text-[17px] md:leading-7">
                    <p>
                        I&apos;m a full stack developer. On the server I build REST APIs with Python, FastAPI,
                        SQLAlchemy and PostgreSQL, with JWT auth, schema migrations, LLM integration and test
                        suites that run in CI on every push.
                    </p>
                    <p>
                        On the client side I work in Next.js, React and TypeScript, and in the MERN stack with
                        Node.js, Express and MongoDB. I&apos;ve shipped frontend features at an AI product studio and
                        worked on a production React Native app on the Play Store.
                    </p>
                    <p>
                        I like letting the database enforce the rules, treating model output as untrusted input,
                        and writing code the next person can read. Away from the keyboard I play musical
                        instruments.
                    </p>

                    <dl className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-border bg-border pt-0 sm:grid-cols-2">
                        {facts.map((fact) => (
                            <div key={fact.label} className="bg-card px-4 py-3">
                                <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-foreground-secondary">{fact.label}</dt>
                                <dd className="mt-1 text-sm text-foreground">{fact.value}</dd>
                            </div>
                        ))}
                    </dl>
                </MotionWrapper>
            </div>
        </SectionWrapper>
    );
}
