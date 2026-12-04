"use client";

/**
 * Adapted from Aceternity UI's 3D Card (https://ui.aceternity.com/components/3d-card-effect).
 *
 * Changes from the registry version:
 * - No built-in layout (the original adds `py-20` and centers its child), so it
 *   can wrap an existing card without moving it.
 * - Tilt is scaled to the card's size and capped at `maxTilt` degrees, so wide
 *   cards don't swing 20°+ at the edges.
 * - Desktop only: off on touch / coarse pointers, narrow screens and when the
 *   user prefers reduced motion. When off, nothing listens to the mouse and
 *   `CardItem`s render flat.
 * - `CardBody` and `CardItem` are polymorphic and work outside a container
 *   (they just render flat), so the card markup stays the same either way.
 */

import { cn } from "@/lib/utils";
import React, {
    createContext,
    useContext,
    useEffect,
    useRef,
    useState,
    useSyncExternalStore,
} from "react";

/** Real hover (mouse / trackpad) on a laptop-sized screen, motion allowed */
const TILT_QUERY =
    "(hover: hover) and (pointer: fine) and (min-width: 1024px) and (prefers-reduced-motion: no-preference)";

function subscribeTilt(onChange: () => void) {
    const mql = window.matchMedia(TILT_QUERY);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
}

/** Whether the 3D hover effect should run on this device */
export function useCanTilt() {
    return useSyncExternalStore(
        subscribeTilt,
        () => window.matchMedia(TILT_QUERY).matches,
        () => false
    );
}

interface CardContextValue {
    enabled: boolean;
    hovered: boolean;
}

const CardContext = createContext<CardContextValue>({ enabled: false, hovered: false });

export const useCard3D = () => useContext(CardContext);

interface CardContainerProps {
    children?: React.ReactNode;
    /** Classes for the tilting element */
    className?: string;
    /** Classes for the outer element that holds the perspective */
    containerClassName?: string;
    /** Largest tilt in degrees, reached at the card's edges */
    maxTilt?: number;
    /** Force the effect off (it is already off on touch and small screens) */
    disabled?: boolean;
}

export const CardContainer = ({
    children,
    className,
    containerClassName,
    maxTilt = 6,
    disabled = false,
}: CardContainerProps) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const canTilt = useCanTilt();
    const enabled = canTilt && !disabled;
    const [hovered, setHovered] = useState(false);

    const reset = () => {
        if (containerRef.current) containerRef.current.style.transform = "";
    };

    // Turned off mid-hover (window resized, pointer changed): settle flat.
    // `hovered` itself is cleared by mouse leave, which stays attached.
    useEffect(() => {
        if (!enabled) reset();
    }, [enabled]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const el = containerRef.current;
        if (!el) return;
        const { left, top, width, height } = el.getBoundingClientRect();
        // -1 … 1 from the center to each edge
        const nx = (e.clientX - left - width / 2) / (width / 2);
        const ny = (e.clientY - top - height / 2) / (height / 2);
        el.style.transform = `rotateY(${(nx * maxTilt).toFixed(2)}deg) rotateX(${(-ny * maxTilt).toFixed(2)}deg)`;
    };

    const handleMouseLeave = () => {
        setHovered(false);
        reset();
    };

    return (
        <CardContext.Provider value={{ enabled, hovered }}>
            <div className={containerClassName} style={enabled ? { perspective: "1600px" } : undefined}>
                <div
                    ref={containerRef}
                    onMouseEnter={enabled ? () => setHovered(true) : undefined}
                    onMouseMove={enabled ? handleMouseMove : undefined}
                    onMouseLeave={handleMouseLeave}
                    className={cn(
                        enabled && "transition-transform duration-200 ease-out will-change-transform",
                        className
                    )}
                    style={enabled ? { transformStyle: "preserve-3d" } : undefined}
                >
                    {children}
                </div>
            </div>
        </CardContext.Provider>
    );
};

type PolymorphicProps<T extends React.ElementType, P> = P & { as?: T } & Omit<
        React.ComponentPropsWithoutRef<T>,
        keyof P | "as"
    >;

/** The card surface. Keeps 3D depth for its `CardItem`s while the effect is on. */
export const CardBody = <T extends React.ElementType = "div">({
    as,
    children,
    className,
    ...rest
}: PolymorphicProps<T, { children?: React.ReactNode; className?: string }>) => {
    const Tag: React.ElementType = as ?? "div";
    const { enabled } = useCard3D();
    return (
        <Tag className={cn(enabled && "transform-3d", className)} {...rest}>
            {children}
        </Tag>
    );
};

type CardItemOwnProps = {
    children?: React.ReactNode;
    className?: string;
    translateX?: number;
    translateY?: number;
    translateZ?: number;
    rotateX?: number;
    rotateY?: number;
    rotateZ?: number;
};

/** A layer that lifts off the card by `translateZ` px while hovered */
export const CardItem = <T extends React.ElementType = "div">({
    as,
    children,
    className,
    translateX = 0,
    translateY = 0,
    translateZ = 0,
    rotateX = 0,
    rotateY = 0,
    rotateZ = 0,
    style,
    ...rest
}: PolymorphicProps<T, CardItemOwnProps & { style?: React.CSSProperties }>) => {
    const Tag: React.ElementType = as ?? "div";
    const { enabled, hovered } = useCard3D();

    const lifted = enabled && hovered;
    const transform = lifted
        ? `translateX(${translateX}px) translateY(${translateY}px) translateZ(${translateZ}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg)`
        : undefined;

    return (
        <Tag
            className={cn(enabled && "transition-transform duration-200 ease-out", className)}
            style={{ ...style, transform }}
            {...rest}
        >
            {children}
        </Tag>
    );
};
