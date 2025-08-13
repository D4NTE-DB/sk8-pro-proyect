import { useEffect, useState } from "react";
import type { Difficulty } from "../types";

export const uid = () => Math.random().toString(36).slice(2) + Date.now().toString(36);

export function useLocalStorage<T>(key: string, initial: T) {
  const [state, setState] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch {}
  }, [key, state]);
  return [state, setState] as const;
}

export const DIFF_BADGE: Record<Difficulty, string> = {
  facil: "bg-lime-500 text-black font-semibold",
  medio: "bg-orange-500 text-black font-semibold",
  dificil: "bg-red-500 text-white font-semibold",
};

export const ALL_TAGS = [
  "warmup",
  "flatground",
  "stairs",
  "rail",
  "ledge",
  "balance",
  "switch",
  "fakie",
  "safety",
  "maintenance",
  "filming",
];