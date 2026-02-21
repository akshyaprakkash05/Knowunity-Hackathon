import { Send } from "lucide-react";
import { useState, useRef, useEffect } from "react";

interface Message {
  from: string;
  text: string;
  time: string;
  self: boolean;
}

const riyaReplies = [
  "That makes sense! 🤔",
  "Oh nice, I didn't know that!",
  "Let me check my notes real quick",
  "Can we go over that formula again?",
  "Yeah I got the same answer! 😊",
  "Haha, this chapter is tough 😅",
  "Thanks for explaining! 🙌",
  "Let's take a break after this?",
];

const initialMessages: Message[] = [
  { from: "Riya", text: "Hey, did you get Q5 in the quiz?", time: "2:14 PM", self: false },
  { from: "You", text: "Yeah! It's Ampere. The SI unit of current 😄", time: "2:15 PM", self: true },
  { from: "Riya", text: "Thanks! Let's do Chapter 4 next?", time: "2:16 PM", self: false },
];

const getTimeNow = () =>
  new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

const ChatBox = () => {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const sendMessage = () => {
    if (!input.trim()) return;
    const userMsg: Message = { from: "You", text: input.trim(), time: getTimeNow(), self: true };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    // Simulate Riya replying
    setTimeout(() => {
      const reply = riyaReplies[Math.floor(Math.random() * riyaReplies.length)];
      setMessages((prev) => [
        ...prev,
        { from: "Riya", text: reply, time: getTimeNow(), self: false },
      ]);
    }, 800 + Math.random() * 1200);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="bg-card rounded-xl border border-border p-5 flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display font-semibold text-foreground">Chat</h2>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
          <span className="text-xs text-muted-foreground">Riya is online</span>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 space-y-3 mb-4 max-h-48 overflow-y-auto">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.self ? "justify-end" : "justify-start"}`}>
            <div
              className={`max-w-[80%] px-3 py-2 rounded-xl text-sm ${
                msg.self
                  ? "bg-primary/15 text-foreground rounded-br-sm"
                  : "bg-secondary text-foreground rounded-bl-sm"
              }`}
            >
              <p>{msg.text}</p>
              <p className="text-[10px] text-muted-foreground mt-1">{msg.time}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type a message..."
          className="flex-1 bg-secondary border border-border rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary/50"
        />
        <button
          onClick={sendMessage}
          className="w-9 h-9 rounded-lg bg-primary text-primary-foreground flex items-center justify-center hover:opacity-90 transition-opacity"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default ChatBox;
