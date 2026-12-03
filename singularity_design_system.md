---
name: "Singularity — Event Horizon Dark System"
description: "Dark-mode-only developer portfolio design system inspired by gravitational lensing, warm amber-gold accretion light, and deep cosmic obsidian surfaces."
---

## Overview

**Singularity** is a dark-mode-only editorial and technical design system built for a full-stack developer portfolio. Inspired by the visual physics of a black hole's event horizon, it pairs vast cosmic obsidian surfaces with incandescent amber-gold accretion highlights, razor-sharp hairline borders, and disciplined typographic hierarchy.

- **Audience:** Engineering leads, technical founders, and recruiters evaluating full-stack, API, and mobile systems.
- **Design Style:** Cosmic Minimalism meets Precision Technical Editorial — generous negative space, crisp 1px gravitational-ring borders, subtle warm amber luminescence, and zero light-mode clutter.

## Colors

The palette is strictly **dark-mode only**, anchored by deep cosmic obsidian neutrals that evoke the void around an event horizon without using pure `#000000` on text surfaces, paired with incandescent amber-gold (`#FFB969` / `#E89B3C`) from the accretion disk.

- **Primary (`#FFB969` / `#E89B3C`):** Represents the luminous accretion disk and gravitational lensing arcs. Used for primary CTAs, active indicators, and key focal highlights.
- **Secondary (`#EBBE91`):** Warm champagne starlight used for subtle metadata, timeline markers, and secondary highlights.
- **Tertiary (`#82CFFF`):** Cool stellar-cyan used sparingly for terminal/CI status and code syntax accents.
- **Surfaces (`#09080B` → `#242026`):** Deep cosmic obsidian tiers that step outward in subtle tonal elevation without muddy brown casts.

```yaml
colors:
  primary: "#FFB969"
  on-primary: "#482900"
  primary-container: "#E89B3C"
  on-primary-container: "#2B1700"
  secondary: "#EBBE91"
  on-secondary: "#452B09"
  secondary-container: "#3B2B18"
  on-secondary-container: "#FFDDBB"
  tertiary: "#82CFFF"
  on-tertiary: "#00344B"
  tertiary-container: "#004C6B"
  on-tertiary-container: "#C6E7FF"
  error: "#FFB4AB"
  on-error: "#690005"
  error-container: "#93000A"
  on-error-container: "#FFDAD6"
  success: "#6EE7B7"
  on-success: "#022C22"
  background: "#09080B"
  on-background: "#F2ECE4"
  surface: "#09080B"
  surface-dim: "#060507"
  surface-bright: "#2E2A31"
  surface-container-lowest: "#060507"
  surface-container-low: "#111014"
  surface-container: "#17151B"
  surface-container-high: "#201D24"
  surface-container-highest: "#2A262F"
  on-surface: "#F2ECE4"
  surface-variant: "#2A262F"
  on-surface-variant: "#B8AEA4"
  outline: "#8C8278"
  outline-variant: "#2F2A33"
  inverse-surface: "#F2ECE4"
  inverse-on-surface: "#17151B"
  inverse-primary: "#885200"
  shadow: "#000000"
  scrim: "#000000"
```

## Typography

A three-family technical pairing balances architectural presence with code legibility: **Space Grotesk** for display and section headlines, **Ubuntu** for clean body copy and UI labels, and **Space Mono** for code blocks, terminal outputs, endpoint metrics, and section indices.

```yaml
typography:
  display-lg:
    fontFamily: "Space Grotesk"
    fontSize: 52px
    fontWeight: 700
    lineHeight: 58px
    letterSpacing: -1.2px
  display-lg-mobile:
    fontFamily: "Space Grotesk"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.6px
  headline-lg:
    fontFamily: "Space Grotesk"
    fontSize: 36px
    fontWeight: 600
    lineHeight: 42px
    letterSpacing: -0.75px
  headline-lg-mobile:
    fontFamily: "Space Grotesk"
    fontSize: 26px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.4px
  headline-md:
    fontFamily: "Space Grotesk"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: -0.3px
  title-lg:
    fontFamily: "Space Grotesk"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: -0.2px
  title-md:
    fontFamily: "Ubuntu"
    fontSize: 16px
    fontWeight: 500
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Ubuntu"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-md:
    fontFamily: "Ubuntu"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Ubuntu"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Ubuntu"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Space Mono"
    fontSize: 11px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0.4px
  mono-md:
    fontFamily: "Space Mono"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
```

## Layout & Spacing

Desktop layouts use a **Fixed-Max-Width Grid** (`max-w-[1160px]`) centered in the viewport with generous vertical breathing room between major sections (`80px`–`96px`). Mobile layouts collapse cleanly to a single-column **Fluid Grid** with `20px` horizontal margins. All internal component spacing follows a strict `4px` / `8px` base scale.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 80px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy relies on **tonal surface stepping** (`surface` → `surface-container-low` → `surface-container` → `surface-container-high`) combined with **low-contrast 1px hairline borders** (`outline-variant`). Primary focal elements—such as the black hole singularity visual and featured project showcase—use subtle warm amber radial luminescence rather than heavy drop shadows.

## Shapes

Architectural, precision-cut geometry with restrained corner radii. Cards and code windows use `12px`–`16px` (`md`–`lg`) corners; interactive buttons and tech-stack chips use `8px` (`DEFAULT`) or `9999px` (`full`) pills for status indicators.

```yaml
rounded:
  sm: 6px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is gravitational and deliberate: interactive hover states respond crisply in `120ms`, while orbital/horizon accents use slow, imperceptible transitions. Only `transform`, `opacity`, and color properties are animated.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 160ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Direct, grounded, engineering-first. Concrete metrics (`20 endpoints`, `223 tests`, `97% coverage`) and real stack names replace buzzwords.
- **Capitalisation:** Sentence case for headlines, descriptions, and buttons; uppercase or mono only for short section indices (`01 / About`).
- **Action labels:** Clear verb-noun or destination labels (`View projects`, `Get in touch`, `Resume`, `Live API docs`).

