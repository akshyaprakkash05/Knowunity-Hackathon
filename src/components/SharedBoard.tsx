import { Plus, FileText, Image, StickyNote, X } from "lucide-react";
import { useState } from "react";

interface Note {
  title: string;
  author: string;
  color: string;
  time: string;
  icon: typeof FileText;
}

const initialNotes: Note[] = [
  { title: "Physics Ch.3 Notes", author: "You", color: "bg-primary/10 border-primary/20", time: "2m ago", icon: FileText },
  { title: "Math Formulas", author: "Riya", color: "bg-warning/10 border-warning/20", time: "15m ago", icon: StickyNote },
  { title: "Bio Diagram", author: "You", color: "bg-success/10 border-success/20", time: "1h ago", icon: Image },
];

const colorOptions = [
  { label: "Teal", value: "bg-primary/10 border-primary/20" },
  { label: "Yellow", value: "bg-warning/10 border-warning/20" },
  { label: "Green", value: "bg-success/10 border-success/20" },
];

const SharedBoard = () => {
  const [notes, setNotes] = useState<Note[]>(initialNotes);
  const [showAdd, setShowAdd] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [selectedColor, setSelectedColor] = useState(0);

  const addNote = () => {
    if (!newTitle.trim()) return;
    const note: Note = {
      title: newTitle.trim(),
      author: "You",
      color: colorOptions[selectedColor].value,
      time: "Just now",
      icon: FileText,
    };
    setNotes((prev) => [note, ...prev]);
    setNewTitle("");
    setShowAdd(false);
    setSelectedColor(0);
  };

  const removeNote = (idx: number) => {
    setNotes((prev) => prev.filter((_, i) => i !== idx));
  };

  return (
    <div className="bg-card rounded-xl border border-border p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display font-semibold text-foreground">Shared Board</h2>
        <button
          onClick={() => setShowAdd(!showAdd)}
          className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center hover:bg-primary/20 transition-colors"
        >
          {showAdd ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
        </button>
      </div>
      <p className="text-xs text-muted-foreground mb-4">with Riya · {notes.length} notes shared</p>

      {showAdd && (
        <div className="mb-4 p-3 rounded-lg border border-border bg-secondary space-y-3">
          <input
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addNote()}
            placeholder="Note title..."
            className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary/50"
            autoFocus
          />
          <div className="flex items-center gap-2">
            {colorOptions.map((c, i) => (
              <button
                key={c.label}
                onClick={() => setSelectedColor(i)}
                className={`w-6 h-6 rounded-full border-2 ${c.value} ${
                  selectedColor === i ? "ring-2 ring-primary" : ""
                }`}
              />
            ))}
            <button
              onClick={addNote}
              disabled={!newTitle.trim()}
              className="ml-auto text-xs px-3 py-1.5 rounded-lg bg-primary text-primary-foreground hover:opacity-90 transition-opacity disabled:opacity-40"
            >
              Add
            </button>
          </div>
        </div>
      )}

      <div className="space-y-3 max-h-52 overflow-y-auto">
        {notes.map((note, i) => (
          <div
            key={`${note.title}-${i}`}
            className={`flex items-center gap-3 p-3 rounded-lg border ${note.color} transition-colors hover:opacity-80 cursor-pointer group`}
          >
            <note.icon className="w-4 h-4 text-muted-foreground" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">{note.title}</p>
              <p className="text-xs text-muted-foreground">{note.author} · {note.time}</p>
            </div>
            {note.author === "You" && (
              <button
                onClick={(e) => { e.stopPropagation(); removeNote(i); }}
                className="opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-destructive transition-all"
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default SharedBoard;
