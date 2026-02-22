import Sidebar from "@/components/Sidebar";
import { Send, Paperclip, Smile } from "lucide-react";
import { useState, useRef, useEffect } from "react";

interface Message {
  from: string;
  text: string;
  time: string;
  self: boolean;
}

const initialMessages: Message[] = [
  { from: "Riya", text: "Hey! Ready for the study session?", time: "2:10 PM", self: false },
  { from: "You", text: "Yeah! Let's start with Physics chapter 3", time: "2:11 PM", self: true },
  { from: "Riya", text: "Cool, I already uploaded my notes to the board", time: "2:12 PM", self: false },
  { from: "You", text: "Nice! I saw them. The force diagrams are really clear 👍", time: "2:13 PM", self: true },
  { from: "Riya", text: "Hey, did you get Q5 in the quiz?", time: "2:14 PM", self: false },
  { from: "You", text: "Yeah! It's Ampere. The SI unit of current 😄", time: "2:15 PM", self: true },
  { from: "Riya", text: "Thanks! Let's do Chapter 4 next?", time: "2:16 PM", self: false },
];

const ChatPage = () => {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = () => {
    if (!input.trim()) return;
    const now = new Date();
    const time = now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
    setMessages((prev) => [...prev, { from: "You", text: input, time, self: true }]);
    setInput("");

    // Simulated reply
    setTimeout(() => {
      const replies = [
        "That makes sense! 📝",
        "Let me check my notes...",
        "Good point! I'll add that to the board",
        "Can you explain that part again?",
        "Okay, let's move to the next topic!",
      ];
      const reply = replies[Math.floor(Math.random() * replies.length)];
      const replyTime = new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
      setMessages((prev) => [...prev, { from: "Riya", text: reply, time: replyTime, self: false }]);
    }, 1500);
  };

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <main className="flex-1 flex flex-col h-screen">
        {/* Header */}
        <div className="p-4 border-b border-border flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-warning/20 flex items-center justify-center text-sm font-bold text-warning">R</div>
            <div>
              <p className="text-sm font-semibold text-foreground">Riya</p>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-success" />
                <span className="text-xs text-muted-foreground">Online</span>
              </div>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.self ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-[70%] px-4 py-2.5 rounded-xl text-sm ${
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
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div className="p-4 border-t border-border">
          <div className="flex items-center gap-2">
            <button className="w-9 h-9 rounded-lg bg-secondary border border-border flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors">
              <Paperclip className="w-4 h-4" />
            </button>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              placeholder="Type a message..."
              className="flex-1 bg-secondary border border-border rounded-lg px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary/50"
            />
            <button className="w-9 h-9 rounded-lg bg-secondary border border-border flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors">
              <Smile className="w-4 h-4" />
            </button>
            <button
              onClick={sendMessage}
              className="w-9 h-9 rounded-lg bg-primary text-primary-foreground flex items-center justify-center hover:opacity-90 transition-opacity"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ChatPage;
