import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { socket } from "@/lib/socket";

const avatars = ["🦊", "🐼", "🐸", "🦁", "🐯", "🐺", "🦄", "🐙", "🐲", "🤖"];

type Player = {
    userId: string;
    username: string;
    avatar: string;
    score: number;
    questionsCompleted: number;
    total: number;
};

type LobbyPhase = "choose" | "create" | "join" | "waiting";

const QuizLobbyPage = () => {
    const navigate = useNavigate();
    const [nickname, setNickname] = useState("");
    const [selectedAvatar, setSelectedAvatar] = useState(avatars[0]);
    const [phase, setPhase] = useState<LobbyPhase>("choose");
    const [roomId, setRoomId] = useState("");
    const [joinCode, setJoinCode] = useState("");
    const [players, setPlayers] = useState<Player[]>([]);
    const [isHost, setIsHost] = useState(false);
    const [error, setError] = useState("");

    // Generate a unique user id
    const [userId] = useState(() => Math.random().toString(36).substring(2, 10));

    useEffect(() => {
        socket.on("room_update", (data: { players: Player[] }) => {
            setPlayers(data.players);
        });

        socket.on("battle_started", () => {
            navigate(
                `/quiz?player=${encodeURIComponent(nickname)}&avatar=${encodeURIComponent(selectedAvatar)}&roomId=${roomId}&userId=${userId}`
            );
        });

        socket.on("error_msg", (data: { message: string }) => {
            setError(data.message);
        });

        return () => {
            socket.off("room_update");
            socket.off("battle_started");
            socket.off("error_msg");
        };
    }, [nickname, selectedAvatar, roomId, userId, navigate]);

    const handleCreateRoom = async () => {
        if (!nickname.trim()) return;
        try {
            const res = await fetch("http://localhost:4000/create-room", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ totalQuestions: 5 }),
            });
            const data = await res.json();
            setRoomId(data.roomId);
            setIsHost(true);
            setPhase("waiting");

            // Connect and join
            socket.connect();
            socket.emit("join_room", {
                roomId: data.roomId,
                userId,
                username: nickname.trim(),
                avatar: selectedAvatar,
            });
        } catch {
            setError("Failed to create room. Is the server running?");
        }
    };

    const handleJoinRoom = () => {
        if (!nickname.trim() || !joinCode.trim()) return;
        setRoomId(joinCode.trim().toUpperCase());
        setPhase("waiting");

        socket.connect();
        socket.emit("join_room", {
            roomId: joinCode.trim().toUpperCase(),
            userId,
            username: nickname.trim(),
            avatar: selectedAvatar,
        });
    };

    const handleStartBattle = () => {
        socket.emit("start_battle", { roomId });
    };

    // Shared card style
    const cardStyle: React.CSSProperties = {
        backgroundColor: "#1c1433",
        padding: 40,
        borderRadius: 24,
        textAlign: "center",
        boxShadow: "0 10px 30px rgba(0, 0, 0, 0.5)",
        width: "90%",
        maxWidth: 420,
        color: "#fff",
    };

    const inputStyle: React.CSSProperties = {
        width: "100%",
        padding: 15,
        marginBottom: 16,
        borderRadius: 12,
        border: "2px solid #342654",
        background: "#2a1f4c",
        color: "#fff",
        fontSize: 16,
        outline: "none",
        boxSizing: "border-box",
        transition: "border-color 0.3s",
    };

    const primaryBtnStyle: React.CSSProperties = {
        width: "100%",
        padding: 15,
        background: "#3b82f6",
        color: "#fff",
        border: "none",
        borderRadius: 12,
        fontSize: 16,
        fontWeight: 700,
        cursor: "pointer",
        transition: "background-color 0.2s, transform 0.1s",
        marginBottom: 10,
    };

    const secondaryBtnStyle: React.CSSProperties = {
        ...primaryBtnStyle,
        background: "#342654",
        border: "1px solid #8c7ae6",
    };

    return (
        <div
            style={{
                background: "linear-gradient(135deg, #2a1f4c, #4a3b7d)",
                minHeight: "100vh",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                padding: 20,
                fontFamily: "-apple-system, sans-serif",
            }}
        >
            {/* ── Phase: Choose nickname + avatar ── */}
            {phase === "choose" && (
                <div style={cardStyle}>
                    <h1 style={{ marginBottom: 8, fontSize: 24, fontWeight: 600 }}>
                        Quiz Battle 🎓
                    </h1>
                    <p style={{ color: "#b0a8cc", fontSize: 14, marginBottom: 28 }}>
                        Pick an avatar and enter your nickname
                    </p>

                    <input
                        type="text"
                        placeholder="Enter your nickname"
                        value={nickname}
                        onChange={(e) => setNickname(e.target.value)}
                        autoComplete="off"
                        style={inputStyle}
                        onFocus={(e) => (e.target.style.borderColor = "#8c7ae6")}
                        onBlur={(e) => (e.target.style.borderColor = "#342654")}
                    />

                    <div style={{ fontSize: 13, color: "#b0a8cc", textAlign: "left", marginBottom: 12, textTransform: "uppercase", letterSpacing: "0.05em" }}>
                        Choose your avatar
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 10, marginBottom: 28 }}>
                        {avatars.map((emoji) => (
                            <span
                                key={emoji}
                                onClick={() => setSelectedAvatar(emoji)}
                                style={{
                                    fontSize: 28,
                                    background: selectedAvatar === emoji ? "#342654" : "#2a1f4c",
                                    border: `2px solid ${selectedAvatar === emoji ? "#8c7ae6" : "transparent"}`,
                                    borderRadius: 12,
                                    padding: "10px 0",
                                    cursor: "pointer",
                                    transition: "border-color 0.2s, transform 0.15s, background 0.2s",
                                    userSelect: "none",
                                    transform: selectedAvatar === emoji ? "scale(1.15)" : "scale(1)",
                                    boxShadow: selectedAvatar === emoji ? "0 0 12px rgba(140, 122, 230, 0.5)" : "none",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                }}
                            >
                                {emoji}
                            </span>
                        ))}
                    </div>

                    <button
                        onClick={() => { if (nickname.trim()) setPhase("create"); }}
                        disabled={!nickname.trim()}
                        style={{
                            ...primaryBtnStyle,
                            background: nickname.trim() ? "#3b82f6" : "#2a3a5c",
                            color: nickname.trim() ? "#fff" : "#6b7b9c",
                            cursor: nickname.trim() ? "pointer" : "not-allowed",
                        }}
                    >
                        Create Room 🏠
                    </button>
                    <button
                        onClick={() => { if (nickname.trim()) setPhase("join"); }}
                        disabled={!nickname.trim()}
                        style={{
                            ...secondaryBtnStyle,
                            cursor: nickname.trim() ? "pointer" : "not-allowed",
                            opacity: nickname.trim() ? 1 : 0.5,
                        }}
                    >
                        Join Room 🔗
                    </button>
                </div>
            )}

            {/* ── Phase: Create Room ── */}
            {phase === "create" && (
                <div style={cardStyle}>
                    <h1 style={{ marginBottom: 8, fontSize: 24, fontWeight: 600 }}>
                        Create a Room 🏠
                    </h1>
                    <p style={{ color: "#b0a8cc", fontSize: 14, marginBottom: 28 }}>
                        {selectedAvatar} {nickname}
                    </p>
                    <button onClick={handleCreateRoom} style={primaryBtnStyle}>
                        Create & Get Room Code →
                    </button>
                    <button onClick={() => setPhase("choose")} style={{ ...secondaryBtnStyle, marginTop: 0 }}>
                        ← Back
                    </button>
                    {error && <p style={{ color: "#e74c3c", fontSize: 13, marginTop: 12 }}>{error}</p>}
                </div>
            )}

            {/* ── Phase: Join Room ── */}
            {phase === "join" && (
                <div style={cardStyle}>
                    <h1 style={{ marginBottom: 8, fontSize: 24, fontWeight: 600 }}>
                        Join a Room 🔗
                    </h1>
                    <p style={{ color: "#b0a8cc", fontSize: 14, marginBottom: 28 }}>
                        {selectedAvatar} {nickname}
                    </p>
                    <input
                        type="text"
                        placeholder="Enter room code"
                        value={joinCode}
                        onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
                        onKeyDown={(e) => e.key === "Enter" && handleJoinRoom()}
                        autoComplete="off"
                        style={{ ...inputStyle, textAlign: "center", fontSize: 24, letterSpacing: "0.15em", fontWeight: 700 }}
                        onFocus={(e) => (e.target.style.borderColor = "#8c7ae6")}
                        onBlur={(e) => (e.target.style.borderColor = "#342654")}
                    />
                    <button
                        onClick={handleJoinRoom}
                        disabled={!joinCode.trim()}
                        style={{
                            ...primaryBtnStyle,
                            background: joinCode.trim() ? "#3b82f6" : "#2a3a5c",
                            color: joinCode.trim() ? "#fff" : "#6b7b9c",
                            cursor: joinCode.trim() ? "pointer" : "not-allowed",
                        }}
                    >
                        Join →
                    </button>
                    <button onClick={() => setPhase("choose")} style={{ ...secondaryBtnStyle, marginTop: 0 }}>
                        ← Back
                    </button>
                    {error && <p style={{ color: "#e74c3c", fontSize: 13, marginTop: 12 }}>{error}</p>}
                </div>
            )}

            {/* ── Phase: Waiting Room ── */}
            {phase === "waiting" && (
                <div style={cardStyle}>
                    <h1 style={{ marginBottom: 8, fontSize: 24, fontWeight: 600 }}>
                        Waiting Room 🎮
                    </h1>
                    <p style={{ color: "#b0a8cc", fontSize: 14, marginBottom: 8 }}>
                        Share this code with your friends:
                    </p>
                    <div
                        style={{
                            background: "#2a1f4c",
                            border: "2px solid #8c7ae6",
                            borderRadius: 12,
                            padding: "16px 20px",
                            fontSize: 32,
                            fontWeight: 800,
                            letterSpacing: "0.2em",
                            marginBottom: 24,
                            userSelect: "all",
                            color: "#8c7ae6",
                        }}
                    >
                        {roomId}
                    </div>

                    <div style={{ fontSize: 13, color: "#b0a8cc", textAlign: "left", marginBottom: 12, textTransform: "uppercase", letterSpacing: "0.05em" }}>
                        Players ({players.length})
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 24 }}>
                        {players.map((p, i) => (
                            <div
                                key={i}
                                style={{
                                    background: "#2a1f4c",
                                    borderRadius: 12,
                                    padding: "12px 16px",
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 12,
                                    fontSize: 15,
                                }}
                            >
                                <span style={{ fontSize: 28 }}>{p.avatar}</span>
                                <span style={{ fontWeight: 600 }}>{p.username}</span>
                                {i === 0 && isHost && (
                                    <span style={{ marginLeft: "auto", fontSize: 11, color: "#f5a623", background: "rgba(245,166,35,0.15)", padding: "2px 8px", borderRadius: 8 }}>HOST</span>
                                )}
                            </div>
                        ))}
                        {players.length < 2 && (
                            <div style={{ color: "#b0a8cc", fontSize: 13, padding: 12, border: "1px dashed #342654", borderRadius: 12, textAlign: "center" }}>
                                Waiting for more players…
                            </div>
                        )}
                    </div>

                    {isHost && (
                        <button
                            onClick={handleStartBattle}
                            disabled={players.length < 2}
                            style={{
                                ...primaryBtnStyle,
                                background: players.length >= 2 ? "#3b82f6" : "#2a3a5c",
                                color: players.length >= 2 ? "#fff" : "#6b7b9c",
                                cursor: players.length >= 2 ? "pointer" : "not-allowed",
                            }}
                        >
                            Start Battle ⚔️
                        </button>
                    )}
                    {!isHost && (
                        <p style={{ color: "#b0a8cc", fontSize: 14 }}>
                            Waiting for host to start…
                        </p>
                    )}
                    {error && <p style={{ color: "#e74c3c", fontSize: 13, marginTop: 12 }}>{error}</p>}
                </div>
            )}
        </div>
    );
};

export default QuizLobbyPage;
