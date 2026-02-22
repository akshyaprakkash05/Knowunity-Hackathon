import Sidebar from "@/components/Sidebar";
import { Trophy, Zap, ChevronRight, Clock } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const questions = [
  { id: 1, subject: "Physics", chapter: "Chapter 3", question: "What is the SI unit of electric current?", options: ["Ampere", "Volt", "Ohm", "Watt"], correct: 0 },
  { id: 2, subject: "Physics", chapter: "Chapter 3", question: "What is the formula for force?", options: ["F = ma", "F = mv", "F = mg/2", "F = m/a"], correct: 0 },
  { id: 3, subject: "Math", chapter: "Chapter 5", question: "What is the derivative of sin(x)?", options: ["-cos(x)", "cos(x)", "tan(x)", "-sin(x)"], correct: 1 },
  { id: 4, subject: "Biology", chapter: "Chapter 2", question: "Which organelle is the powerhouse of the cell?", options: ["Nucleus", "Ribosome", "Mitochondria", "Golgi body"], correct: 2 },
  { id: 5, subject: "Chemistry", chapter: "Chapter 1", question: "What is the atomic number of Carbon?", options: ["4", "6", "8", "12"], correct: 1 },
];

const QuizPage = () => {
  const navigate = useNavigate();
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [streakUpdated, setStreakUpdated] = useState(false);

  const q = questions[current];

  const handleSelect = (idx: number) => {
    if (selected !== null) return;
    setSelected(idx);
    if (idx === q.correct) setScore((s) => s + 1);
    setAnswered((a) => a + 1);
  };

  const handleNext = () => {
    if (current < questions.length - 1) {
      setCurrent((c) => c + 1);
      setSelected(null);
    } else {
      // Quiz complete — update streak
      if (!streakUpdated) {
        const prev = parseInt(localStorage.getItem("studysync-streak") || "0");
        localStorage.setItem("studysync-streak", String(prev + 1));
        const history = JSON.parse(localStorage.getItem("studysync-quiz-history") || "[]");
        history.push({ date: new Date().toLocaleDateString(), score: `${score + (selected === q.correct ? 1 : 0)}/${questions.length}` });
        localStorage.setItem("studysync-quiz-history", JSON.stringify(history));
        setStreakUpdated(true);
      }
      setShowResult(true);
    }
  };

  const handleRestart = () => {
    setCurrent(0);
    setSelected(null);
    setScore(0);
    setAnswered(0);
    setShowResult(false);
    setStreakUpdated(false);
  };

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <main className="flex-1 p-6 overflow-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-display font-bold text-foreground">Quiz Arena</h1>
            <p className="text-sm text-muted-foreground mt-1">Ghost Mode · Compete with Riya</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-secondary border border-border">
              <Trophy className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-foreground">{score}/{questions.length}</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-secondary border border-border">
              <Clock className="w-4 h-4 text-warning" />
              <span className="text-sm font-medium text-foreground">Q{current + 1}/{questions.length}</span>
            </div>
          </div>
        </div>

        {showResult ? (
          <div className="max-w-lg mx-auto text-center py-16">
            <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-6">
              <Trophy className="w-10 h-10 text-primary" />
            </div>
            <h2 className="text-xl font-display font-bold text-foreground mb-2">Quiz Complete!</h2>
            <p className="text-muted-foreground mb-1">You scored</p>
            <p className="text-4xl font-bold text-primary mb-2">{score}/{questions.length}</p>
            <p className="text-sm text-warning mb-6">🔥 Streak updated!</p>

            <div className="flex items-center justify-center gap-6 mb-8">
              <div className="text-center">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-sm font-bold text-primary mx-auto mb-1">A</div>
                <p className="text-xs text-foreground font-medium">You</p>
                <p className="text-xs text-primary">{score}/{questions.length}</p>
              </div>
              <Zap className="w-5 h-5 text-warning" />
              <div className="text-center">
                <div className="w-10 h-10 rounded-full bg-warning/20 flex items-center justify-center text-sm font-bold text-warning mx-auto mb-1">R</div>
                <p className="text-xs text-foreground font-medium">Riya</p>
                <p className="text-xs text-muted-foreground">{Math.max(0, score - 1)}/{questions.length}</p>
              </div>
            </div>

            <div className="flex items-center justify-center gap-3">
              <button onClick={handleRestart} className="px-6 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity">
                Play Again
              </button>
              <button onClick={() => navigate("/streaks")} className="px-6 py-2.5 rounded-lg bg-warning/10 border border-warning/20 text-warning text-sm font-medium hover:bg-warning/20 transition-colors">
                View Streaks 🔥
              </button>
            </div>
          </div>
        ) : (
          <div className="max-w-2xl mx-auto">
            <div className="w-full h-1.5 bg-secondary rounded-full mb-8">
              <div className="h-full bg-primary rounded-full transition-all" style={{ width: `${((current + 1) / questions.length) * 100}%` }} />
            </div>

            <div className="bg-card rounded-xl border border-border p-6 mb-6">
              <p className="text-xs text-muted-foreground mb-2">{q.subject} · {q.chapter}</p>
              <p className="text-lg font-medium text-foreground mb-6">{q.question}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {q.options.map((opt, i) => (
                  <button
                    key={opt}
                    onClick={() => handleSelect(i)}
                    className={`text-sm py-3 px-4 rounded-lg border transition-all text-left ${
                      selected === null
                        ? "border-border text-muted-foreground hover:border-primary/30 hover:text-foreground"
                        : i === q.correct
                        ? "bg-success/15 border-success/30 text-success"
                        : selected === i
                        ? "bg-destructive/15 border-destructive/30 text-destructive"
                        : "border-border text-muted-foreground opacity-50"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            {selected !== null && (
              <div className="flex justify-between items-center">
                <p className="text-sm text-muted-foreground">
                  {selected === q.correct ? "✅ Correct!" : `❌ Correct answer: ${q.options[q.correct]}`}
                </p>
                <button onClick={handleNext} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity">
                  {current < questions.length - 1 ? "Next" : "See Results"} <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}

            <div className="mt-8 flex items-center justify-between bg-card rounded-xl border border-border p-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold text-primary">A</div>
                <div>
                  <p className="text-xs font-medium text-foreground">You</p>
                  <p className="text-xs text-primary flex items-center gap-1"><Trophy className="w-3 h-3" /> {score}/{questions.length}</p>
                </div>
              </div>
              <Zap className="w-4 h-4 text-warning" />
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <p className="text-xs font-medium text-foreground">Riya</p>
                  <p className="text-xs text-muted-foreground flex items-center gap-1 justify-end"><Trophy className="w-3 h-3" /> {Math.max(0, score - 1)}/{questions.length}</p>
                </div>
                <div className="w-8 h-8 rounded-full bg-warning/20 flex items-center justify-center text-xs font-bold text-warning">R</div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default QuizPage;
