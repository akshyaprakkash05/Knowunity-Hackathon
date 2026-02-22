import Sidebar from "@/components/Sidebar";
import SharedBoard from "@/components/SharedBoard";
import QuizArena from "@/components/QuizArena";
import MoodTracker from "@/components/MoodTracker";
import ChatBox from "@/components/ChatBox";
import { Bell, Search, Flame } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Index = () => {
  const navigate = useNavigate();
  const streakCount = parseInt(localStorage.getItem("studysync-streak") || "0");

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <main className="flex-1 p-6 overflow-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-display font-bold text-foreground">Good afternoon, Akshya 👋</h1>
            <p className="text-sm text-muted-foreground mt-1">You and Riya have a study session going</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/streaks")}
              className="flex items-center gap-2 px-3 py-2 rounded-lg bg-warning/10 border border-warning/20 hover:bg-warning/20 transition-colors cursor-pointer"
            >
              <Flame className="w-4 h-4 text-warning" />
              <span className="text-sm font-bold text-warning">{streakCount}</span>
            </button>
            <button className="w-9 h-9 rounded-lg bg-secondary border border-border flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors">
              <Search className="w-4 h-4" />
            </button>
            <button className="w-9 h-9 rounded-lg bg-secondary border border-border flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors relative">
              <Bell className="w-4 h-4" />
              <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-primary border-2 border-background" />
            </button>
          </div>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div onClick={() => navigate("/board")} className="cursor-pointer hover:scale-[1.01] transition-transform">
            <SharedBoard />
          </div>
          <div onClick={() => navigate("/quiz")} className="cursor-pointer hover:scale-[1.01] transition-transform">
            <QuizArena />
          </div>
          <div onClick={() => navigate("/mood")} className="cursor-pointer hover:scale-[1.01] transition-transform">
            <MoodTracker />
          </div>
          <div onClick={() => navigate("/chat")} className="cursor-pointer hover:scale-[1.01] transition-transform">
            <ChatBox />
          </div>
        </div>

        {/* Footer tagline */}
        <div className="mt-8 text-center">
          <p className="text-xs text-muted-foreground">
            Knowunity · No student studies alone ✨
          </p>
        </div>
      </main>
    </div>
  );
};

export default Index;
