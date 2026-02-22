import Sidebar from "@/components/Sidebar";
import { useState } from "react";

const moods = [
  { emoji: "🔥", label: "Great", color: "border-success/30 bg-success/10" },
  { emoji: "😊", label: "Good", color: "border-primary/30 bg-primary/10" },
  { emoji: "😐", label: "Okay", color: "border-warning/30 bg-warning/10" },
  { emoji: "😴", label: "Low", color: "border-destructive/30 bg-destructive/10" },
];

const initialWeek = [
  { day: "Mon", mood: 0 },
  { day: "Tue", mood: 1 },
  { day: "Wed", mood: 0 },
  { day: "Thu", mood: 3 },
  { day: "Fri", mood: 0 },
  { day: "Sat", mood: 1 },
  { day: "Sun", mood: null as number | null },
];

const heightMap: Record<number, string> = { 0: "h-20", 1: "h-14", 2: "h-10", 3: "h-6" };
const colorMap: Record<number, string> = { 0: "bg-success/60", 1: "bg-primary/40", 2: "bg-warning/40", 3: "bg-destructive/40" };

const MoodPage = () => {
  const [selectedMood, setSelectedMood] = useState<number | null>(null);
  const [weekData, setWeekData] = useState(initialWeek);
  const todayIdx = new Date().getDay(); // 0=Sun
  const dayIdx = todayIdx === 0 ? 6 : todayIdx - 1; // remap to Mon=0

  const handleMoodSelect = (idx: number) => {
    setSelectedMood(idx);
    setWeekData((prev) => prev.map((d, i) => (i === dayIdx ? { ...d, mood: idx } : d)));
  };

  const greatDays = weekData.filter((d) => d.mood === 0).length;
  const totalLogged = weekData.filter((d) => d.mood !== null).length;

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <main className="flex-1 p-6 overflow-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-display font-bold text-foreground">Mood & Focus Tracker</h1>
          <p className="text-sm text-muted-foreground mt-1">Track how you feel to study smarter</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Today's mood */}
          <div className="bg-card rounded-xl border border-border p-6">
            <h2 className="font-display font-semibold text-foreground mb-1">How are you feeling today?</h2>
            <p className="text-xs text-muted-foreground mb-5">Select your current mood</p>
            <div className="grid grid-cols-4 gap-3">
              {moods.map((m, i) => (
                <button
                  key={m.label}
                  onClick={() => handleMoodSelect(i)}
                  className={`py-4 rounded-xl border text-center transition-all ${
                    selectedMood === i ? m.color + " scale-105" : "border-border hover:border-primary/20"
                  }`}
                >
                  <span className="text-3xl">{m.emoji}</span>
                  <p className="text-xs text-muted-foreground mt-2">{m.label}</p>
                </button>
              ))}
            </div>
            {selectedMood !== null && (
              <p className="text-sm text-primary mt-4 text-center">
                You're feeling {moods[selectedMood].label.toLowerCase()} today {moods[selectedMood].emoji}
              </p>
            )}
          </div>

          {/* Weekly overview */}
          <div className="bg-card rounded-xl border border-border p-6">
            <h2 className="font-display font-semibold text-foreground mb-1">This Week</h2>
            <p className="text-xs text-muted-foreground mb-5">{totalLogged}/7 days logged</p>
            <div className="flex items-end gap-3 h-24 mb-4">
              {weekData.map((d) => (
                <div key={d.day} className="flex-1 flex flex-col items-center gap-1">
                  <div
                    className={`w-full rounded-lg ${
                      d.mood === null ? "h-2 bg-border/30" : `${heightMap[d.mood]} ${colorMap[d.mood]}`
                    } transition-all`}
                  />
                  <span className="text-xs text-muted-foreground">{d.day}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="bg-card rounded-xl border border-border p-6 lg:col-span-2">
            <h2 className="font-display font-semibold text-foreground mb-4">Weekly Summary</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="bg-secondary rounded-lg p-4 text-center">
                <p className="text-2xl font-bold text-foreground">{totalLogged}</p>
                <p className="text-xs text-muted-foreground">Days Logged</p>
              </div>
              <div className="bg-secondary rounded-lg p-4 text-center">
                <p className="text-2xl font-bold text-success">{greatDays}</p>
                <p className="text-xs text-muted-foreground">Great Days</p>
              </div>
              <div className="bg-secondary rounded-lg p-4 text-center">
                <p className="text-2xl font-bold text-primary">🔥 {greatDays >= 3 ? greatDays : 0}</p>
                <p className="text-xs text-muted-foreground">Day Streak</p>
              </div>
              <div className="bg-secondary rounded-lg p-4 text-center">
                <p className="text-2xl font-bold text-warning">{Math.round((greatDays / Math.max(totalLogged, 1)) * 100)}%</p>
                <p className="text-xs text-muted-foreground">Focus Rate</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default MoodPage;
