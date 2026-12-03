"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import { ReactNode } from "react";

interface ThemeProviderProps {
    children: ReactNode;
}

/** The site is dark only. Kept as a provider so the stageshow scenes can read the resolved theme. */
export function ThemeProvider({ children }: ThemeProviderProps) {
    return (
        <NextThemesProvider attribute="class" forcedTheme="dark" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
            {children}
        </NextThemesProvider>
    );
}
