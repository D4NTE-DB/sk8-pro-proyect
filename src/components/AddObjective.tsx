import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from "@/components/ui/select";
import { useLanguage } from "../hooks/useLanguage";
import { ALL_TAGS } from "../utils";
import type { Difficulty, Objective } from "../types";

interface AddObjectiveProps {
  onAdd: (data: Partial<Objective>) => void;
}

export function AddObjective({ onAdd }: AddObjectiveProps) {
  const { t } = useLanguage();
  
  const getTranslatedTag = (tagKey: string) => {
    return (t.tags as any)[tagKey] || tagKey;
  };
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [due, setDue] = useState<string>(new Date().toISOString().slice(0, 10));
  const [difficulty, setDifficulty] = useState<Difficulty>("facil");
  const [selectedTags, setSelectedTags] = useState<string[]>(["flatground"]);

  function toggleTag(tag: string) {
    setSelectedTags((prev) => (prev.includes(tag) ? prev.filter((x) => x !== tag) : [...prev, tag]));
  }

  function submit() {
    if (!title.trim()) return;
    onAdd({ title, description, due, difficulty, tags: selectedTags });
    setTitle("");
    setDescription("");
    setSelectedTags(["flatground"]);
  }

  return (
    <div className="rounded-2xl border border-emerald-400/30 bg-slate-900/70 p-3">
      <div className="grid gap-3 md:grid-cols-2">
        <div className="space-y-2">
          <label className="text-xs text-gray-400">{t.objectives.addTitle}</label>
          <Input 
            value={title} 
            onChange={(e) => setTitle(e.target.value)} 
            placeholder={t.objectives.addTitlePlaceholder} 
          />
          <label className="text-xs text-gray-400">{t.objectives.addDueDate}</label>
          <Input type="date" value={due} onChange={(e) => setDue(e.target.value)} />
          <label className="text-xs text-gray-400">{t.objectives.addDifficulty}</label>
          <Select value={difficulty} onValueChange={(v) => setDifficulty(v as Difficulty)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="facil">{t.difficulties.facil}</SelectItem>
              <SelectItem value="medio">{t.difficulties.medio}</SelectItem>
              <SelectItem value="dificil">{t.difficulties.dificil}</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <label className="text-xs text-gray-400">{t.objectives.addDescription}</label>
          <Textarea 
            value={description} 
            onChange={(e) => setDescription(e.target.value)} 
            placeholder={t.objectives.addDescriptionPlaceholder} 
            rows={5} 
          />
          <label className="text-xs text-gray-400">{t.objectives.addTags}</label>
          <div className="flex flex-wrap gap-2">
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
          </div>
        </div>
      </div>
      <div className="mt-3 flex justify-end">
        <Button onClick={submit}>
          <Plus className="mr-1 h-4 w-4" /> {t.objectives.addObjective}
        </Button>
      </div>
    </div>
  );
}