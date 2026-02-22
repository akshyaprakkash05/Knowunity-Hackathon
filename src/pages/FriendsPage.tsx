import Sidebar from "@/components/Sidebar";
import { UserPlus, Search } from "lucide-react";
import { useState } from "react";

const friends = [
  { name: "Riya", status: "Online", avatar: "R", color: "bg-warning/20 text-warning", studying: "Physics Ch.3" },
  { name: "Arjun", status: "Away", avatar: "A", color: "bg-primary/20 text-primary", studying: "Math" },
  { name: "Priya", status: "Offline", avatar: "P", color: "bg-success/20 text-success", studying: null },
  { name: "Dev", status: "Online", avatar: "D", color: "bg-destructive/20 text-destructive", studying: "Chemistry" },
];

const statusColor: Record<string, string> = { Online: "bg-success", Away: "bg-warning", Offline: "bg-border" };

const FriendsPage = () => {
  const [search, setSearch] = useState("");
  const filtered = friends.filter((f) => f.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <main className="flex-1 p-6 overflow-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-display font-bold text-foreground">Friends</h1>
            <p className="text-sm text-muted-foreground mt-1">{friends.filter((f) => f.status === "Online").length} friends online</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity">
            <UserPlus className="w-4 h-4" /> Add Friend
          </button>
        </div>

        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search friends..."
            className="w-full bg-secondary border border-border rounded-lg pl-10 pr-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary/50"
          />
        </div>

        <div className="space-y-3">
          {filtered.map((friend) => (
            <div key={friend.name} className="bg-card rounded-xl border border-border p-4 flex items-center gap-4 hover:border-primary/20 transition-colors cursor-pointer">
              <div className={`w-10 h-10 rounded-full ${friend.color} flex items-center justify-center text-sm font-bold`}>
                {friend.avatar}
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">{friend.name}</p>
                <div className="flex items-center gap-1.5">
                  <span className={`w-2 h-2 rounded-full ${statusColor[friend.status]}`} />
                  <span className="text-xs text-muted-foreground">{friend.status}</span>
                  {friend.studying && <span className="text-xs text-muted-foreground">· Studying {friend.studying}</span>}
                </div>
              </div>
              <button className="text-xs px-3 py-1.5 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors">
                Study Together
              </button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default FriendsPage;
