"use client";

import { Badge, Bar, Chart, Check, Connector, Count, Phone, Roll, Stage, Text, Window, type Act } from "./kit";
import { useStageTheme } from "./use-stage-theme";
import "./hero-scene.css";

// One habit ticked off, seen on all three layers at once: the mobile app
// (the tap), the API (POST /logs), and the web dashboard (the streak rolls,
// today's bar fills). Device pair: the dashboard is pinned top-left and runs
// off the bottom, the phone straddles its right edge over filler.
// Real strings: Progress, Current streak, the streak, the habits, the request.

type S = { done: boolean; sent: boolean; synced: boolean };

const initial: S = { done: false, sent: false, synced: false };
const POSTER: S = { done: true, sent: true, synced: true };

const WEEK = [3, 2, 3, 3, 1, 3];
const DAYS = ["M", "T", "W", "T", "F", "S", "S"];

const HABITS = [
    { name: "Morning run", meta: "5 km", done: true },
    { name: "Drink 2L water", meta: "8 / 8", done: true },
];

async function script(a: Act<S>) {
    await a.wait(1100);
    await a.move("tap");
    await a.wait(250);
    await a.click();
    await a.set({ done: true });
    await a.wait(450);
    await a.set({ sent: true });
    await a.wait(750);
    await a.set({ synced: true });
    await a.wait(4000);
}

export function HeroScene() {
    const theme = useStageTheme();

    return (
        <div className="hs" data-ready={theme ? "" : undefined}>
            {theme && (
                <Stage
                    width={600}
                    height={460}
                    compact={{ below: 520, width: 358, height: 480 }}
                    initial={initial}
                    poster={POSTER}
                    script={script}
                    play="once"
                    theme={theme}
                    palette="mono"
                    cursor={{ at: { wide: { x: 520, y: 430 }, compact: { x: 300, y: 460 } }, style: "touch" }}
                    className="hs-stage"
                >
                    {(s, rect, layout) => {
                        const chartW = layout === "compact" ? 296 : 210;
                        const chartH = layout === "compact" ? 64 : 92;
                                                const tap = rect("tap");
                        const bar = rect("today");
                        const from =
                            layout === "compact"
                                ? { x: tap.x + tap.width, y: tap.y + tap.height / 2 }
                                : { x: tap.x, y: tap.y + tap.height / 2 };
                        const to = { x: bar.x + bar.width / 2, y: bar.y + bar.height + 4 };

                        return (
                            <>
                                <Window url="habitcoach.app/progress" className="hs-window">
                                    <div className="hs-page">
                                        <div className="hs-head">
                                            <Text className="hs-title">Progress</Text>
                                            <Bar w={64} h={22} r={6} tone={1} />
                                        </div>

                                        <div className="hs-streak">
                                            <Text className="hs-label">Current streak</Text>
                                            <div className="hs-figure">
                                                <Count
                                                    className="hs-total"
                                                    value={s.synced ? 12 : 11}
                                                    format={(n) => `${n} days`}
                                                />
                                                <Badge tone="success" className="hs-badge" data-show={s.synced || undefined}>
                                                    +1 today
                                                </Badge>
                                            </div>
                                        </div>

                                        <div className="hs-chart">
                                            <div className="hs-bars">
                                                <Chart
                                                    kind="bars"
                                                    data={[...WEEK, s.synced ? 3 : 0]}
                                                    max={3}
                                                    width={chartW}
                                                    height={chartH}
                                                />
                                                                                            </div>
                                            <div className="hs-days">
                                                {DAYS.map((d, i) => (
                                                    <span key={i} data-today={i === 6 || undefined} data-target={i === 6 ? "today" : undefined}>
                                                        {d}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="hs-list">
                                            {[62, 48, 70].map((w, i) => (
                                                <div key={i} className="hs-row">
                                                    <Bar w={14} h={14} r={7} tone={2} />
                                                    <Bar w={w} tone={2} />
                                                    <Bar w={28} tone={1} style={{ marginLeft: "auto" }} />
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </Window>

                                <Phone width={layout === "compact" ? 214 : 250} frame="pro" dark={theme === "dark"} className="hs-phone">
                                    <div className="hs-app">
                                        <div className="hs-app-date">Tuesday</div>
                                        <div className="hs-app-title">Today</div>
                                        <div className="hs-app-progress">
                                            <Roll>{s.done ? "3 of 3 done" : "2 of 3 done"}</Roll>
                                        </div>
                                        <div className="hs-app-meter">
                                            <span style={{ transform: `scaleX(${s.done ? 1 : 2 / 3})` }} />
                                        </div>

                                        <div className="hs-app-list">
                                            {HABITS.map((h) => (
                                                <div key={h.name} className="hs-habit">
                                                    <Check on size={30} />
                                                    <span className="hs-habit-name">{h.name}</span>
                                                    <span className="hs-habit-meta">{h.meta}</span>
                                                </div>
                                            ))}
                                            <div className="hs-habit" data-target="tap" data-cursor="pointer">
                                                <Check on={s.done} size={30} />
                                                <span className="hs-habit-name">Read 20 pages</span>
                                                <span className="hs-habit-meta">20 min</span>
                                            </div>
                                            <div className="hs-habit hs-habit--filler">
                                                <Bar w={30} h={30} r={15} tone={1} />
                                                <Bar w={150} h={12} tone={1} />
                                            </div>
                                        </div>
                                    </div>
                                </Phone>

                                <Connector
                                    from={from}
                                    to={to}
                                    route="h"
                                    show={s.sent}
                                    arrow
                                    label={layout === "compact" ? "POST /logs" : "POST /logs · 201"}
                                    labelAt={layout === "compact" ? 0.66 : 0.68}
                                    className="hs-link"
                                />
                            </>
                        );
                    }}
                </Stage>
            )}
        </div>
    );
}
