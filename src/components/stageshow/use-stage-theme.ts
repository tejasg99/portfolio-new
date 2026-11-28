"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";

const subscribe = () => () => {};

/**
 * The site's resolved theme as a Stage theme. Returns null on the server and
 * during hydration so a scene never renders in the wrong theme and then flips.
 */
export function useStageTheme(): "light" | "dark" | null {
    const { resolvedTheme } = useTheme();
    const mounted = useSyncExternalStore(subscribe, () => true, () => false);
    if (!mounted || !resolvedTheme) return null;
    return resolvedTheme === "dark" ? "dark" : "light";
}
