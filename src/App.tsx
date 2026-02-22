import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import BoardPage from "./pages/BoardPage";
import QuizPage from "./pages/QuizPage";
import QuizLobbyPage from "./pages/QuizLobbyPage";
import MoodPage from "./pages/MoodPage";
import ChatPage from "./pages/ChatPage";
import FriendsPage from "./pages/FriendsPage";
import StreaksPage from "./pages/StreaksPage";
import PlannerPage from "./pages/PlannerPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/board" element={<BoardPage />} />
          <Route path="/quiz/lobby" element={<QuizLobbyPage />} />
          <Route path="/quiz" element={<QuizPage />} />
          <Route path="/streaks" element={<StreaksPage />} />
          <Route path="/planner" element={<PlannerPage />} />
          <Route path="/mood" element={<MoodPage />} />
          <Route path="/chat" element={<ChatPage />} />
          <Route path="/friends" element={<FriendsPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
