import { Swords } from "lucide-react";

const avatars = ["🦊", "🐼", "🦄", "🐲", "🦅", "🐺"];

const QuizArena = () => {
  return (
    <div className="bg-card rounded-xl border border-border p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display font-semibold text-foreground">Quiz Arena</h2>
        <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary font-medium flex items-center gap-1">
          <Swords className="w-3 h-3" /> Battle
        </span>
      </div>

      {/* Name input */}
      <div className="mb-3">
        <label className="text-xs text-muted-foreground mb-1 block">Your Name</label>
        <div className="bg-secondary rounded-lg px-3 py-2.5 text-sm text-foreground border border-border">
          Akshya
        </div>
      </div>

      {/* Avatar selection */}
      <div className="mb-4">
        <label className="text-xs text-muted-foreground mb-2 block">Choose Avatar</label>
        <div className="grid grid-cols-6 gap-2">
          {avatars.map((av, i) => (
            <div
              key={av}
              className={`w-full aspect-square rounded-lg flex items-center justify-center text-xl cursor-pointer transition-all ${i === 0
                  ? "bg-primary/15 border-2 border-primary scale-105"
                  : "bg-secondary border border-border hover:border-primary/30"
                }`}
            >
              {av}
            </div>
          ))}
        </div>
      </div>

      {/* Start button */}
      <button className="w-full py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-bold hover:brightness-110 transition-all flex items-center justify-center gap-2">
        <Swords className="w-4 h-4" />
        Start Quiz Battle
      </button>
    </div>
  );
};

export default QuizArena;
