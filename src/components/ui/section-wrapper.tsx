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
      className={cn("relative w-full scroll-mt-20 px-5 py-20 sm:px-6 md:py-24", className)}
    >
      <div className="mx-auto max-w-[1160px]">{children}</div>
    </section>
  );
}
