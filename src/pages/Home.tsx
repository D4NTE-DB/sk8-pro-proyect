import { useMemo, useState } from "react";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useLanguage } from "../hooks/useLanguage";
import { useLocalStorage, uid } from "../utils";
import { getSeedTips, getSeedObjectives } from "../data/seedData";
import { Background } from "../components/Background";
import { Header } from "../components/Header";
import { DailyObjective } from "../components/DailyObjective";
import { TipsSection } from "../components/TipsSection";
import { ObjectivesList } from "../components/ObjectivesList";
import { SessionTimer } from "../components/SessionTimer";
import { TrickRandomizer } from "../components/TrickRandomizer";
import { SessionsChart } from "../components/SessionsChart";
import { HelpSection } from "../components/HelpSection";
import { Footer } from "../components/Footer";
import { SkateboardCard } from "../components/SkateboardCard";
import type { Tip, Objective, Difficulty } from "../types";

export default function Home() {
  const { t, language } = useLanguage();
  
  // Data - check if we need to update seed data based on language
  const [tips, setTips] = useLocalStorage<Tip[]>(`skate:tips:${language}`, getSeedTips(language));
  const [objectives, setObjectives] = useLocalStorage<Objective[]>(
    `skate:objectives:${language}`,
    getSeedObjectives(language),
  );
  const [dailyId, setDailyId] = useLocalStorage<string | null>(
    "skate:dailyObjectiveId",
    objectives[0]?.id ?? null,
  );
  const [sessionsByDate, setSessionsByDate] = useLocalStorage<Record<string, number>>(
    "skate:sessions",
    {},
  );
  const [streak, setStreak] = useLocalStorage<number>("skate:streak", 0);

  // UI controls
  const [query, setQuery] = useState("");
  const [tagFilter, setTagFilter] = useState<string | "all">("all");
  const [diffFilter, setDiffFilter] = useState<Difficulty | "all">("all");
  const [compact, setCompact] = useState(false);

  const todayKey = new Date().toISOString().slice(0, 10);

  // Derived
  const filteredTips = useMemo(() => {
    return tips.filter((t) => {
      if (tagFilter !== "all" && !t.tags.includes(tagFilter)) return false;
      if (diffFilter !== "all" && t.difficulty !== diffFilter) return false;
      if (query && !t.text.toLowerCase().includes(query.toLowerCase())) return false;
      return true;
    });
  }, [tips, tagFilter, diffFilter, query]);

  const completedCount = objectives.filter((o) => o.done).length;
  const progressPct = objectives.length ? Math.round((completedCount / objectives.length) * 100) : 0;

  const daily = objectives.find((o) => o.id === dailyId) ?? null;

  // Handlers
  function addObjective(data: Partial<Objective>) {
    const next: Objective = {
      id: uid(),
      title: data.title?.trim() || t.objectives.untitled,
      description: data.description?.trim(),
      due: data.due || new Date().toISOString().slice(0, 10),
      done: false,
      tags: data.tags && data.tags.length ? data.tags : ["flatground"],
      difficulty: (data.difficulty as Difficulty) || "facil",
    };
    setObjectives((prev) => [next, ...prev]);
  }

  function toggleObjective(id: string) {
    setObjectives((prev) => {
      const next = prev.map((o) => (o.id === id ? { ...o, done: !o.done } : o));
      // If daily toggled to done, update streak
      const wasDaily = id === dailyId;
      const now = next.find((o) => o.id === id)?.done;
      if (wasDaily && now) {
        // increment today's sessions as a reward
        setSessionsByDate((s) => ({ ...s, [todayKey]: (s[todayKey] ?? 0) + 1 }));
        // streak logic: simplistic — if last completion was yesterday we keep it going.
        // For now just +1 when daily completed each day; reset handled manually if skipped.
        setStreak((n) => n + 1);
      }
      return next;
    });
  }

  function removeObjective(id: string) {
    setObjectives((prev) => prev.filter((o) => o.id !== id));
    if (id === dailyId) setDailyId(null);
  }

  function addTip(text: string, difficulty: Difficulty, tags: string[]) {
    setTips((prev) => [{ id: uid(), text, difficulty, tags }, ...prev]);
  }

  function logSession() {
    setSessionsByDate((s) => ({ ...s, [todayKey]: (s[todayKey] ?? 0) + 1 }));
  }

  return (
    <TooltipProvider>
      <div className="min-h-screen text-gray-100 selection:bg-lime-400/30">
        <Background />
        
        <Header 
          streak={streak} 
          compact={compact} 
          setCompact={setCompact} 
        />

        <main className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 pb-24 pt-6 md:grid-cols-3">
          {/* Left column */}
          <section className="md:col-span-2 flex flex-col gap-6">
            <DailyObjective
              objectives={objectives}
              dailyId={dailyId}
              setDailyId={setDailyId}
              daily={daily}
              toggleObjective={toggleObjective}
              logSession={logSession}
              completedCount={completedCount}
              progressPct={progressPct}
            />

            <TipsSection
              tips={tips}
              filteredTips={filteredTips}
              compact={compact}
              query={query}
              setQuery={setQuery}
              tagFilter={tagFilter}
              setTagFilter={setTagFilter}
              diffFilter={diffFilter}
              setDiffFilter={setDiffFilter}
              addTip={addTip}
            />

            <ObjectivesList
              objectives={objectives}
              toggleObjective={toggleObjective}
              removeObjective={removeObjective}
              setDailyId={setDailyId}
              addObjective={addObjective}
            />
          </section>

          {/* Right column */}
          <section className="flex flex-col gap-6">
            <SessionTimer logSession={logSession} />

            <SkateboardCard />

            <TrickRandomizer 
              tips={tips} 
              tag={tagFilter === "all" ? undefined : tagFilter} 
              onPick={(tip) => {
                if (!tip) return;
                // Add a quick objective from random pick
                addObjective({ title: tip.text, tags: tip.tags, difficulty: tip.difficulty });
              }} 
            />

            <SessionsChart sessionsByDate={sessionsByDate} />

            <HelpSection />
          </section>
        </main>

        <Footer />
      </div>
    </TooltipProvider>
  );
}