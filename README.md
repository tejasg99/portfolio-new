# Portfolio - Full Stack Developer

My portfolio website, built with Next.js 16. It uses **Singularity**, a dark-only design inspired by a black hole's event horizon: near-black surfaces, amber light, thin borders and liquid glass controls.

## ✨ Features

- **Dark-only theme**: one carefully tuned palette, with no light mode or theme toggle
- **Event horizon hero**: a portrait inside a rotating amber photon ring, with an accretion disk and a slow outer orbit
- **Liquid glass**: the navbar and buttons blur what's behind them and have a highlight that follows the pointer
- **Scroll-driven projects**: scrolling moves project cards in from the side, one at a time, and the cards tilt in 3D on desktop
- **Animated skills grid**: a bento layout with small product scenes that play once as they scroll into view
- **Touch parity**: tapping a chip, card or button on a touch screen shows the same effect as hovering on desktop
- **Reduced motion support**: animation is cut back for visitors who ask for less of it

## 🎨 Design System

The full specification is in [singularity_design_system.md](singularity_design_system.md). The values the site uses are CSS variables in [src/app/globals.css](src/app/globals.css).

### Color

| Role | Token | Value |
|---|---|---|
| Page background | `--color-background` | `#09080b` |
| Cards | `--color-card` | `#111014` |
| Raised surfaces | `--color-background-tertiary` | `#201d24` |
| Borders | `--color-border` | `#2f2a33` |
| Main text | `--color-foreground` | `#f2ece4` |
| Muted text | `--color-foreground-muted` | `#b8aea4` |
| Primary (amber) | `--color-primary` | `#ffb969` |
| Deep amber | `--color-primary-container` | `#e89b3c` |
| Secondary (champagne) | `--color-secondary` | `#ebbe91` |
| Tertiary (cyan) | `--color-tertiary` | `#82cfff` |

### Typography

| Font | Used for |
|---|---|
| Space Grotesk | Headings and display text |
| Ubuntu | Body text and interface labels |
| Space Mono | Section numbers, small labels, dates and figures |

Ubuntu and Space Mono load through `next/font`. Space Grotesk is linked from Google Fonts in `layout.tsx`, because `next/font` can't resolve its URLs under Turbopack.

### Components and effects

- **Glass** (`.glass`, `.glass-amber`, `.glass-btn`): a blurred backdrop with a bright rim and a pointer highlight. Primary buttons use the amber version. Browsers without `backdrop-filter` get a solid background.
- **Navbar**: full width at the top of the page, then shrinks into a floating glass pill on scroll. On phones the menu opens as a glass sheet.
- **Tech chips**: neutral by default, with a glow in the technology's brand color on hover or tap.
- **Project cards**: tilt by up to 6° toward the pointer, on screens at least 1024px wide with a mouse or trackpad.
- **Entrances**: sections fade in and rise 8px, once.

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Framework | Next.js 16 (App Router), React 19 |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4, CSS variables |
| Animations | Framer Motion, CSS keyframes |
| Smooth scroll | Lenis |
| Theme | next-themes (locked to dark) |
| Icons | Lucide React, react-icons |
| UI components | shadcn/ui (customized), a 3D card adapted from Aceternity UI |

## 🚀 Getting Started

### Prerequisites

- Node.js 20.9 or later
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/tejasg99/portfolio-new.git

# Navigate to the project
cd portfolio-new

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open http://localhost:3000 to view the site.

### Build for Production

```bash
# Create production build
npm run build

# Start production server
npm start
```

## 📁 Project Structure

```
public/                     # Portrait and project screenshots
src/
├── app/
│   ├── layout.tsx          # Root layout, fonts, metadata and providers
│   ├── page.tsx            # Main page with all sections
│   ├── globals.css         # Design tokens, glass, chip and hero styles
│   └── icon.png            # Favicon
├── components/
│   ├── layout/             # Navbar, smooth scroll, theme provider, touch hover
│   ├── motion/             # Shared entrance animation
│   ├── sections/           # Page sections (Hero, About, etc.)
│   ├── stageshow/          # Animated scenes for the skills grid
│   └── ui/                 # Button, 3D card, tech chip, section heading, etc.
├── hooks/                  # Custom React hooks
├── lib/                    # Site content (constants.ts) and utilities
└── types/                  # TypeScript type definitions
```

## 🎯 Sections

- **Hero**: portrait inside the event horizon, headline and calls to action
- **About**: short introduction and quick facts
- **Skills**: bento grid of skill groups with animated scenes
- **Projects**: side-scrolling cards on larger screens, and a plain vertical list on phones, short screens and with reduced motion
- **Experience**: timeline that fills with amber as you scroll
- **Contact**: email, GitHub, LinkedIn and resume links

## ⚙️ Customization

### Content

Edit `src/lib/constants.ts` to update:

- `PERSONAL_INFO`: name, title, headline, tagline and links
- `SKILL_GROUPS`: skills in each group
- `PROJECTS`: projects, shown in array order
- `EXPERIENCE`: work history

The About text is in `src/components/sections/about.tsx`.

### Adding a project

1. Put a screenshot in `public/`.
2. Add an entry to `PROJECTS`, with the screenshot's path in `image` and its pixel size in `imageSize`. Without an image, the card shows a placeholder.

### Adding a skill

1. Add the name to a group in `SKILL_GROUPS`.
2. Add its icon to `iconMap` in `src/components/ui/skill-icon.tsx`.
3. Add its glow color to `BRAND` in `src/components/ui/tech-chip.tsx`.

Steps 2 and 3 are optional. A skill without them shows no icon and glows in the text color. A new group also needs a tile in `TILES` in `src/components/sections/skills.tsx`.

### Theme

Change the CSS variables in the `:root` block of `src/app/globals.css`. Some glows and the hero's rings use amber values written directly in the styles, so search for `255, 185, 105` and `232, 155, 60` if you change the accent color.

## ♿ Accessibility

- With `prefers-reduced-motion`, smooth scrolling, entrance animations and card tilt are off, and projects show as a plain list
- Semantic HTML, with labels on icon-only buttons
- Visible amber focus outline for keyboard users
- The projects carousel scrolls to a card when it receives keyboard focus
- The mobile menu closes with Escape
