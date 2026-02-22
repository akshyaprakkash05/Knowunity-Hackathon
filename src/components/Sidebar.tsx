import { LayoutDashboard, BookOpen, Brain, MessageCircle, Smile, Users, Flame, Calendar } from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useState, useEffect } from "react";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/" },
  { icon: BookOpen, label: "Shared Board", path: "/board" },
  { icon: Brain, label: "Quiz Arena", path: "/quiz/lobby" },
  { icon: Calendar, label: "Planner", path: "/planner" },
  { icon: Flame, label: "Streaks", path: "/streaks" },
  { icon: Smile, label: "Mood Tracker", path: "/mood" },
  { icon: MessageCircle, label: "Chat", path: "/chat" },
  { icon: Users, label: "Friends", path: "/friends" },
];

const Sidebar = () => {
  const [streak, setStreak] = useState(0);

  useEffect(() => {
    const saved = localStorage.getItem("studysync-streak");
    if (saved) setStreak(parseInt(saved) || 0);

    // Listen for streak changes from other tabs/components
    const handleStorage = () => {
      const val = localStorage.getItem("studysync-streak");
      setStreak(parseInt(val || "0") || 0);
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  return (
    <aside className="w-64 bg-card border-r border-border flex flex-col h-screen sticky top-0">
      <div className="p-6 flex items-center gap-3">
        <img src="/favicon.svg" alt="Knowunity" className="w-8 h-8" />
        <h1 className="text-lg font-display font-bold text-foreground">Knowunity</h1>
      </div>

      <nav className="flex-1 px-3 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.label}
            to={item.path}
            end={item.path === "/"}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors text-muted-foreground hover:text-foreground hover:bg-secondary"
            activeClassName="bg-primary/10 text-primary"
          >
            <item.icon className="w-4 h-4" />
            {item.label}
          </NavLink>
        ))}
      </nav>

      {/* Friendship Streak Widget */}
      <div
        style={{
          background: "#e8e0f5",
          borderRadius: 16,
          margin: "0 12px 8px",
          padding: "16px 16px 14px",
          boxShadow: "0 2px 8px rgba(99, 102, 241, 0.15)",
        }}
      >
        <p style={{ fontSize: 14, fontWeight: 700, color: "#2d2250", textAlign: "center", margin: "0 0 4px" }}>
          Friendship Streak
        </p>
        <p style={{ fontSize: 14, fontWeight: 700, color: "#6366f1", textAlign: "center", margin: "0 0 12px" }}>
          {streak} Day Streak
        </p>

        {/* Dot tracker row — 7 dots for days of the week */}
        <div style={{ display: "flex", justifyContent: "center", gap: 6, marginBottom: 14 }}>
          {Array.from({ length: 7 }).map((_, i) => (
            <div
              key={i}
              style={{
                width: 22,
                height: 22,
                borderRadius: "50%",
                background: i < streak ? "#6366f1" : "#c4b5e3",
                transition: "background 0.3s",
              }}
            />
          ))}
        </div>

        <button
          onClick={() => (window.location.href = "/quiz/lobby")}
          style={{
            display: "block",
            width: "100%",
            padding: "10px 0",
            background: "#6366f1",
            color: "#fff",
            border: "none",
            borderRadius: 24,
            fontSize: 13,
            fontWeight: 700,
            cursor: "pointer",
            transition: "background 0.2s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = "#5558e6")}
          onMouseLeave={(e) => (e.currentTarget.style.background = "#6366f1")}
        >
          Finish Today's Quiz
        </button>
      </div>

      <div className="p-4 m-3 rounded-lg bg-secondary border border-border">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold text-primary">
            A
          </div>
          <div>
            <p className="text-sm font-medium text-foreground">Akshya</p>
            <p className="text-xs text-muted-foreground">Online</p>
          </div>
          <span className="ml-auto w-2 h-2 rounded-full bg-success" />
        </div>
      </div>
    </aside>
  );
};


export default Sidebar;

