"use client";

import { Caret, Check, Connector, Prompt, Roll, Segmented, Stage, Window, type Act } from "./kit";
import { useStageTheme } from "./use-stage-theme";
import "./skill-scenes.css";

// Pictures for the skills bento. One Stage per tile, each pinned to the
// tile's left gutter (24px) and bleeding off its right or bottom edge. Each
// does one small thing, once, as it scrolls into view.

function Holder({ ratio, children }: { ratio: string; children: (theme: "light" | "dark") => React.ReactNode }) {
    const theme = useStageTheme();
    return (
        <div className="sk" style={theme ? undefined : { aspectRatio: ratio }}>
            {theme && children(theme)}
        </div>
    );
}

/* Backend: the test suite and a migration in the terminal (hero tile) */

type TermS = { lines: number };

async function termScript(a: Act<TermS>) {
    await a.wait(500);
    for (let i = 1; i <= 8; i++) {
        await a.set({ lines: i });
        await a.wait(i === 2 || i === 6 ? 700 : 260);
    }
}

export function BackendScene() {
    return (
        <Holder ratio="708 / 380">
            {(theme) => (
                <Stage
                    width={708}
                    height={380}
                    compact={{ below: 560, width: 358, height: 300 }}
                    initial={{ lines: 0 }}
                    poster={{ lines: 8 }}
                    script={termScript}
                    play="once"
                    theme={theme}
                    palette="mono"
                    className="sk-stage sk-term"
                >
                    {(s) => (
                        <Window chrome="terminal" title="ai-habit-coach — zsh" className="sk-term-win">
                            <Prompt path="~/ai-habit-coach">pytest -q --cov=app</Prompt>
                            <div data-show={s.lines >= 1 || undefined}>........................................ [100%]</div>
                            <div className="ok" data-show={s.lines >= 2 || undefined}>
                                223 passed in 4.12s · coverage 97%
                            </div>
                            <Prompt path="~/ai-habit-coach" data-show={s.lines >= 3 || undefined}>
                                alembic upgrade head
                            </Prompt>
                            <div className="dim" data-show={s.lines >= 4 || undefined}>
                                Running upgrade 6f2a → 7c41, unique daily habit log
                            </div>
                            <Prompt path="~/ai-habit-coach" data-show={s.lines >= 5 || undefined}>
                                uvicorn app.main:app
                            </Prompt>
                            <div className="dim" data-show={s.lines >= 6 || undefined}>
                                INFO  Application startup complete
                            </div>
                            <div data-show={s.lines >= 7 || undefined}>
                                INFO  POST /auth/login <span className="ok">200 OK</span>
                            </div>
                            <div data-show={s.lines >= 8 || undefined}>
                                INFO  POST /logs <span className="ok">201 Created</span> <Caret />
                            </div>
                        </Window>
                    )}
                </Stage>
            )}
        </Holder>
    );
}

/* Databases: two tables and the relation between them */

type DbS = { linked: boolean };

export function DatabaseScene() {
    return (
        <Holder ratio="360 / 168">
            {(theme) => (
                <Stage
                    width={360}
                    height={168}
                    initial={{ linked: false }}
                    poster={{ linked: true }}
                    script={async (a: Act<DbS>) => {
                        await a.wait(500);
                        await a.set({ linked: true });
                    }}
                    play="once"
                    theme={theme}
                    palette="mono"
                    className="sk-stage sk-db"
                >
                    {(s, rect) => {
                        const u = rect("users");
                        const l = rect("logs");
                        return (
                            <>
                                <Table name="users" target="users" cols={[["id", "uuid"], ["email", "citext"], ["tz", "text"]]} className="sk-db-a" />
                                <Table name="habit_logs" target="logs" cols={[["user_id", "uuid"], ["day", "date"], ["done", "bool"]]} className="sk-db-b" />
                                <Connector
                                    from={{ x: u.x + u.width, y: u.y + 44 }}
                                    to={{ x: l.x, y: l.y + 44 }}
                                    route="curve"
                                    show={s.linked}
                                    dots="both"
                                    label="1 : N"
                                    className="sk-db-link"
                                />
                            </>
                        );
                    }}
                </Stage>
            )}
        </Holder>
    );
}

function Table({ name, cols, target, className }: { name: string; cols: [string, string][]; target: string; className: string }) {
    return (
        <div className={`sk-table ${className}`} data-target={target}>
            <div className="sk-table-name">{name}</div>
            {cols.map(([c, t]) => (
                <div key={c} className="sk-table-row">
                    <span>{c}</span>
                    <span className="sk-table-type">{t}</span>
                </div>
            ))}
        </div>
    );
}

/* DevOps: a CI run going green */

type CiS = { done: boolean };

export function CiScene() {
    return (
        <Holder ratio="360 / 168">
            {(theme) => (
                <Stage
                    width={360}
                    height={168}
                    initial={{ done: false }}
                    poster={{ done: true }}
                    script={async (a: Act<CiS>) => {
                        await a.wait(1400);
                        await a.set({ done: true });
                    }}
                    play="once"
                    theme={theme}
                    palette="mono"
                    className="sk-stage sk-ci"
                >
                    {(s) => (
                        <div className="sk-ci-card">
                            <div className="sk-ci-head">
                                <Check on={s.done} pending size={18} />
                                <div className="sk-ci-title">
                                    <span>CI · main</span>
                                    <span className="sk-ci-status">
                                        <Roll>{s.done ? "Passed in 1m 12s" : "Running"}</Roll>
                                    </span>
                                </div>
                            </div>
                            {["Lint", "Test", "Build image"].map((step, i) => (
                                <div key={step} className="sk-ci-step">
                                    <Check on={s.done || i < 2} pending={!s.done && i === 2} size={14} />
                                    {step}
                                </div>
                            ))}
                        </div>
                    )}
                </Stage>
            )}
        </Holder>
    );
}

/* Frontend and mobile: one component, drawn natively on each platform */

type PlatS = { at: number };

const PLATFORMS = [
    { name: "Web", key: "web", built: "Next.js and React" },
    { name: "iOS", key: "ios", built: "React Native and Expo" },
    { name: "Android", key: "android", built: "React Native and Expo" },
];

export function PlatformScene() {
    return (
        <Holder ratio="340 / 212">
            {(theme) => (
                <Stage
                    width={340}
                    height={212}
                    initial={{ at: 0 }}
                    poster={{ at: 1 }}
                    script={async (a: Act<PlatS>) => {
                        await a.wait(1000);
                        await a.set({ at: 1 });
                        await a.wait(1400);
                        await a.set({ at: 2 });
                        await a.wait(1400);
                        await a.set({ at: 1 });
                    }}
                    play="once"
                    theme={theme}
                    palette="mono"
                    className="sk-stage sk-plat"
                >
                    {(s) => {
                        const p = PLATFORMS[s.at];
                        return (
                            <>
                                <Segmented items={PLATFORMS.map((x) => x.name)} value={s.at} className="sk-plat-seg" />
                                <div className="sk-plat-card" data-platform={p.key}>
                                    <Check on size={20} />
                                    <div className="sk-plat-text">
                                        <span className="sk-plat-name">Morning run</span>
                                        <span className="sk-plat-sub">5 km · 12 day streak</span>
                                    </div>
                                </div>
                                <div className="sk-plat-built">
                                    Built with <Roll>{p.built}</Roll>
                                </div>
                            </>
                        );
                    }}
                </Stage>
            )}
        </Holder>
    );
}
