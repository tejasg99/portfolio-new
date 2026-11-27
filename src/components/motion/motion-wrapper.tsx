"use client";

import { motion, HTMLMotionProps } from "framer-motion";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

interface MotionWrapperProps extends HTMLMotionProps<"div"> {
    children: React.ReactNode;
    className?: string;
    delay?: number;
}

/** The one entrance used across the site: a short fade and 8px rise, once */
export function MotionWrapper({ children, className, delay = 0, ...props }: MotionWrapperProps) {
    const reducedMotion = useReducedMotion();

    if (reducedMotion) {
        return <div className={className}>{children}</div>;
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: EASE_OUT, delay }}
            className={className}
            {...props}
        >
            {children}
        </motion.div>
    );
}
