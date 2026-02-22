import Sidebar from "@/components/Sidebar";
import { Plus, FileText, Image, StickyNote, Search, Upload, MoreHorizontal } from "lucide-react";
import { useState } from "react";

const initialNotes = [
  { id: 1, title: "Physics Ch.3 Notes", author: "You", color: "bg-primary/10 border-primary/20", time: "2m ago", icon: FileText, preview: "Newton's laws of motion, force diagrams, and equilibrium concepts..." },
  { id: 2, title: "Math Formulas", author: "Riya", color: "bg-warning/10 border-warning/20", time: "15m ago", icon: StickyNote, preview: "Quadratic formula, integration rules, trigonometric identities..." },
  { id: 3, title: "Bio Diagram", author: "You", color: "bg-success/10 border-success/20", time: "1h ago", icon: Image, preview: "Cell structure diagram with labeled organelles..." },
  { id: 4, title: "Chemistry Reactions", author: "Riya", color: "bg-primary/10 border-primary/20", time: "2h ago", icon: FileText, preview: "Balancing chemical equations, redox reactions..." },
  { id: 5, title: "History Timeline", author: "You", color: "bg-warning/10 border-warning/20", time: "3h ago", icon: StickyNote, preview: "World War II key events and dates..." },
];

const BoardPage = () => {
  const [search, setSearch] = useState("");
  const filtered = initialNotes.filter((n) =>
    n.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <main className="flex-1 p-6 overflow-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-display font-bold text-foreground">Shared Board</h1>
            <p className="text-sm text-muted-foreground mt-1">with Riya · {initialNotes.length} notes shared</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity">
            <Plus className="w-4 h-4" /> Add Note
          </button>
        </div>

        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search notes..."
            className="w-full bg-secondary border border-border rounded-lg pl-10 pr-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary/50"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((note) => (
            <div
              key={note.id}
              className={`p-4 rounded-xl border ${note.color} hover:opacity-80 cursor-pointer transition-all hover:scale-[1.02]`}
            >
              <div className="flex items-start justify-between mb-3">
                <note.icon className="w-5 h-5 text-muted-foreground" />
                <button className="text-muted-foreground hover:text-foreground">
                  <MoreHorizontal className="w-4 h-4" />
                </button>
              </div>
              <h3 className="text-sm font-semibold text-foreground mb-1">{note.title}</h3>
              <p className="text-xs text-muted-foreground mb-3 line-clamp-2">{note.preview}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">{note.author}</span>
                <span className="text-xs text-muted-foreground">{note.time}</span>
              </div>
            </div>
          ))}

          <button className="p-4 rounded-xl border border-dashed border-border hover:border-primary/40 flex flex-col items-center justify-center gap-2 text-muted-foreground hover:text-primary transition-colors min-h-[160px]">
            <Upload className="w-6 h-6" />
            <span className="text-xs font-medium">Upload or create note</span>
          </button>
        </div>
      </main>
    </div>
  );
};

export default BoardPage;
