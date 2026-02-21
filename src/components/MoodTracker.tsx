import { useState } from "react";

const moods = [
  { emoji: "🔥", label: "Great", value: 3 },
  { emoji: "😊", label: "Good", value: 2 },
  { emoji: "😐", label: "Okay", value: 1 },
  { emoji: "😴", label: "Low", value: 0 },
];

const dayNames = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const initialWeek = [3, 2, 3, 0, 3, 2, null] as (number | null)[];

const heightMap: Record<number, string> = { 0: "h-4", 1: "h-7", 2: "h-10", 3: "h-14" };
const colorMap: Record<number, string> = {
  0: "bg-destructive/40",
  1: "bg-warning/40",
  2: "bg-primary/40",
  3: "bg-success/60",
};

const MoodTracker = () => {
  const [selectedMood, setSelectedMood] = useState<number | null>(null);
  const [weekData, setWeekData] = useState(initialWeek);

  const today = new Date().getDay(); // 0=Sun
  const todayIdx = today === 0 ? 6 : today - 1;

  const handleMoodSelect = (value: number) => {
    setSelectedMood(value);
    setWeekData((prev) => {
      const next = [...prev];
      next[todayIdx] = value;
      return next;
    });
  };

  return (
    <div className="bg-card rounded-xl border border-border p-5">
      <h2 className="font-display font-semibold text-foreground mb-1">Mood & Focus</h2>
      <p className="text-xs text-muted-foreground mb-4">How are you feeling today?</p>

      <div className="flex gap-2 mb-5">
        {moods.map((m) => (
          <button
            key={m.label}
            onClick={() => handleMoodSelect(m.value)}
            className={`flex-1 py-2 rounded-lg border text-center transition-all ${
              selectedMood === m.value
                ? "border-primary/40 bg-primary/10 scale-105"
                : "border-border hover:border-primary/20"
            }`}
          >
            <span className="text-lg">{m.emoji}</span>
            <p className="text-[10px] text-muted-foreground mt-1">{m.label}</p>
          </button>
        ))}
      </div>

      {selectedMood !== null && (
        <p className="text-xs text-primary mb-3 text-center">
          You're feeling {moods.find((m) => m.value === selectedMood)?.label.toLowerCase()} today! ✨
        </p>
      )}

      <p className="text-xs text-muted-foreground mb-2">This week</p>
      <div className="flex items-end gap-2 h-16">
        {weekData.map((mood, i) => (
          <div key={dayNames[i]} className="flex-1 flex flex-col items-center gap-1">
            <div
              className={`w-full rounded-md transition-all ${
                mood === null ? "h-1 bg-border/30" : `${heightMap[mood]} ${colorMap[mood]}`
              } ${i === todayIdx ? "ring-1 ring-primary/30" : ""}`}
            />
            <span className={`text-[9px] ${i === todayIdx ? "text-primary font-medium" : "text-muted-foreground"}`}>
              {dayNames[i]}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MoodTracker;
