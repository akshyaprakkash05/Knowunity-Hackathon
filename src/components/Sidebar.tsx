import { LayoutDashboard, BookOpen, Brain, MessageCircle, Smile, Users, Zap, Flame } from "lucide-react";
import { NavLink } from "@/components/NavLink";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/" },
  { icon: BookOpen, label: "Shared Board", path: "/board" },
  { icon: Brain, label: "Quiz Arena", path: "/quiz" },
  { icon: Flame, label: "Streaks", path: "/streaks" },
  { icon: Smile, label: "Mood Tracker", path: "/mood" },
  { icon: MessageCircle, label: "Chat", path: "/chat" },
  { icon: Users, label: "Friends", path: "/friends" },
];

const Sidebar = () => {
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
