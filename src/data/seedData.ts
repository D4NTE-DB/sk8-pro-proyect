import { uid } from "../utils";
import type { Tip, Objective } from "../types";
import { SEED_TIPS_ES, SEED_OBJECTIVES_ES } from "./seedData.es";

export const SEED_TIPS_EN: Tip[] = [
  {
    id: uid(),
    text: "Warm up with 5 minutes of pushes, carving, and manuals.",
    tags: ["warmup"],
    difficulty: "facil",
  },
  {
    id: uid(),
    text: "Commit to your ollie: snap hard, drag high, land bolts.",
    tags: ["flatground"],
    difficulty: "facil",
  },
  {
    id: uid(),
    text: "Practice pop shove-it in a line: 3 in a row before moving on.",
    tags: ["flatground"],
    difficulty: "medio",
  },
  {
    id: uid(),
    text: "Film one line, review foot placement and shoulders.",
    tags: ["filming"],
    difficulty: "facil",
  },
  {
    id: uid(),
    text: "Kickflip reps: focus on flick up and out, catch with front foot.",
    tags: ["flatground"],
    difficulty: "dificil",
  },
  {
    id: uid(),
    text: "Safety check: tighten hardware, check bushings and kingpin.",
    tags: ["safety", "maintenance"],
    difficulty: "facil",
  },
  {
    id: uid(),
    text: "Ledge session: 15 min noseslides, 15 min 50-50s.",
    tags: ["ledge"],
    difficulty: "medio",
  },
  {
    id: uid(),
    text: "Balance drill: 60s per leg on the board, 3 sets.",
    tags: ["balance"],
    difficulty: "facil",
  },
];

export const SEED_OBJECTIVES_EN: Objective[] = [
  {
    id: uid(),
    title: "Land 10 clean ollies",
    description: "Focus on height and rolling speed",
    due: new Date().toISOString().slice(0, 10),
    done: false,
    tags: ["flatground"],
    difficulty: "facil",
  },
  {
    id: uid(),
    title: "5 kickflip attempts x 3 sets",
    description: "Reset between tries, aim for controlled catch",
    due: new Date().toISOString().slice(0, 10),
    done: false,
    tags: ["flatground"],
    difficulty: "dificil",
  },
  {
    id: uid(),
    title: "15 min balance / manuals",
    description: "Slow speed, core engaged",
    due: new Date().toISOString().slice(0, 10),
    done: false,
    tags: ["balance"],
    difficulty: "medio",
  },
  {
    id: uid(),
    title: "Clean bearings",
    description: "Wipe, lube, re-seat shields",
    due: new Date().toISOString().slice(0, 10),
    done: false,
    tags: ["maintenance"],
    difficulty: "facil",
  },
];

export function getSeedTips(language: string): Tip[] {
  return language === 'es' ? SEED_TIPS_ES : SEED_TIPS_EN;
}

export function getSeedObjectives(language: string): Objective[] {
  return language === 'es' ? SEED_OBJECTIVES_ES : SEED_OBJECTIVES_EN;
}