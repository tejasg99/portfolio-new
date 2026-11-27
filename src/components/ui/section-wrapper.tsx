import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionWrapperProps {
  id: string;
  children: ReactNode;
  className?: string;
}

export function SectionWrapper({ id, children, className }: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={cn("relative w-full scroll-mt-16 px-4 py-24 sm:px-6 md:py-32", className)}
    >
      <div className="mx-auto max-w-6xl">{children}</div>
    </section>
  );
}
