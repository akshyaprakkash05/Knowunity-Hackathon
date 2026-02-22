import { useState, useEffect, useCallback, useMemo, useRef } from "react";
import Sidebar from "@/components/Sidebar";

/* ── helpers ─────────────────────────────────────────────── */
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const HOUR_HEIGHT = 60;
const START_HOUR = 6;
const END_HOUR = 24;

interface CalEvent {
    id: string; title: string; date: string;
    startHour: number; duration: number; priority: "red" | "amber" | "green";
}
interface Reminder {
    id: string; title: string; datetime: string; priority: "red" | "amber" | "green";
}

function getWeekStart(d: Date) {
    const date = new Date(d);
    const day = date.getDay();
    const diff = date.getDate() - day + (day === 0 ? -6 : 1);
    date.setDate(diff); date.setHours(0, 0, 0, 0);
    return date;
}
function addDays(d: Date, n: number) { const r = new Date(d); r.setDate(r.getDate() + n); return r; }
function sameDay(a: Date, b: Date) { return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate(); }
function fmt(d: Date) { return d.toISOString().split("T")[0]; }
function formatHour(h: number) {
    const whole = Math.floor(h), mins = (h - whole) * 60;
    const period = whole < 12 ? "AM" : "PM";
    const dh = whole === 0 ? 12 : whole > 12 ? whole - 12 : whole;
    return `${dh}:${mins === 0 ? "00" : mins}${period}`;
}

const PRIORITY_COLORS = {
    red: { bg: "rgba(255,77,109,.18)", border: "#ff4d6d", text: "#ffb3c1" },
    amber: { bg: "rgba(255,184,48,.15)", border: "#ffb830", text: "#ffe4a0" },
    green: { bg: "rgba(46,204,138,.15)", border: "#2ecc8a", text: "#a0ffd6" },
};

/* ── component ───────────────────────────────────────────── */
const PlannerPage = () => {
    const [events, setEvents] = useState<CalEvent[]>(() => JSON.parse(localStorage.getItem("sp_events") || "[]"));
    const [reminders, setReminders] = useState<Reminder[]>(() => JSON.parse(localStorage.getItem("sp_reminders") || "[]"));
    const [weekStart, setWeekStart] = useState(() => getWeekStart(new Date()));
    const [miniMonth, setMiniMonth] = useState(new Date());
    const [modal, setModal] = useState<"event" | "reminder" | null>(null);
    const [editId, setEditId] = useState<string | null>(null);

    // Form state
    const [formTitle, setFormTitle] = useState("");
    const [formDate, setFormDate] = useState("");
    const [formStart, setFormStart] = useState(9);
    const [formDuration, setFormDuration] = useState(1);
    const [formPriority, setFormPriority] = useState<"red" | "amber" | "green">("red");
    const [formRemDT, setFormRemDT] = useState("");

    const bodyRef = useRef<HTMLDivElement>(null);
    const today = useMemo(() => new Date(), []);

    // Persist
    useEffect(() => { localStorage.setItem("sp_events", JSON.stringify(events)); }, [events]);
    useEffect(() => { localStorage.setItem("sp_reminders", JSON.stringify(reminders)); }, [reminders]);

    // Scroll to current hour on mount
    useEffect(() => {
        if (bodyRef.current) {
            const h = new Date().getHours() + new Date().getMinutes() / 60;
            bodyRef.current.scrollTop = Math.max(0, (h - START_HOUR - 2)) * HOUR_HEIGHT;
        }
    }, []);

    /* ── week nav ─── */
    const changeWeek = (dir: number) => { setWeekStart(addDays(weekStart, dir * 7)); setMiniMonth(addDays(weekStart, dir * 7)); };
    const goToday = () => { setWeekStart(getWeekStart(new Date())); setMiniMonth(new Date()); };
    const weekEnd = addDays(weekStart, 6);
    const weekLabel = `${MONTHS[weekStart.getMonth()]} ${weekStart.getDate()} – ${weekStart.getMonth() !== weekEnd.getMonth() ? MONTHS[weekEnd.getMonth()] + " " : ""}${weekEnd.getDate()}, ${weekEnd.getFullYear()}`;

    /* ── mini cal ─── */
    const miniYear = miniMonth.getFullYear(), miniMo = miniMonth.getMonth();
    const miniDaysInMonth = new Date(miniYear, miniMo + 1, 0).getDate();
    const miniOffset = (() => { let o = new Date(miniYear, miniMo, 1).getDay() - 1; return o < 0 ? 6 : o; })();

    /* ── event modal ─── */
    const openNewEvent = useCallback((dateStr: string, startHour: number) => {
        setEditId(null); setFormTitle(""); setFormDate(dateStr); setFormStart(startHour); setFormDuration(1); setFormPriority("red"); setModal("event");
    }, []);
    const openEditEvent = useCallback((ev: CalEvent) => {
        setEditId(ev.id); setFormTitle(ev.title); setFormDate(ev.date); setFormStart(ev.startHour); setFormDuration(ev.duration); setFormPriority(ev.priority); setModal("event");
    }, []);
    const saveEvent = () => {
        if (!formTitle.trim()) return;
        if (editId) {
            setEvents(prev => prev.map(e => e.id === editId ? { ...e, title: formTitle, date: formDate, startHour: formStart, duration: formDuration, priority: formPriority } : e));
        } else {
            setEvents(prev => [...prev, { id: Date.now().toString(), title: formTitle, date: formDate, startHour: formStart, duration: formDuration, priority: formPriority }]);
        }
        setModal(null);
    };
    const deleteEvent = (id: string) => { setEvents(prev => prev.filter(e => e.id !== id)); };

    /* ── reminder modal ─── */
    const openNewReminder = () => {
        const now = new Date(); now.setMinutes(0, 0, 0);
        setFormTitle(""); setFormRemDT(now.toISOString().slice(0, 16)); setFormPriority("red"); setModal("reminder");
    };
    const saveReminder = () => {
        if (!formTitle.trim()) return;
        setReminders(prev => [...prev, { id: Date.now().toString(), title: formTitle, datetime: formRemDT, priority: formPriority }]);
        setModal(null);
    };
    const deleteReminder = (id: string) => { setReminders(prev => prev.filter(r => r.id !== id)); };

    /* ── grid click ─── */
    const handleGridClick = (e: React.MouseEvent, dateStr: string) => {
        const target = e.target as HTMLElement;
        if (target.closest("[data-event]")) return;
        const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
        const relY = e.clientY - rect.top + (bodyRef.current?.scrollTop || 0);
        const hour = START_HOUR + relY / HOUR_HEIGHT;
        const snapped = Math.round(hour * 2) / 2;
        openNewEvent(dateStr, Math.max(0, Math.min(23.5, snapped)));
    };

    /* ── time select options ─── */
    const timeOptions = useMemo(() => {
        const opts = [];
        for (let h = 0; h < 24; h++) for (let m = 0; m < 60; m += 30) opts.push(h + m / 60);
        return opts;
    }, []);

    /* ── current time line ─── */
    const now = new Date();
    const nowHour = now.getHours() + now.getMinutes() / 60;
    const nowTop = (nowHour - START_HOUR) * HOUR_HEIGHT;

    return (
        <div className="flex min-h-screen bg-background">
            <Sidebar />
            <div style={{ display: "flex", flexDirection: "column", flex: 1, height: "100vh", color: "#eeeef5", fontFamily: "'Inter', sans-serif", overflow: "hidden" }}>
                {/* HEADER */}
                <header style={{ display: "flex", alignItems: "center", gap: 16, padding: "0 24px", height: 56, background: "#16171f", borderBottom: "1px solid #2e3045", flexShrink: 0 }}>
                    <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 18, fontWeight: 700 }}>
                        Study<span style={{ color: "#6366f1" }}>Planner</span>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginLeft: "auto" }}>
                        <button onClick={() => changeWeek(-1)} style={headerBtn}>‹</button>
                        <span style={{ fontWeight: 700, fontSize: 14, minWidth: 180, textAlign: "center" }}>{weekLabel}</span>
                        <button onClick={() => changeWeek(1)} style={headerBtn}>›</button>
                        <button onClick={goToday} style={{ ...headerBtn, background: "#6366f1", borderColor: "#6366f1", color: "#fff", fontWeight: 700 }}>Today</button>
                    </div>
                </header>

                <div style={{ display: "grid", gridTemplateColumns: "260px 1fr", flex: 1, overflow: "hidden" }}>
                    {/* SIDEBAR */}
                    <aside style={{ background: "#16171f", borderRight: "1px solid #2e3045", padding: 16, overflowY: "auto", display: "flex", flexDirection: "column", gap: 16 }}>
                        {/* Mini Calendar */}
                        <div>
                            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
                                <button onClick={() => setMiniMonth(new Date(miniYear, miniMo - 1, 1))} style={miniBtn}>‹</button>
                                <span style={{ fontFamily: "'Space Grotesk'", fontSize: 13, fontWeight: 600 }}>{MONTHS[miniMo].slice(0, 3)} {miniYear}</span>
                                <button onClick={() => setMiniMonth(new Date(miniYear, miniMo + 1, 1))} style={miniBtn}>›</button>
                            </div>
                            <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 2 }}>
                                {["M", "T", "W", "T", "F", "S", "S"].map((l, i) => <div key={i} style={{ fontSize: 10, color: "#6b6d8a", textAlign: "center", padding: "2px 0", fontWeight: 700, letterSpacing: ".05em" }}>{l}</div>)}
                                {Array.from({ length: miniOffset }).map((_, i) => {
                                    const d = new Date(miniYear, miniMo, -miniOffset + i + 1);
                                    return <div key={`p${i}`} style={miniDayStyle} className="other">{d.getDate()}</div>;
                                })}
                                {Array.from({ length: miniDaysInMonth }, (_, i) => i + 1).map(d => {
                                    const date = new Date(miniYear, miniMo, d);
                                    const isToday = sameDay(date, today);
                                    const inWeek = date >= weekStart && date <= weekEnd;
                                    const hasEvent = events.some(e => e.date === fmt(date));
                                    return (
                                        <div key={d} onClick={() => { setWeekStart(getWeekStart(date)); }}
                                            style={{
                                                ...miniDayStyle,
                                                background: isToday ? "#6366f1" : inWeek ? "#252733" : "transparent",
                                                color: isToday ? "#fff" : inWeek ? "#eeeef5" : "#6b6d8a",
                                                fontWeight: isToday ? 700 : 400,
                                                cursor: "pointer",
                                                position: "relative",
                                            }}
                                        >
                                            {d}
                                            {hasEvent && <div style={{ width: 4, height: 4, borderRadius: "50%", background: "#6366f1", margin: "1px auto 0", position: "absolute", bottom: 1, left: "50%", transform: "translateX(-50%)" }} />}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Reminders */}
                        <div>
                            <div style={sectionTitle}>Reminders</div>
                            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                                {reminders.length === 0 && <div style={{ color: "#6b6d8a", fontSize: 12, textAlign: "center", padding: "8px 0" }}>No reminders yet</div>}
                                {[...reminders].sort((a, b) => new Date(a.datetime).getTime() - new Date(b.datetime).getTime()).map(r => {
                                    const dt = new Date(r.datetime);
                                    const label = dt.toLocaleDateString("en-GB", { day: "numeric", month: "short" }) + " " + dt.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
                                    const c = PRIORITY_COLORS[r.priority];
                                    return (
                                        <div key={r.id} style={{ background: "#1e2029", borderRadius: 10, padding: "10px 12px", borderLeft: `3px solid ${c.border}`, position: "relative", cursor: "pointer" }}>
                                            <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 2 }}>{r.title}</div>
                                            <div style={{ fontSize: 11, color: "#6b6d8a" }}>⏰ {label}</div>
                                            <button onClick={() => deleteReminder(r.id)} style={{ position: "absolute", top: 8, right: 8, background: "none", border: "none", color: "#6b6d8a", cursor: "pointer", fontSize: 14 }}>✕</button>
                                        </div>
                                    );
                                })}
                            </div>
                            <button onClick={openNewReminder} style={addBtn}>+ Add Reminder</button>
                        </div>

                        {/* Priority Legend */}
                        <div>
                            <div style={sectionTitle}>Priority</div>
                            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                                {[["red", "🔴 High — urgent"], ["amber", "🟡 Medium — important"], ["green", "🟢 Low — can wait"]].map(([k, l]) => (
                                    <div key={k} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: "#6b6d8a" }}>
                                        <div style={{ width: 10, height: 10, borderRadius: "50%", background: PRIORITY_COLORS[k as keyof typeof PRIORITY_COLORS].border }} />
                                        {l}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </aside>

                    {/* MAIN CALENDAR */}
                    <main style={{ overflow: "hidden", display: "flex", flexDirection: "column" }}>
                        {/* Day headers */}
                        <div style={{ display: "grid", gridTemplateColumns: "56px repeat(7, 1fr)", borderBottom: "1px solid #2e3045", background: "#16171f" }}>
                            <div />
                            {Array.from({ length: 7 }).map((_, i) => {
                                const d = addDays(weekStart, i);
                                const isToday = sameDay(d, today);
                                return (
                                    <div key={i} style={{ padding: "10px 8px", textAlign: "center", borderRight: i < 6 ? "1px solid #2e3045" : "none" }}>
                                        <div style={{ fontSize: 11, color: "#6b6d8a", fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase" as const }}>{DAYS[i]}</div>
                                        <div style={{
                                            fontSize: 20, fontFamily: "'Space Grotesk'", fontWeight: 700, marginTop: 4,
                                            width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center",
                                            borderRadius: "50%", margin: "4px auto 0",
                                            background: isToday ? "#6366f1" : "transparent", color: isToday ? "#fff" : "#eeeef5",
                                        }}>{d.getDate()}</div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Calendar body */}
                        <div ref={bodyRef} style={{ flex: 1, overflowY: "auto", display: "grid", gridTemplateColumns: "56px 1fr", position: "relative" }}>
                            {/* Time gutter */}
                            <div style={{ position: "relative", height: (END_HOUR - START_HOUR) * HOUR_HEIGHT }}>
                                {Array.from({ length: END_HOUR - START_HOUR }).map((_, i) => {
                                    const h = START_HOUR + i;
                                    const label = h === 0 ? "12 AM" : h < 12 ? `${h} AM` : h === 12 ? "12 PM" : `${h - 12} PM`;
                                    return <div key={h} style={{ position: "absolute", right: 8, top: i * HOUR_HEIGHT, fontSize: 10, color: "#6b6d8a", transform: "translateY(-50%)", fontWeight: 600 }}>{label}</div>;
                                })}
                            </div>

                            {/* Grid */}
                            <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", position: "relative", borderLeft: "1px solid #2e3045", height: (END_HOUR - START_HOUR) * HOUR_HEIGHT }}>
                                {/* Hour lines */}
                                {Array.from({ length: END_HOUR - START_HOUR + 1 }).map((_, i) => (
                                    <div key={`h${i}`} style={{ position: "absolute", left: 0, right: 0, top: i * HOUR_HEIGHT, borderTop: "1px solid #2e3045", pointerEvents: "none" as const }} />
                                ))}

                                {/* Day columns with events */}
                                {Array.from({ length: 7 }).map((_, i) => {
                                    const d = addDays(weekStart, i);
                                    const dateStr = fmt(d);
                                    const dayEvents = events.filter(e => e.date === dateStr);
                                    const isToday = sameDay(d, today);
                                    return (
                                        <div key={i} onClick={(e) => handleGridClick(e, dateStr)}
                                            style={{ borderRight: i < 6 ? "1px solid #2e3045" : "none", position: "relative", cursor: "pointer" }}
                                        >
                                            {/* Now line */}
                                            {isToday && nowHour >= START_HOUR && (
                                                <div style={{ position: "absolute", left: 0, right: 0, top: nowTop, height: 2, background: "#ff4d6d", zIndex: 10, pointerEvents: "none" as const }}>
                                                    <div style={{ position: "absolute", left: -4, top: "50%", transform: "translateY(-50%)", width: 8, height: 8, borderRadius: "50%", background: "#ff4d6d" }} />
                                                </div>
                                            )}
                                            {/* Events */}
                                            {dayEvents.map(ev => {
                                                const top = (ev.startHour - START_HOUR) * HOUR_HEIGHT;
                                                const height = Math.max(ev.duration * HOUR_HEIGHT - 4, 22);
                                                const c = PRIORITY_COLORS[ev.priority];
                                                return (
                                                    <div key={ev.id} data-event="true"
                                                        onClick={(e) => { e.stopPropagation(); openEditEvent(ev); }}
                                                        style={{
                                                            position: "absolute", left: 3, right: 3, top, height,
                                                            borderRadius: 8, padding: "4px 8px", fontSize: 12, fontWeight: 700,
                                                            background: c.bg, borderLeft: `3px solid ${c.border}`, color: c.text,
                                                            cursor: "pointer", overflow: "hidden", zIndex: 2,
                                                        }}
                                                    >
                                                        <div style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{ev.title}</div>
                                                        <div style={{ fontSize: 10, opacity: 0.7, fontWeight: 500 }}>{formatHour(ev.startHour)} – {formatHour(ev.startHour + ev.duration)}</div>
                                                        <button data-event="true" onClick={(e) => { e.stopPropagation(); deleteEvent(ev.id); }}
                                                            style={{ position: "absolute", top: 3, right: 4, background: "none", border: "none", color: c.text, cursor: "pointer", fontSize: 12, opacity: 0.5 }}>✕</button>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </main>
                </div>

                {/* ── MODAL ─── */}
                {modal && (
                    <div onClick={() => setModal(null)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.6)", backdropFilter: "blur(4px)", zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <div onClick={e => e.stopPropagation()} style={{ background: "#16171f", border: "1px solid #2e3045", borderRadius: 20, padding: 28, width: "100%", maxWidth: 400 }}>
                            <h3 style={{ fontFamily: "'Space Grotesk'", fontSize: 18, fontWeight: 700, marginBottom: 20 }}>
                                {modal === "event" ? (editId ? "Edit Study Block" : "Add Study Block") : "Add Reminder"}
                            </h3>

                            <div style={formGroup}>
                                <label style={formLabel}>{modal === "event" ? "What are you studying?" : "Reminder text"}</label>
                                <input value={formTitle} onChange={e => setFormTitle(e.target.value)} placeholder={modal === "event" ? "e.g. Maths revision, Essay draft..." : "e.g. Submit assignment by midnight"} style={formInput} />
                            </div>

                            {modal === "event" ? (
                                <>
                                    <div style={formGroup}>
                                        <label style={formLabel}>Date</label>
                                        <input type="date" value={formDate} onChange={e => setFormDate(e.target.value)} style={formInput} />
                                    </div>
                                    <div style={formGroup}>
                                        <label style={formLabel}>Start Time</label>
                                        <select value={formStart} onChange={e => setFormStart(parseFloat(e.target.value))} style={formInput}>
                                            {timeOptions.map(v => <option key={v} value={v}>{formatHour(v)}</option>)}
                                        </select>
                                    </div>
                                    <div style={formGroup}>
                                        <label style={formLabel}>Duration</label>
                                        <select value={formDuration} onChange={e => setFormDuration(parseFloat(e.target.value))} style={formInput}>
                                            {[0.5, 1, 1.5, 2, 3, 4].map(v => <option key={v} value={v}>{v === 0.5 ? "30 minutes" : `${v} hour${v > 1 ? "s" : ""}`}</option>)}
                                        </select>
                                    </div>
                                </>
                            ) : (
                                <div style={formGroup}>
                                    <label style={formLabel}>Date & Time</label>
                                    <input type="datetime-local" value={formRemDT} onChange={e => setFormRemDT(e.target.value)} style={formInput} />
                                </div>
                            )}

                            <div style={formGroup}>
                                <label style={formLabel}>Priority</label>
                                <div style={{ display: "flex", gap: 8 }}>
                                    {(["red", "amber", "green"] as const).map(p => (
                                        <button key={p} onClick={() => setFormPriority(p)}
                                            style={{
                                                flex: 1, padding: 8, borderRadius: 10, fontSize: 13, fontWeight: 700, cursor: "pointer",
                                                fontFamily: "'Inter'",
                                                background: PRIORITY_COLORS[p].bg, color: PRIORITY_COLORS[p].border,
                                                border: formPriority === p ? `2px solid ${PRIORITY_COLORS[p].border}` : "2px solid transparent",
                                            }}
                                        >
                                            {p === "red" ? "🔴 High" : p === "amber" ? "🟡 Medium" : "🟢 Low"}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div style={{ display: "flex", gap: 8, marginTop: 20 }}>
                                <button onClick={() => setModal(null)} style={{ flex: 1, background: "#1e2029", border: "1px solid #2e3045", color: "#6b6d8a", borderRadius: 10, padding: 11, cursor: "pointer", fontSize: 14 }}>Cancel</button>
                                <button onClick={modal === "event" ? saveEvent : saveReminder} style={{ flex: 2, background: "#6366f1", border: "none", color: "#fff", borderRadius: 10, padding: 11, cursor: "pointer", fontFamily: "'Space Grotesk'", fontSize: 14, fontWeight: 600 }}>
                                    {modal === "event" ? "Save Block" : "Save Reminder"}
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

/* ── shared styles ─── */
const headerBtn: React.CSSProperties = { background: "#1e2029", border: "1px solid #2e3045", color: "#eeeef5", borderRadius: 8, padding: "5px 10px", cursor: "pointer", fontSize: 13 };
const miniBtn: React.CSSProperties = { background: "none", border: "none", color: "#6b6d8a", cursor: "pointer", fontSize: 14, padding: "2px 6px" };
const miniDayStyle: React.CSSProperties = { fontSize: 11, textAlign: "center", padding: "4px 2px", borderRadius: 6, color: "#6b6d8a", position: "relative" };
const sectionTitle: React.CSSProperties = { fontFamily: "'Space Grotesk'", fontSize: 12, fontWeight: 600, color: "#6b6d8a", letterSpacing: ".08em", textTransform: "uppercase", marginBottom: 8 };
const addBtn: React.CSSProperties = { width: "100%", background: "#1e2029", border: "1px dashed #2e3045", color: "#6b6d8a", borderRadius: 10, padding: 9, fontSize: 13, cursor: "pointer", marginTop: 8 };
const formGroup: React.CSSProperties = { display: "flex", flexDirection: "column", gap: 6, marginBottom: 14 };
const formLabel: React.CSSProperties = { fontSize: 12, color: "#6b6d8a", fontWeight: 700, letterSpacing: ".06em", textTransform: "uppercase" };
const formInput: React.CSSProperties = { background: "#1e2029", border: "1px solid #2e3045", borderRadius: 10, padding: "10px 14px", color: "#eeeef5", fontSize: 14, outline: "none" };

export default PlannerPage;
