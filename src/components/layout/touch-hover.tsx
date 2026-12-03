"use client";

import { useEffect } from "react";

/** How long a tapped element keeps its hover look on touch screens */
const HOLD_MS = 1800;

/**
 * One document-level listener that gives touch screens the hover states
 * desktop gets:
 * - Tapping an element marked `data-touch-hover` sets `data-hovered` on it
 *   for a moment (one at a time), which the `hov:` variant and `.chip` /
 *   `.glass-btn` styles treat like :hover.
 * - Liquid glass surfaces get their specular glint moved to the pointer
 *   (mouse move or finger down) through `--mx` / `--my`.
 */
export function TouchHover() {
    useEffect(() => {
        let current: HTMLElement | null = null;
        let timer: number | undefined;

        const clear = () => {
            current?.removeAttribute("data-hovered");
            current = null;
            window.clearTimeout(timer);
        };

        const moveGlint = (e: PointerEvent) => {
            const glass = (e.target as Element | null)?.closest?.<HTMLElement>(".glass");
            if (!glass) return;
            const rect = glass.getBoundingClientRect();
            glass.style.setProperty("--mx", `${e.clientX - rect.left}px`);
            glass.style.setProperty("--my", `${e.clientY - rect.top}px`);
        };

        const onPointerDown = (e: PointerEvent) => {
            moveGlint(e);
            if (e.pointerType === "mouse") return;
            const el = (e.target as Element | null)?.closest?.<HTMLElement>("[data-touch-hover]") ?? null;
            if (el === current && el) {
                // Re-tap keeps it lit a little longer
                window.clearTimeout(timer);
                timer = window.setTimeout(clear, HOLD_MS);
                return;
            }
            clear();
            if (!el) return;
            current = el;
            el.setAttribute("data-hovered", "");
            timer = window.setTimeout(clear, HOLD_MS);
        };

        const onPointerMove = (e: PointerEvent) => {
            if (e.pointerType === "mouse") moveGlint(e);
        };

        document.addEventListener("pointerdown", onPointerDown, { passive: true });
        document.addEventListener("pointermove", onPointerMove, { passive: true });
        return () => {
            clear();
            document.removeEventListener("pointerdown", onPointerDown);
            document.removeEventListener("pointermove", onPointerMove);
        };
    }, []);

    return null;
}
