import { useState } from "react";
import { Shuffle } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useLanguage } from "../hooks/useLanguage";
import { DIFF_BADGE } from "../utils";
import type { Tip } from "../types";

interface TrickRandomizerProps {
  tips: Tip[];
  tag?: string;
  onPick: (tip: Tip | null) => void;
}

export function TrickRandomizer({ tips, tag, onPick }: TrickRandomizerProps) {
  const { t } = useLanguage();
  
  const getTranslatedTag = (tagKey: string) => {
    return (t.tags as any)[tagKey] || tagKey;
  };
  
  const getTranslatedDifficulty = (difficulty: string) => {
    return (t.difficulties as any)[difficulty] || difficulty;
  };
  const [current, setCurrent] = useState<Tip | null>(null);
  const [spinning, setSpinning] = useState(false);

  function spin() {
    if (!tips.length) return;
    setSpinning(true);
    const pool = tips.filter((tip) => (tag ? tip.tags.includes(tag) : true));
    if (!pool.length) return setSpinning(false);

    let count = 0;
    const max = 18 + Math.floor(Math.random() * 10);
    const interval = setInterval(() => {
      const pick = pool[Math.floor(Math.random() * pool.length)];
      setCurrent(pick);
      count++;
      if (count > max) {
        clearInterval(interval);
        setSpinning(false);
        onPick(pick);
      }
    }, 80);
  }

  return (
    <Card className="border-pink-500/20 bg-slate-800/80 backdrop-blur-md shadow-lg shadow-pink-500/10">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl">
          <Shuffle className="h-5 w-5" />
          {t.randomizer.title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="rounded-2xl border border-pink-400/30 bg-slate-900/70 p-4">
          <div className="flex items-start justify-between gap-3">
            <div className="max-w-[70%]">
              <div className="text-xs text-gray-400">{t.randomizer.result}</div>
              <div className="mt-1 text-lg font-semibold leading-snug">
                {current ? current.text : t.randomizer.placeholder}
              </div>
              {current && (
                <div className="mt-2 flex flex-wrap gap-2">
                  <Badge className={DIFF_BADGE[current.difficulty]}>{getTranslatedDifficulty(current.difficulty)}</Badge>
                  {current.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="border-pink-400/50 text-pink-300 bg-pink-500/10">
                      #{getTranslatedTag(tag)}
                    </Badge>
                  ))}
                </div>
              )}
            </div>
            <Button onClick={spin} disabled={spinning}>
              <Shuffle className="mr-1 h-4 w-4" /> 
              {spinning ? t.randomizer.spinning : t.randomizer.spin}
            </Button>
          </div>
        </div>
        <p className="mt-2 text-xs text-gray-400">{t.randomizer.footer}</p>
      </CardContent>
    </Card>
  );
}