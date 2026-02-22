import Sidebar from "@/components/Sidebar";
import { Plus, FileText, Image, StickyNote, Search, Upload, MoreHorizontal, X, Edit3, Trash2, Share2 } from "lucide-react";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

const initialNotes = [
  { id: 1, title: "Physics Ch.3 Notes", author: "You", color: "bg-primary/10 border-primary/20", time: "2m ago", icon: FileText, preview: "Newton's laws of motion, force diagrams, and equilibrium concepts...", content: "# Newton's Laws of Motion\n\n**First Law (Inertia):** An object at rest stays at rest, and an object in motion stays in motion unless acted upon by an external force.\n\n**Second Law:** F = ma — Force equals mass times acceleration.\n\n**Third Law:** For every action, there is an equal and opposite reaction.\n\n## Force Diagrams\n- Normal force (N) acts perpendicular to surface\n- Friction (f) opposes motion\n- Weight (W = mg) acts downward\n\n## Equilibrium\nΣF = 0 when object is in equilibrium (static or dynamic)." },
  { id: 2, title: "Math Formulas", author: "Riya", color: "bg-warning/10 border-warning/20", time: "15m ago", icon: StickyNote, preview: "Quadratic formula, integration rules, trigonometric identities...", content: "# Key Math Formulas\n\n**Quadratic Formula:**\nx = (-b ± √(b²-4ac)) / 2a\n\n**Integration Rules:**\n- ∫xⁿ dx = xⁿ⁺¹/(n+1) + C\n- ∫eˣ dx = eˣ + C\n- ∫1/x dx = ln|x| + C\n\n**Trigonometric Identities:**\n- sin²θ + cos²θ = 1\n- tan θ = sin θ / cos θ\n- sin 2θ = 2 sin θ cos θ" },
  { id: 3, title: "Bio Diagram", author: "You", color: "bg-success/10 border-success/20", time: "1h ago", icon: Image, preview: "Cell structure diagram with labeled organelles...", content: "# Cell Structure\n\n**Nucleus:** Contains DNA, controls cell activities\n**Mitochondria:** Powerhouse of the cell, produces ATP\n**Ribosome:** Protein synthesis\n**Endoplasmic Reticulum:** Transport network\n- Rough ER: Has ribosomes, makes proteins\n- Smooth ER: Lipid synthesis\n**Golgi Apparatus:** Packages and ships proteins\n**Cell Membrane:** Selectively permeable barrier\n**Cytoplasm:** Gel-like fluid filling the cell" },
  { id: 4, title: "Chemistry Reactions", author: "Riya", color: "bg-primary/10 border-primary/20", time: "2h ago", icon: FileText, preview: "Balancing chemical equations, redox reactions...", content: "# Chemical Reactions\n\n**Balancing Equations:**\nReactants → Products\nAtoms must be equal on both sides.\n\n**Types of Reactions:**\n1. Synthesis: A + B → AB\n2. Decomposition: AB → A + B\n3. Single replacement: A + BC → AC + B\n4. Double replacement: AB + CD → AD + CB\n5. Combustion: CxHy + O₂ → CO₂ + H₂O\n\n**Redox Reactions:**\n- Oxidation = loss of electrons\n- Reduction = gain of electrons\n- OIL RIG mnemonic" },
  { id: 5, title: "History Timeline", author: "You", color: "bg-warning/10 border-warning/20", time: "3h ago", icon: StickyNote, preview: "World War II key events and dates...", content: "# World War II Timeline\n\n**1939:** Germany invades Poland — WWII begins\n**1940:** Battle of Britain, Fall of France\n**1941:** Pearl Harbor — US enters war\n**1942:** Battle of Midway, Stalingrad begins\n**1943:** Italy surrenders, Stalingrad ends\n**1944:** D-Day (June 6) — Allied invasion of Normandy\n**1945:** \n- April: Hitler dies\n- May 8: V-E Day (Victory in Europe)\n- Aug 6 & 9: Atomic bombs on Hiroshima & Nagasaki\n- Sept 2: V-J Day — War ends" },
];

const BoardPage = () => {
  const [search, setSearch] = useState("");
  const [selectedNote, setSelectedNote] = useState<typeof initialNotes[0] | null>(null);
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
              onClick={() => setSelectedNote(note)}
              className={`p-4 rounded-xl border ${note.color} hover:opacity-80 cursor-pointer transition-all hover:scale-[1.02]`}
            >
              <div className="flex items-start justify-between mb-3">
                <note.icon className="w-5 h-5 text-muted-foreground" />
                <button className="text-muted-foreground hover:text-foreground" onClick={(e) => e.stopPropagation()}>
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

        <Dialog open={!!selectedNote} onOpenChange={(open) => !open && setSelectedNote(null)}>
          <DialogContent className="max-w-2xl bg-card border-border max-h-[80vh] overflow-hidden flex flex-col">
            <DialogHeader>
              <div className="flex items-center gap-3">
                {selectedNote && <selectedNote.icon className="w-5 h-5 text-primary" />}
                <DialogTitle className="font-display text-foreground">{selectedNote?.title}</DialogTitle>
              </div>
              <div className="flex items-center gap-3 pt-1">
                <span className="text-xs text-muted-foreground">by {selectedNote?.author}</span>
                <span className="text-xs text-muted-foreground">· {selectedNote?.time}</span>
              </div>
            </DialogHeader>
            <div className="flex gap-2 py-2 border-b border-border">
              <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors">
                <Edit3 className="w-3.5 h-3.5" /> Edit
              </button>
              <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors">
                <Share2 className="w-3.5 h-3.5" /> Share
              </button>
              <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs text-destructive hover:bg-destructive/10 transition-colors">
                <Trash2 className="w-3.5 h-3.5" /> Delete
              </button>
            </div>
            <div className="overflow-y-auto flex-1 py-4 prose-sm">
              {selectedNote?.content.split("\n").map((line, i) => {
                if (line.startsWith("# ")) return <h2 key={i} className="text-lg font-display font-bold text-foreground mb-3">{line.slice(2)}</h2>;
                if (line.startsWith("## ")) return <h3 key={i} className="text-sm font-display font-semibold text-foreground mt-4 mb-2">{line.slice(3)}</h3>;
                if (line.startsWith("**") && line.endsWith("**")) return <p key={i} className="text-sm font-semibold text-foreground mb-1">{line.slice(2, -2)}</p>;
                if (line.startsWith("- ")) return <li key={i} className="text-sm text-muted-foreground ml-4 mb-1 list-disc">{line.slice(2)}</li>;
                if (line.match(/^\d+\./)) return <li key={i} className="text-sm text-muted-foreground ml-4 mb-1 list-decimal">{line.replace(/^\d+\.\s*/, "")}</li>;
                if (line.trim() === "") return <div key={i} className="h-2" />;
                return <p key={i} className="text-sm text-muted-foreground mb-1">{line}</p>;
              })}
            </div>
          </DialogContent>
        </Dialog>
      </main>
    </div>
  );
};

export default BoardPage;
