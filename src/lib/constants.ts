import type { Project, SkillGroup } from "@/types";

export const SECTIONS = [
    { id: "hero", label: "Home" },
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "experience", label: "Experience" },
    { id: "contact", label: "Contact" },
] as const;

export const PERSONAL_INFO = {
    name: "Tejas Gawade",
    title: "Full stack developer",
    headline: "Jack of all tech – frontend, backend and mobile",
    tagline:
        "Full stack developer working in Python, FastAPI and PostgreSQL on the server, and Next.js, React and the MERN stack on the client. Most of my time goes into secure auth, data integrity and tests that catch real bugs.",
    email: "tgawade092@gmail.com",
    github: "https://github.com/tejasg99",
    linkedin: "https://www.linkedin.com/in/tejas-gawade-97t",
    location: "Pune, India",
    resumeUrl: "https://drive.google.com/file/d/1LJQjdUJs877LvYRdp64WqB8MyIiZm2Kj/view?usp=sharing",
};

export const SKILL_GROUPS: SkillGroup[] = [
    {
        name: "Languages",
        items: ["Python", "TypeScript", "JavaScript", "SQL", "HTML", "CSS"],
    },
    {
        name: "Backend",
        items: ["FastAPI", "SQLAlchemy", "Alembic", "Pydantic", "Pytest", "Node.js", "Express", "REST APIs", "JWT"],
    },
    {
        name: "Databases",
        items: ["PostgreSQL", "MongoDB", "Prisma", "Mongoose", "Supabase"],
    },
    {
        name: "Frontend and mobile",
        items: ["React", "Next.js", "React Native", "Expo", "Tailwind CSS", "Redux", "TanStack Query", "Socket.io"],
    },
    {
        name: "DevOps and tools",
        items: ["Docker", "GitHub Actions", "Git", "Render", "Neon", "Postman", "Linux"],
    },
];

export const PROJECTS: Project[] = [
    {
        id: 1,
        title: "AI Habit Coach",
        kind: "REST API and mobile app",
        summary:
            "A habit and fitness coach. After a short onboarding an LLM writes a personalised 7-day plan of workouts, meals and habits, and the API tracks daily completions, streaks and progress, with push reminders at each user's local time.",
        highlights: [
            "FastAPI backend with JWT access and refresh tokens, Argon2 hashing and per-account login throttling",
            "Gemini plan generation validated against a strict Pydantic schema, retried on failure and never stored when invalid",
            "Idempotency enforced by PostgreSQL constraints, so retries and concurrent requests stay safe",
            "React Native client in Expo with typed API calls generated from the committed OpenAPI contract",
        ],
        figures: [
            { value: "20", label: "endpoints" },
            { value: "223", label: "tests" },
            { value: "97%", label: "coverage" },
        ],
        stack: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "Alembic", "Docker", "GitHub Actions", "React Native", "Expo"],
        image: "/ai-habit-coach-ss.png",
        imageSize: { width: 2880, height: 2142 },
        previewUrl: "ai-habit-coach-6vmk.onrender.com/docs",
        links: [
            { label: "Live API docs", href: "https://ai-habit-coach-6vmk.onrender.com/docs", primary: true },
            { label: "Backend", href: "https://github.com/tejasg99/ai-habit-coach", github: true },
            { label: "App", href: "https://github.com/tejasg99/habitcoach-app", github: true },
        ],
    },
    {
        id: 2,
        title: "Chat2vent",
        kind: "Real-time chat app",
        summary:
            "Direct messages and group chats that update live, with replies, reactions, photos, typing indicators, read receipts and online presence. You can also be matched with another online user for a new conversation.",
        highlights: [
            "Socket.io messaging with optimistic sends, retries that never duplicate a message and catch-up on reconnect",
            "Per-device sessions with rotating refresh tokens, reuse detection and Google sign-in",
            "Redis pub/sub adapter, so live events reach users across server instances",
            "Vitest suites with coverage gates and Playwright journeys, run in GitHub Actions",
        ],
        figures: [
            { value: "40+", label: "endpoints" },
            { value: "370+", label: "tests" },
            { value: "50", label: "people per group" },
        ],
        stack: ["Next.js", "TypeScript", "Express", "Socket.io", "MongoDB", "Redis", "TanStack Query", "Tailwind CSS", "Docker"],
        image: "/chat2vent-ss.png",
        imageSize: { width: 2880, height: 2142 },
        previewUrl: "github.com/tejasg99/chat-app",
        links: [{ label: "Source", href: "https://github.com/tejasg99/chat-app", github: true, primary: true }],
    },
    {
        id: 3,
        title: "OneLink",
        kind: "Link and content sharing",
        summary:
            "Share text, syntax-highlighted code snippets, files and link collections through a single URL. Content is stored relationally in PostgreSQL on Supabase through Prisma.",
        highlights: [
            "One short link for four kinds of content, with a link-in-bio page builder",
            "CSRF protection, OAuth sign-in and row level security on both storage and database",
            "Zod schema validation on inputs, plus rate limiting",
        ],
        figures: [
            { value: "4", label: "content types" },
            { value: "1", label: "shareable URL" },
        ],
        stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Supabase", "NextAuth", "Zod", "Tailwind CSS"],
        image: "/onelink-ss.png",
        imageSize: { width: 1918, height: 905 },
        previewUrl: "onelink-new.vercel.app",
        links: [
            { label: "Live site", href: "https://onelink-new.vercel.app/", primary: true },
            { label: "Source", href: "https://github.com/tejasg99/onelink", github: true },
        ],
    },
    {
        id: 4,
        title: "Telegram Media Downloader",
        kind: "Chrome extension",
        summary:
            "A Manifest V3 extension that adds download buttons to images, videos, animations and documents in Telegram Web, with a side panel queue that shows progress, transfer rate and time remaining.",
        highlights: [
            "Per-item and whole-album download buttons that turn into cancel while a job runs",
            "Service worker queue with duplicate suppression, retry, cancellation and tab-scoped status updates",
            "Sequential 512 KiB range transfers written incrementally to OPFS, with an in-memory fallback",
        ],
        figures: [
            { value: "512 KiB", label: "range chunks" },
            { value: "2", label: "parallel jobs" },
        ],
        stack: ["JavaScript", "Chrome Extensions MV3", "Service Workers", "Side Panel API", "OPFS"],
        image: "/tmd-ss.png",
        imageSize: { width: 2241, height: 1408 },
        previewUrl: "web.telegram.org",
        links: [{ label: "Source", href: "https://github.com/tejasg99/tele-media-downloader", github: true, primary: true }],
    },
];

export const EXPERIENCE = [
    {
        id: 1,
        title: "Frontend Developer Intern",
        company: "NeuraMach AI Studio Pvt. Ltd",
        period: "May 21 2026 - July 30 2026",
        description: "Developed and enhanced production-ready frontend features for the company's official website and an AI-powered product using Next.js, React, and TypeScript. Built responsive, reusable UI components while collaborating with designers to deliver pixel-perfect implementations, and created smooth user interactions and animations with Framer Motion.",
        technologies: ["Next.js", "React", "TypeScript", "Framer Motion", "Tailwind CSS", "Git"],
        highlights: [
            "Developed and enhanced production-ready frontend features for the company's official website and an AI-powered product using Next.js, React, and TypeScript",
            "Built responsive, reusable UI components while collaborating with designers to deliver pixel-perfect implementations",
            "Implemented smooth user interactions and animations using Framer Motion to improve overall user experience",
        ],
    },
    {
        id: 2,
        title: "Web Development Intern",
        company: "Jabsz Gaming Studios LLP",
        period: "August 1 2025 - December 15 2025",
        description: "Developed and maintained mobile applications using React Native and Expo. Collaborated with the team to implement new features and optimize app performance. Gained hands-on experience with TypeScript and Android Studio for testing and debugging.",
        technologies: ["React Native", "Expo", "TypeScript", "Android Studio"],
        highlights: [
            "Built and shipped production-ready mobile features",
            "Improved app performance by optimizing component rendering",
            "Collaborated with team mates to implement pixel-perfect UI",
        ],
    },
];
