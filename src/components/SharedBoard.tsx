import { Plus, FileText, Image, StickyNote } from "lucide-react";

const notes = [
  { title: "Physics Ch.3 Notes", author: "You", color: "bg-primary/10 border-primary/20", time: "2m ago", icon: FileText },
  { title: "Math Formulas", author: "Riya", color: "bg-warning/10 border-warning/20", time: "15m ago", icon: StickyNote },
  { title: "Bio Diagram", author: "You", color: "bg-success/10 border-success/20", time: "1h ago", icon: Image },
];

const SharedBoard = () => {
  return (
    <div className="bg-card rounded-xl border border-border p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display font-semibold text-foreground">Shared Board</h2>
        <button className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center hover:bg-primary/20 transition-colors">
          <Plus className="w-4 h-4" />
        </button>
      </div>
      <p className="text-xs text-muted-foreground mb-4">with Riya · 6 notes shared</p>
      <div className="space-y-3">
        {notes.map((note) => (
          <div
            key={note.title}
            className={`flex items-center gap-3 p-3 rounded-lg border ${note.color} transition-colors hover:opacity-80 cursor-pointer`}
          >
            <note.icon className="w-4 h-4 text-muted-foreground" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">{note.title}</p>
              <p className="text-xs text-muted-foreground">{note.author} · {note.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SharedBoard;
