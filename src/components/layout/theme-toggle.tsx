"use client";

import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import { Sun, Moon } from "lucide-react";

const subscribe = () => () => {};

export function ThemeToggle() {
    const { resolvedTheme, setTheme } = useTheme();
    // false during SSR, true once hydrated, without a setState-in-effect
    const mounted = useSyncExternalStore(subscribe, () => true, () => false);

    const isDark = mounted && resolvedTheme === "dark";

    return (
        <button
            type="button"
            onClick={() => setTheme(isDark ? "light" : "dark")}
            className="flex size-9 cursor-pointer items-center justify-center rounded-[10px] text-foreground-muted transition-colors duration-150 hover:bg-card-hover hover:text-foreground"
            aria-label={mounted ? (isDark ? "Switch to light mode" : "Switch to dark mode") : "Toggle theme"}
        >
            {mounted ? (isDark ? <Sun className="size-4" /> : <Moon className="size-4" />) : <span className="size-4" />}
        </button>
    );
}
