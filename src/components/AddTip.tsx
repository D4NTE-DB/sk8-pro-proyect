import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from "@/components/ui/select";
import { useLanguage } from "../hooks/useLanguage";
import { ALL_TAGS } from "../utils";
import type { Difficulty } from "../types";

interface AddTipProps {
  onAdd: (text: string, difficulty: Difficulty, tags: string[]) => void;
}

export function AddTip({ onAdd }: AddTipProps) {
  const { t } = useLanguage();
  
  const getTranslatedTag = (tagKey: string) => {
    return (t.tags as any)[tagKey] || tagKey;
  };
  const [text, setText] = useState("");
  const [difficulty, setDifficulty] = useState<Difficulty>("facil");
  const [selectedTags, setSelectedTags] = useState<string[]>(["warmup"]);

  function toggleTag(tag: string) {
    setSelectedTags((prev) => (prev.includes(tag) ? prev.filter((x) => x !== tag) : [...prev, tag]));
  }

  function submit() {
    if (!text.trim()) return;
    onAdd(text, difficulty, selectedTags);
    setText("");
    setSelectedTags(["warmup"]);
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-col gap-2 sm:flex-row">
        <Input 
          value={text} 
          onChange={(e) => setText(e.target.value)} 
          placeholder={t.tips.addTipPlaceholder} 
          className="flex-1"
        />
        <Select value={difficulty} onValueChange={(v) => setDifficulty(v as Difficulty)}>
          <SelectTrigger className="sm:w-32">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="facil">{t.difficulties.facil}</SelectItem>
            <SelectItem value="medio">{t.difficulties.medio}</SelectItem>
            <SelectItem value="dificil">{t.difficulties.dificil}</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {ALL_TAGS.map((tag) => (
          <button
            key={tag}
            onClick={() => toggleTag(tag)}
            className={`rounded-full border px-3 py-1 text-xs transition-colors ${
              selectedTags.includes(tag)
                ? "border-lime-400 bg-lime-500/20 text-lime-200"
                : "border-gray-500/70 text-gray-300 hover:border-gray-400"
            }`}
          >
            #{getTranslatedTag(tag)}
          </button>
        ))}
        <Button onClick={submit} className="ml-auto">
          <Plus className="mr-1 h-4 w-4" /> {t.tips.addTip}
        </Button>
      </div>
    </div>
  );
}