import { Trophy, Zap, ChevronRight } from "lucide-react";
import { useState } from "react";

const questions = [
  {
    subject: "Physics",
    chapter: "Chapter 3",
    question: "What is the SI unit of electric current?",
    options: ["Ampere", "Volt", "Ohm", "Watt"],
    correct: 0,
  },
  {
    subject: "Physics",
    chapter: "Chapter 3",
    question: "What is the formula for Ohm's Law?",
    options: ["V = IR", "P = IV", "F = ma", "E = mc²"],
    correct: 0,
  },
  {
    subject: "Physics",
    chapter: "Chapter 4",
    question: "What is the unit of resistance?",
    options: ["Watt", "Joule", "Ohm", "Tesla"],
    correct: 2,
  },
  {
    subject: "Math",
    chapter: "Chapter 2",
    question: "What is the derivative of sin(x)?",
    options: ["-cos(x)", "cos(x)", "tan(x)", "-sin(x)"],
    correct: 1,
  },
  {
    subject: "Biology",
    chapter: "Chapter 1",
    question: "What is the powerhouse of the cell?",
    options: ["Nucleus", "Ribosome", "Mitochondria", "Golgi body"],
    correct: 2,
  },
];

const QuizArena = () => {
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [yourScore, setYourScore] = useState(0);
  const [riyaScore, setRiyaScore] = useState(0);
  const [answered, setAnswered] = useState(false);

  const q = questions[currentQ];

  const handleSelect = (idx: number) => {
    if (answered) return;
    setSelected(idx);
    setAnswered(true);
    if (idx === q.correct) setYourScore((s) => s + 1);
    // Simulate Riya answering
    if (Math.random() > 0.35) setRiyaScore((s) => s + 1);
  };

  const handleNext = () => {
    if (currentQ < questions.length - 1) {
      setCurrentQ((c) => c + 1);
      setSelected(null);
      setAnswered(false);
    }
  };

  const isFinished = currentQ === questions.length - 1 && answered;

  return (
    <div className="bg-card rounded-xl border border-border p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display font-semibold text-foreground">Quiz Arena</h2>
        <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary font-medium">
          {isFinished ? "Done" : "Live"}
        </span>
      </div>

      <div className="bg-secondary rounded-lg p-4 mb-4">
        <p className="text-xs text-muted-foreground mb-1">{q.subject} · {q.chapter}</p>
        <p className="text-[10px] text-muted-foreground mb-2">Question {currentQ + 1}/{questions.length}</p>
        <p className="text-sm font-medium text-foreground mb-4">{q.question}</p>
        <div className="grid grid-cols-2 gap-2">
          {q.options.map((opt, i) => {
            let style = "border-border text-muted-foreground hover:border-primary/20 hover:text-foreground";
            if (answered && i === q.correct) {
              style = "bg-success/15 border-success/30 text-success";
            } else if (answered && i === selected && i !== q.correct) {
              style = "bg-destructive/15 border-destructive/30 text-destructive";
            } else if (selected === i) {
              style = "bg-primary/15 border-primary/30 text-primary";
            }
            return (
              <button
                key={opt}
                onClick={() => handleSelect(i)}
                disabled={answered}
                className={`text-xs py-2 px-3 rounded-lg border transition-colors ${style} disabled:cursor-default`}
              >
                {opt}
              </button>
            );
          })}
        </div>
        {answered && !isFinished && (
          <button
            onClick={handleNext}
            className="mt-3 w-full flex items-center justify-center gap-1 text-xs py-2 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
          >
            Next Question <ChevronRight className="w-3 h-3" />
          </button>
        )}
        {isFinished && (
          <p className="mt-3 text-center text-xs text-primary font-medium">
            Quiz Complete! 🎉
          </p>
        )}
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-primary/20 flex items-center justify-center text-[10px] font-bold text-primary">A</div>
          <div>
            <p className="text-xs font-medium text-foreground">You</p>
            <p className="text-xs text-primary flex items-center gap-1"><Trophy className="w-3 h-3" /> {yourScore}/{questions.length}</p>
          </div>
        </div>
        <Zap className="w-4 h-4 text-warning" />
        <div className="flex items-center gap-2">
          <div>
            <p className="text-xs font-medium text-foreground text-right">Riya</p>
            <p className="text-xs text-muted-foreground flex items-center gap-1 justify-end"><Trophy className="w-3 h-3" /> {riyaScore}/{questions.length}</p>
          </div>
          <div className="w-7 h-7 rounded-full bg-warning/20 flex items-center justify-center text-[10px] font-bold text-warning">R</div>
        </div>
      </div>
    </div>
  );
};

export default QuizArena;
