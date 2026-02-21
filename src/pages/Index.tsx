import Sidebar from "@/components/Sidebar";
import SharedBoard from "@/components/SharedBoard";
import QuizArena from "@/components/QuizArena";
import MoodTracker from "@/components/MoodTracker";
import ChatBox from "@/components/ChatBox";
import { Bell, Search } from "lucide-react";

const Index = () => {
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
          <div id="shared-board"><SharedBoard /></div>
          <div id="quiz-arena"><QuizArena /></div>
          <div id="mood-tracker"><MoodTracker /></div>
          <div id="chat"><ChatBox /></div>
        </div>

        {/* Footer tagline */}
        <div className="mt-8 text-center">
          <p className="text-xs text-muted-foreground">
            StudySync · No student studies alone ✨
          </p>
        </div>
      </main>
    </div>
  );
};

export default Index;
