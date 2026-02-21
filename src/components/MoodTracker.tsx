const moods = [
  { emoji: "🔥", label: "Great", value: 90, color: "bg-success" },
  { emoji: "😊", label: "Good", value: 70, color: "bg-primary" },
  { emoji: "😐", label: "Okay", value: 45, color: "bg-warning" },
  { emoji: "😴", label: "Low", value: 20, color: "bg-destructive" },
];

const weekData = [
  { day: "Mon", mood: 3, height: "h-12" },
  { day: "Tue", mood: 2, height: "h-9" },
  { day: "Wed", mood: 3, height: "h-12" },
  { day: "Thu", mood: 1, height: "h-6" },
  { day: "Fri", mood: 0, height: "h-14" },
  { day: "Sat", mood: 2, height: "h-9" },
  { day: "Sun", mood: null, height: "h-0" },
];

const MoodTracker = () => {
  return (
    <div className="bg-card rounded-xl border border-border p-5">
      <h2 className="font-display font-semibold text-foreground mb-1">Mood & Focus</h2>
      <p className="text-xs text-muted-foreground mb-4">How are you feeling today?</p>

      <div className="flex gap-2 mb-5">
        {moods.map((m, i) => (
          <button
            key={m.label}
            className={`flex-1 py-2 rounded-lg border text-center transition-colors ${
              i === 0
                ? "border-success/30 bg-success/10"
                : "border-border hover:border-primary/20"
            }`}
          >
            <span className="text-lg">{m.emoji}</span>
            <p className="text-[10px] text-muted-foreground mt-1">{m.label}</p>
          </button>
        ))}
      </div>

      <p className="text-xs text-muted-foreground mb-2">This week</p>
      <div className="flex items-end gap-2 h-16">
        {weekData.map((d) => (
          <div key={d.day} className="flex-1 flex flex-col items-center gap-1">
            <div
              className={`w-full rounded-md ${d.height} ${
                d.mood === null ? "bg-border/30" :
                d.mood === 0 ? "bg-success/60" :
                d.mood === 1 ? "bg-primary/40" :
                d.mood === 2 ? "bg-warning/40" :
                "bg-destructive/40"
              } transition-all`}
            />
            <span className="text-[9px] text-muted-foreground">{d.day}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MoodTracker;
