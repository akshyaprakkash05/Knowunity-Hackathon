import Sidebar from "@/components/Sidebar";
import { Flame, Trophy, Target, TrendingUp, Star } from "lucide-react";
import { useEffect, useState } from "react";

const StreaksPage = () => {
  const [streak, setStreak] = useState(0);
  const [history, setHistory] = useState<{ date: string; score: string }[]>([]);

  useEffect(() => {
    const s = parseInt(localStorage.getItem("studysync-streak") || "0");
    setStreak(s);
    const h = JSON.parse(localStorage.getItem("studysync-quiz-history") || "[]");
    setHistory(h);
  }, []);

  const milestones = [
    { count: 3, label: "Getting Started", icon: Star, unlocked: streak >= 3 },
    { count: 7, label: "One Week Strong", icon: Flame, unlocked: streak >= 7 },
    { count: 14, label: "Two Week Warrior", icon: TrendingUp, unlocked: streak >= 14 },
    { count: 30, label: "Monthly Master", icon: Trophy, unlocked: streak >= 30 },
  ];

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <main className="flex-1 p-6 overflow-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-display font-bold text-foreground">Streaks</h1>
          <p className="text-sm text-muted-foreground mt-1">Keep the fire going with Riya!</p>
        </div>

        {/* Big streak display */}
        <div className="max-w-md mx-auto text-center mb-10">
          <div className="w-28 h-28 rounded-full bg-warning/15 border-2 border-warning/30 flex items-center justify-center mx-auto mb-4">
            <Flame className="w-14 h-14 text-warning" />
          </div>
          <p className="text-6xl font-display font-bold text-warning mb-2">{streak}</p>
          <p className="text-sm text-muted-foreground">Quiz Streak 🔥</p>
          <p className="text-xs text-muted-foreground mt-1">Complete quizzes with friends to grow your streak!</p>
        </div>

        {/* Milestones */}
        <div className="max-w-lg mx-auto mb-10">
          <h2 className="text-sm font-display font-semibold text-foreground mb-4">Milestones</h2>
          <div className="grid grid-cols-2 gap-3">
            {milestones.map((m) => (
              <div
                key={m.count}
                className={`p-4 rounded-xl border flex items-center gap-3 ${
                  m.unlocked
                    ? "bg-warning/10 border-warning/20"
                    : "bg-secondary/50 border-border opacity-50"
                }`}
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  m.unlocked ? "bg-warning/20" : "bg-muted"
                }`}>
                  <m.icon className={`w-5 h-5 ${m.unlocked ? "text-warning" : "text-muted-foreground"}`} />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">{m.label}</p>
                  <p className="text-xs text-muted-foreground">{m.count} quizzes</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent quiz history */}
        <div className="max-w-lg mx-auto">
          <h2 className="text-sm font-display font-semibold text-foreground mb-4">Recent Quizzes</h2>
          {history.length === 0 ? (
            <div className="text-center py-8 bg-card rounded-xl border border-border">
              <Target className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">No quizzes completed yet</p>
              <p className="text-xs text-muted-foreground mt-1">Head to Quiz Arena to start!</p>
            </div>
          ) : (
            <div className="space-y-2">
              {history.slice().reverse().map((h, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-card border border-border">
                  <div className="flex items-center gap-3">
                    <Flame className="w-4 h-4 text-warning" />
                    <span className="text-sm text-foreground">Quiz completed</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-primary">{h.score}</span>
                    <span className="text-xs text-muted-foreground">{h.date}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default StreaksPage;
