import { Trophy, ArrowLeft } from "lucide-react";
import { useState, useEffect, useCallback } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { socket } from "@/lib/socket";

const questions = [
  { id: 1, subject: "Physics", chapter: "Chapter 3", question: "What is the SI unit of electric current?", options: ["Ampere", "Volt", "Ohm", "Watt"], correct: 0 },
  { id: 2, subject: "Physics", chapter: "Chapter 3", question: "What is the formula for force?", options: ["F = ma", "F = mv", "F = mg/2", "F = m/a"], correct: 0 },
  { id: 3, subject: "Math", chapter: "Chapter 5", question: "What is the derivative of sin(x)?", options: ["-cos(x)", "cos(x)", "tan(x)", "-sin(x)"], correct: 1 },
  { id: 4, subject: "Biology", chapter: "Chapter 2", question: "Which organelle is the powerhouse of the cell?", options: ["Nucleus", "Ribosome", "Mitochondria", "Golgi body"], correct: 2 },
  { id: 5, subject: "Chemistry", chapter: "Chapter 1", question: "What is the atomic number of Carbon?", options: ["4", "6", "8", "12"], correct: 1 },
];

type Player = {
  userId: string;
  username: string;
  avatar: string;
  score: number;
  questionsCompleted: number;
  total: number;
};

const QuizPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const playerName = searchParams.get("player") || "";
  const playerAvatar = searchParams.get("avatar") || "🦊";
  const roomId = searchParams.get("roomId") || "";
  const userId = searchParams.get("userId") || "";

  // Redirect to lobby if no player name
  useEffect(() => {
    if (!playerName) {
      navigate("/quiz/lobby", { replace: true });
    }
  }, [playerName, navigate]);

  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [streakUpdated, setStreakUpdated] = useState(false);
  const [autoAdvancing, setAutoAdvancing] = useState(false);
  const [players, setPlayers] = useState<Player[]>([]);
  const [battleWinner, setBattleWinner] = useState<Player | null>(null);

  const q = questions[current];
  const progress = ((current + 1) / questions.length) * 100;
  const isMultiplayer = !!roomId;

  // Listen for multiplayer events
  useEffect(() => {
    if (!isMultiplayer) return;

    const handleProgress = (data: { players: Player[] }) => {
      setPlayers(data.players);
    };

    const handleFinished = (data: { winner: Player; players: Player[] }) => {
      setPlayers(data.players);
      setBattleWinner(data.winner);
    };

    socket.on("progress_update", handleProgress);
    socket.on("battle_finished", handleFinished);

    return () => {
      socket.off("progress_update", handleProgress);
      socket.off("battle_finished", handleFinished);
    };
  }, [isMultiplayer]);

  const handleSelect = useCallback((idx: number) => {
    if (selected !== null) return;
    setSelected(idx);
    const isCorrect = idx === q.correct;
    if (isCorrect) setScore((s) => s + 1);

    // Emit to server
    if (isMultiplayer) {
      socket.emit("answer_submitted", { roomId, userId, correct: isCorrect });
    }

    setAutoAdvancing(true);
  }, [selected, q, isMultiplayer, roomId, userId]);

  // Auto-advance after 1.5s
  useEffect(() => {
    if (!autoAdvancing || selected === null) return;
    const timer = setTimeout(() => {
      if (current < questions.length - 1) {
        setCurrent((c) => c + 1);
        setSelected(null);
        setAutoAdvancing(false);
      } else {
        // Quiz complete
        if (!streakUpdated) {
          const prev = parseInt(localStorage.getItem("studysync-streak") || "0");
          localStorage.setItem("studysync-streak", String(prev + 1));
          const history = JSON.parse(localStorage.getItem("studysync-quiz-history") || "[]");
          history.push({ date: new Date().toLocaleDateString(), score: `${score}/${questions.length}` });
          localStorage.setItem("studysync-quiz-history", JSON.stringify(history));
          setStreakUpdated(true);
        }
        setShowResult(true);
        setAutoAdvancing(false);
      }
    }, 1500);
    return () => clearTimeout(timer);
  }, [autoAdvancing, selected, current, score, streakUpdated]);

  const handleRestart = () => {
    setCurrent(0);
    setSelected(null);
    setScore(0);
    setShowResult(false);
    setStreakUpdated(false);
    setAutoAdvancing(false);
    setBattleWinner(null);
  };

  const clamp = (pct: number) => Math.min(pct, 97);

  // Get other players for progress bars
  const otherPlayers = isMultiplayer
    ? players.filter((p) => p.userId !== userId)
    : [];

  // Find current player in server data
  const serverSelf = isMultiplayer
    ? players.find((p) => p.userId === userId)
    : null;

  return (
    <div
      style={{
        background: "linear-gradient(135deg, #2a1f4c, #4a3b7d)",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
        fontFamily: "-apple-system, sans-serif",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 420,
          backgroundColor: "#1c1433",
          borderRadius: 24,
          padding: "24px 20px",
          boxShadow: "0 10px 30px rgba(0, 0, 0, 0.5)",
          minHeight: 600,
          display: "flex",
          flexDirection: "column",
          color: "#ffffff",
        }}
      >
        {/* Back button */}
        <button
          onClick={() => navigate("/quiz/lobby")}
          style={{
            background: "none",
            border: "none",
            color: "#b0a8cc",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: 6,
            fontSize: 13,
            marginBottom: 16,
            padding: 0,
          }}
        >
          <ArrowLeft size={16} /> Back
        </button>

        {showResult ? (
          /* ── Result Screen ── */
          <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 12 }}>
            <div
              style={{
                width: 80,
                height: 80,
                borderRadius: "50%",
                background: "rgba(140, 122, 230, 0.2)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: 8,
              }}
            >
              <Trophy size={40} color="#8c7ae6" />
            </div>
            <h2 style={{ fontSize: 22, fontWeight: 700, margin: 0 }}>
              {isMultiplayer && battleWinner
                ? battleWinner.userId === userId
                  ? "You Win! 🏆"
                  : `${battleWinner.username} Wins!`
                : "Quiz Complete!"}
            </h2>
            <p style={{ color: "#b0a8cc", margin: 0, fontSize: 14 }}>You scored</p>
            <p style={{ fontSize: 48, fontWeight: 800, color: "#8c7ae6", margin: 0 }}>{score}/{questions.length}</p>
            <p style={{ color: "#f5a623", fontSize: 14, margin: 0 }}>🔥 Streak updated!</p>

            {/* Leaderboard for multiplayer */}
            {isMultiplayer && players.length > 0 && (
              <div style={{ width: "100%", marginTop: 16 }}>
                <div style={{ fontSize: 13, color: "#b0a8cc", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 8 }}>
                  Leaderboard
                </div>
                {[...players].sort((a, b) => b.score - a.score).map((p, i) => (
                  <div
                    key={p.userId}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                      padding: "10px 14px",
                      background: p.userId === userId ? "rgba(59, 130, 246, 0.15)" : "#2a1f4c",
                      borderRadius: 10,
                      marginBottom: 6,
                      border: p.userId === userId ? "1px solid rgba(59, 130, 246, 0.3)" : "1px solid transparent",
                    }}
                  >
                    <span style={{ fontSize: 16, fontWeight: 700, color: i === 0 ? "#f5a623" : "#b0a8cc", width: 20 }}>
                      {i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : `${i + 1}`}
                    </span>
                    <span style={{ fontSize: 22 }}>{p.avatar}</span>
                    <span style={{ fontWeight: 600, fontSize: 14, flex: 1 }}>{p.username}</span>
                    <span style={{ fontWeight: 700, color: "#8c7ae6", fontSize: 14 }}>{p.score}/{p.total}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Single player VS */}
            {!isMultiplayer && (
              <div style={{ display: "flex", alignItems: "center", gap: 32, margin: "20px 0" }}>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontSize: 36, marginBottom: 4 }}>{playerAvatar}</div>
                  <p style={{ fontSize: 13, fontWeight: 600, margin: 0 }}>{playerName}</p>
                  <p style={{ fontSize: 13, color: "#3b82f6", margin: 0 }}>{score}/{questions.length}</p>
                </div>
              </div>
            )}

            <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
              <button
                onClick={() => navigate("/quiz/lobby")}
                style={{
                  padding: "12px 28px",
                  borderRadius: 12,
                  border: "none",
                  backgroundColor: "#8c7ae6",
                  color: "#fff",
                  fontWeight: 600,
                  fontSize: 14,
                  cursor: "pointer",
                }}
              >
                Play Again
              </button>
              <button
                onClick={() => navigate("/streaks")}
                style={{
                  padding: "12px 28px",
                  borderRadius: 12,
                  border: "1px solid rgba(245, 166, 35, 0.3)",
                  backgroundColor: "rgba(245, 166, 35, 0.1)",
                  color: "#f5a623",
                  fontWeight: 600,
                  fontSize: 14,
                  cursor: "pointer",
                }}
              >
                View Streaks 🔥
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* ── Header: Player Badge | Progress Bar | Score Pill ── */}
            <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
              <div style={{ background: "#342654", padding: "6px 12px", borderRadius: 16, fontSize: 14, fontWeight: 700 }}>
                {playerAvatar} {playerName}
              </div>
              <div style={{ flexGrow: 1, backgroundColor: "#342654", height: 10, borderRadius: 10, margin: "0 15px", overflow: "hidden" }}>
                <div
                  style={{
                    backgroundColor: "#8c7ae6",
                    height: "100%",
                    borderRadius: 10,
                    transition: "width 0.3s",
                    width: `${progress}%`,
                  }}
                />
              </div>
              <div style={{ backgroundColor: "#3b82f6", padding: "6px 12px", borderRadius: 16, fontWeight: 700, fontSize: 14 }}>
                ★ {score}
              </div>
            </header>

            {/* ── Live Progress Bars ── */}
            <div style={{ marginBottom: 28, display: "flex", flexDirection: "column", gap: 18 }}>
              {/* You */}
              <ProgressBar
                label={playerName}
                avatar={playerAvatar}
                progress={progress}
                questionsCompleted={current + 1}
                total={questions.length}
                barColor="#3b82f6"
                isYou
              />

              {/* Other players from server */}
              {isMultiplayer && otherPlayers.map((p) => {
                const pProgress = (p.questionsCompleted / p.total) * 100;
                return (
                  <ProgressBar
                    key={p.userId}
                    label={p.username}
                    avatar={p.avatar}
                    progress={pProgress}
                    questionsCompleted={p.questionsCompleted}
                    total={p.total}
                    barColor="#8c7ae6"
                  />
                );
              })}

              {/* Solo mode fallback */}
              {!isMultiplayer && (
                <ProgressBar
                  label="Ghost"
                  avatar="👻"
                  progress={Math.max(0, ((current) / questions.length) * 100)}
                  questionsCompleted={current}
                  total={questions.length}
                  barColor="#8c7ae6"
                />
              )}
            </div>

            {/* ── Question ── */}
            <main style={{ flex: 1 }}>
              <h1 style={{ fontSize: 20, lineHeight: 1.4, marginBottom: 30, textAlign: "center", fontWeight: 600 }}>
                {q.question}
              </h1>

              {/* ── Options ── */}
              <div style={{ display: "flex", flexDirection: "column", gap: 15 }}>
                {q.options.map((opt, i) => {
                  let bg = "#382c59";
                  let textColor = "#e0dced";
                  if (selected !== null) {
                    if (i === q.correct) {
                      bg = "#7ac16c";
                      textColor = "#fff";
                    } else if (selected === i) {
                      bg = "#e74c3c";
                      textColor = "#fff";
                    }
                  }

                  return (
                    <button
                      key={opt}
                      onClick={() => handleSelect(i)}
                      disabled={selected !== null}
                      style={{
                        backgroundColor: bg,
                        color: textColor,
                        border: "none",
                        padding: 20,
                        borderRadius: 12,
                        fontSize: 15,
                        textAlign: "left" as const,
                        cursor: selected !== null ? "not-allowed" : "pointer",
                        transition: "background-color 0.2s ease, transform 0.1s ease",
                        lineHeight: 1.3,
                        opacity: selected !== null && i !== q.correct && selected !== i ? 0.6 : 1,
                      }}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </main>
          </>
        )}
      </div>
    </div>
  );
};

/* ── Reusable Progress Bar Component ── */
function ProgressBar({
  label,
  avatar,
  progress,
  questionsCompleted,
  total,
  barColor,
  isYou,
}: {
  label: string;
  avatar: string;
  progress: number;
  questionsCompleted: number;
  total: number;
  barColor: string;
  isYou?: boolean;
}) {
  const clamp = (pct: number) => Math.min(pct, 97);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
      <div style={{ fontSize: 12, color: "#b0a8cc", display: "flex", justifyContent: "space-between" }}>
        <span>{avatar} {label} {isYou ? "⭐" : ""}</span>
        <span>{questionsCompleted}/{total}</span>
      </div>
      <div style={{ position: "relative", backgroundColor: "#342654", height: 14, borderRadius: 10, overflow: "visible", marginTop: 10 }}>
        <div
          style={{
            height: "100%",
            borderRadius: 10,
            transition: "width 0.4s ease",
            backgroundColor: barColor,
            width: `${progress}%`,
          }}
        />
        <span
          style={{
            position: "absolute",
            top: "50%",
            transform: "translate(-50%, -50%)",
            fontSize: 32,
            lineHeight: 1,
            transition: "left 0.4s ease",
            pointerEvents: "none",
            filter: "drop-shadow(0 2px 6px rgba(0, 0, 0, 0.6))",
            left: `${clamp(progress)}%`,
          }}
        >
          {avatar}
        </span>
      </div>
    </div>
  );
}

export default QuizPage;
