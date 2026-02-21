import { LayoutDashboard, BookOpen, Brain, MessageCircle, Smile, Users, Zap } from "lucide-react";
import { useState } from "react";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", section: "dashboard" },
  { icon: BookOpen, label: "Shared Board", section: "shared-board" },
  { icon: Brain, label: "Quiz Arena", section: "quiz-arena" },
  { icon: Smile, label: "Mood Tracker", section: "mood-tracker" },
  { icon: MessageCircle, label: "Chat", section: "chat" },
  { icon: Users, label: "Friends", section: "friends" },
];

const Sidebar = () => {
  const [active, setActive] = useState("dashboard");

  const handleNav = (section: string) => {
    setActive(section);
    if (section === "dashboard") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const el = document.getElementById(section);
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <aside className="w-64 bg-card border-r border-border flex flex-col h-screen sticky top-0">
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
          <Zap className="w-5 h-5 text-primary-foreground" />
        </div>
        <h1 className="text-lg font-display font-bold text-foreground">StudySync</h1>
      </div>

      <nav className="flex-1 px-3 space-y-1">
        {navItems.map((item) => (
          <button
            key={item.label}
            onClick={() => handleNav(item.section)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
              active === item.section
                ? "bg-primary/10 text-primary"
                : "text-muted-foreground hover:text-foreground hover:bg-secondary"
            }`}
          >
            <item.icon className="w-4 h-4" />
            {item.label}
          </button>
        ))}
      </nav>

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
