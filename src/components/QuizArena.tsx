import { Trophy, Zap } from "lucide-react";

const QuizArena = () => {
  return (
    <div className="bg-card rounded-xl border border-border p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display font-semibold text-foreground">Quiz Arena</h2>
        <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary font-medium">Live</span>
      </div>

      <div className="bg-secondary rounded-lg p-4 mb-4">
        <p className="text-xs text-muted-foreground mb-2">Physics · Chapter 3</p>
        <p className="text-sm font-medium text-foreground mb-4">What is the SI unit of electric current?</p>
        <div className="grid grid-cols-2 gap-2">
          {["Ampere", "Volt", "Ohm", "Watt"].map((opt, i) => (
            <button
              key={opt}
              className={`text-xs py-2 px-3 rounded-lg border transition-colors ${
                i === 0
                  ? "bg-primary/15 border-primary/30 text-primary"
                  : "border-border text-muted-foreground hover:border-primary/20 hover:text-foreground"
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-primary/20 flex items-center justify-center text-[10px] font-bold text-primary">A</div>
          <div>
            <p className="text-xs font-medium text-foreground">You</p>
            <p className="text-xs text-primary flex items-center gap-1"><Trophy className="w-3 h-3" /> 8/10</p>
          </div>
        </div>
        <Zap className="w-4 h-4 text-warning" />
        <div className="flex items-center gap-2">
          <div>
            <p className="text-xs font-medium text-foreground text-right">Riya</p>
            <p className="text-xs text-muted-foreground flex items-center gap-1 justify-end"><Trophy className="w-3 h-3" /> 7/10</p>
          </div>
          <div className="w-7 h-7 rounded-full bg-warning/20 flex items-center justify-center text-[10px] font-bold text-warning">R</div>
        </div>
      </div>
    </div>
  );
};

export default QuizArena;
