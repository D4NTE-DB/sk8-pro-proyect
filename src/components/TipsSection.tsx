// import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Layers, Search } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from "@/components/ui/select";
import { useLanguage } from "../hooks/useLanguage";
import { AddTip } from "./AddTip";
import { DIFF_BADGE, ALL_TAGS } from "../utils";
import type { Tip, Difficulty } from "../types";

interface TipsSectionProps {
  tips: Tip[];
  filteredTips: Tip[];
  compact: boolean;
  query: string;
  setQuery: (query: string) => void;
  tagFilter: string | "all";
  setTagFilter: (filter: string | "all") => void;
  diffFilter: Difficulty | "all";
  setDiffFilter: (filter: Difficulty | "all") => void;
  addTip: (text: string, difficulty: Difficulty, tags: string[]) => void;
}

export function TipsSection({ 
  filteredTips, 
  compact, 
  query, 
  setQuery, 
  tagFilter, 
  setTagFilter, 
  diffFilter, 
  setDiffFilter, 
  addTip 
}: TipsSectionProps) {
  const { t } = useLanguage();
  
  const getTranslatedTag = (tagKey: string) => {
    return (t.tags as any)[tagKey] || tagKey;
  };
  
  const getTranslatedDifficulty = (difficulty: string) => {
    return (t.difficulties as any)[difficulty] || difficulty;
  };

  return (
    <Card className="border-emerald-500/20 bg-slate-800/80 backdrop-blur-md shadow-lg shadow-emerald-500/10">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl mb-4">
          <Layers className="h-5 w-5" />
          {t.tips.title}
        </CardTitle>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-2 top-2.5 h-4 w-4 text-gray-400" />
            <Input
              className="pl-8"
              placeholder={t.tips.searchPlaceholder}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            <Select value={tagFilter} onValueChange={(v) => setTagFilter(v)}>
              <SelectTrigger className="w-36">
                <SelectValue placeholder={(t.placeholders as any).selectTag} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t.tips.allTags}</SelectItem>
                {ALL_TAGS.map((tag) => (
                  <SelectItem key={tag} value={tag}>{getTranslatedTag(tag)}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={diffFilter} onValueChange={(v) => setDiffFilter(v as Difficulty | "all")}>
              <SelectTrigger className="w-28">
                <SelectValue placeholder={(t.placeholders as any).selectDiff} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t.tips.allDifficulties}</SelectItem>
                <SelectItem value="facil">{t.difficulties.facil}</SelectItem>
                <SelectItem value="medio">{t.difficulties.medio}</SelectItem>
                <SelectItem value="dificil">{t.difficulties.dificil}</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className={`grid gap-3 ${compact ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3"}`}>
          <AnimatePresence>
            {filteredTips.map((tip) => (
              <motion.div
                key={tip.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                <div className="group relative overflow-hidden rounded-2xl border border-emerald-400/30 bg-slate-900/70 p-3 hover:border-emerald-400/50 transition-colors">
                  <div 
                    className="absolute -right-10 -top-10 h-24 w-24 rounded-full opacity-20 blur-xl"
                    style={{ 
                      background: tip.difficulty === "dificil" ? "#fb7185" : 
                                 tip.difficulty === "medio" ? "#f59e0b" : "#34d399" 
                    }}
                  />
                  <div className="flex items-start gap-2">
                    <Badge className={DIFF_BADGE[tip.difficulty]}>{getTranslatedDifficulty(tip.difficulty)}</Badge>
                    <div className="flex flex-wrap gap-2">
                      {tip.tags.map((tag) => (
                        <Badge key={tag} variant="outline" className="border-emerald-400/50 text-emerald-300 bg-emerald-500/10">
                          #{getTranslatedTag(tag)}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-gray-200">{tip.text}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Add Tip */}
        <div className="mt-4 rounded-2xl border border-emerald-400/30 bg-slate-900/50 p-3">
          <AddTip onAdd={addTip} />
        </div>
      </CardContent>
    </Card>
  );
}