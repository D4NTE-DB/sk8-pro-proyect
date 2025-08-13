import { Target, Check, Calendar, ListChecks } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from "@/components/ui/select";
import { Tooltip as ShadTooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { useLanguage } from "../hooks/useLanguage";
import { DIFF_BADGE } from "../utils";
import type { Objective } from "../types";

interface DailyObjectiveProps {
  objectives: Objective[];
  dailyId: string | null;
  setDailyId: (id: string | null) => void;
  daily: Objective | null;
  toggleObjective: (id: string) => void;
  logSession: () => void;
  completedCount: number;
  progressPct: number;
}

export function DailyObjective({ 
  objectives, 
  dailyId, 
  setDailyId, 
  daily, 
  toggleObjective, 
  logSession,
  completedCount,
  progressPct
}: DailyObjectiveProps) {
  const { t } = useLanguage();
  
  const getTranslatedTag = (tagKey: string) => {
    return (t.tags as any)[tagKey] || tagKey;
  };
  
  const getTranslatedDifficulty = (difficulty: string) => {
    return (t.difficulties as any)[difficulty] || difficulty;
  };

  return (
    <Card className="border-emerald-500/20 bg-slate-800/80 backdrop-blur-md shadow-lg shadow-emerald-500/10"
    style={{
      backgroundImage: 'url(/background-card-image.png)',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat'
    }}
    >
      <CardHeader>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <CardTitle className="flex items-center gap-2 text-xl">
            <Target className="h-5 w-5" />
            {t.dailyObjective.title}
          </CardTitle>
          <Select value={dailyId ?? undefined} onValueChange={setDailyId}>
            <SelectTrigger className="w-full sm:w-56">
              <SelectValue placeholder={t.dailyObjective.placeholder} />
            </SelectTrigger>
            <SelectContent>
              {objectives.map((o) => (
                <SelectItem key={o.id} value={o.id}>
                  {o.title}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent>
        {daily ? (
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <Badge className={DIFF_BADGE[daily.difficulty]}>{getTranslatedDifficulty(daily.difficulty)}</Badge>
              <div className="flex flex-wrap gap-2">
                {daily.tags.map((tag) => (
                  <Badge key={tag} variant="outline" className="border-emerald-400/50 text-emerald-300 bg-emerald-500/10">
                    #{getTranslatedTag(tag)}
                  </Badge>
                ))}
              </div>
              <div className="ml-auto flex items-center gap-2 text-xs text-gray-400">
                <Calendar className="h-4 w-4" />
                {daily.due}
              </div>
            </div>
            <h3 className="text-lg font-semibold">{daily.title}</h3>
            {daily.description && (
              <p className="text-sm text-gray-300/90">{daily.description}</p>
            )}
            <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="flex gap-2">
                <Button 
                  size="sm" 
                  onClick={() => toggleObjective(daily.id)} 
                  variant={daily.done ? "secondary" : "default"}
                >
                  <Check className="mr-1 h-4 w-4" /> 
                  {daily.done ? t.dailyObjective.markUndone : t.dailyObjective.markDone}
                </Button>
                <ShadTooltip>
                  <TooltipTrigger asChild>
                    <Button size="sm" variant="outline" onClick={logSession}>
                      <ListChecks className="mr-1 h-4 w-4" /> {t.dailyObjective.logSession}
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>{t.dailyObjective.logSessionTooltip}</TooltipContent>
                </ShadTooltip>
              </div>
              <div className="sm:ml-auto w-full sm:w-40">
                <Progress value={progressPct} />
                <p className="mt-1 text-xs text-gray-400">
                  {completedCount}/{objectives.length} {t.dailyObjective.completed}
                </p>
              </div>
            </div>
          </div>
        ) : (
          <p className="text-sm text-gray-400">{t.dailyObjective.selectMessage}</p>
        )}
      </CardContent>
    </Card>
  );
}