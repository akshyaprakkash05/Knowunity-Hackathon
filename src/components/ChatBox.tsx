import { Send } from "lucide-react";
import { useState } from "react";

const messages = [
  { from: "Riya", text: "Hey, did you get Q5 in the quiz?", time: "2:14 PM", self: false },
  { from: "You", text: "Yeah! It's Ampere. The SI unit of current 😄", time: "2:15 PM", self: true },
  { from: "Riya", text: "Thanks! Let's do Chapter 4 next?", time: "2:16 PM", self: false },
];

const ChatBox = () => {
  const [input, setInput] = useState("");

  return (
    <div className="bg-card rounded-xl border border-border p-5 flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display font-semibold text-foreground">Chat</h2>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-success" />
          <span className="text-xs text-muted-foreground">Riya is online</span>
        </div>
      </div>

      <div className="flex-1 space-y-3 mb-4 max-h-48 overflow-y-auto">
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
          placeholder="Type a message..."
          className="flex-1 bg-secondary border border-border rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary/50"
        />
        <button className="w-9 h-9 rounded-lg bg-primary text-primary-foreground flex items-center justify-center hover:opacity-90 transition-opacity">
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default ChatBox;
