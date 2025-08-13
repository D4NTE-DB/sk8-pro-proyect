import { motion } from "framer-motion";
import { ListChecks, Check, Target, Trash2, Calendar } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useLanguage } from "../hooks/useLanguage";
import { AddObjective } from "./AddObjective";
import { DIFF_BADGE } from "../utils";
import type { Objective } from "../types";

interface ObjectivesListProps {
  objectives: Objective[];
  toggleObjective: (id: string) => void;
  removeObjective: (id: string) => void;
  setDailyId: (id: string) => void;
  addObjective: (data: Partial<Objective>) => void;
}

export function ObjectivesList({ 
  objectives, 
  toggleObjective, 
  removeObjective, 
  setDailyId, 
  addObjective 
}: ObjectivesListProps) {
  const { t } = useLanguage();
  
  const getTranslatedTag = (tagKey: string) => {
    return (t.tags as any)[tagKey] || tagKey;
  };
  
  const getTranslatedDifficulty = (difficulty: string) => {
    return (t.difficulties as any)[difficulty] || difficulty;
  };

  return (
    <Card className="border-emerald-500/20 bg-slate-800/80 backdrop-blur-md shadow-lg shadow-emerald-500/10">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="flex items-center gap-2 text-xl">
          <ListChecks className="h-5 w-5" />
          {t.objectives.title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-3">
          <AddObjective onAdd={addObjective} />
          <div className="grid gap-3 sm:grid-cols-2">
            {objectives.map((objective) => (
              <motion.div key={objective.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>
                <div className="rounded-2xl border border-emerald-400/30 bg-slate-900/70 p-3">
                  <div className="flex items-start gap-3">
                    <button
                      className={`mt-1 h-5 w-5 rounded border ${
                        objective.done ? "bg-emerald-500 border-emerald-400" : "border-zinc-600"
                      }`}
                      onClick={() => toggleObjective(objective.id)}
                      aria-label={objective.done ? t.dailyObjective.markUndone : t.dailyObjective.markDone}
                    >
                      {objective.done && <Check className="mx-auto h-4 w-4 text-emerald-950" />}
                    </button>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge className={DIFF_BADGE[objective.difficulty]}>{getTranslatedDifficulty(objective.difficulty)}</Badge>
                        {objective.tags.map((tag) => (
                          <Badge key={tag} variant="outline" className="border-emerald-400/50 text-emerald-300 bg-emerald-500/10">
                            #{getTranslatedTag(tag)}
                          </Badge>
                        ))}
                        {objective.due && (
                          <span className="ml-auto inline-flex items-center gap-1 text-xs text-gray-400">
                            <Calendar className="h-3.5 w-3.5" />
                            {objective.due}
                          </span>
                        )}
                      </div>
                      <h4 className={`mt-1 font-semibold ${objective.done ? "line-through decoration-emerald-500/70" : ""}`}>
                        {objective.title}
                      </h4>
                      {objective.description && (
                        <p className="text-sm text-gray-300/90">{objective.description}</p>
                      )}
                      <div className="mt-2 flex flex-wrap gap-2">
                        <Button size="sm" variant="outline" onClick={() => setDailyId(objective.id)}>
                          <Target className="mr-1 h-4 w-4" /> {t.objectives.setAsDaily}
                        </Button>
                        <Button size="sm" variant="ghost" onClick={() => removeObjective(objective.id)}>
                          <Trash2 className="mr-1 h-4 w-4" /> {t.objectives.remove}
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}