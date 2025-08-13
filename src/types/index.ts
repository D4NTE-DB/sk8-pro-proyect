export type Difficulty = "facil" | "medio" | "dificil";

export interface Tip {
  id: string;
  text: string;
  tags: string[];
  difficulty: Difficulty;
}

export interface Objective {
  id: string;
  title: string;
  description?: string;
  due?: string; // ISO Date
  done: boolean;
  tags: string[];
  difficulty: Difficulty;
}

export interface SessionPoint {
  day: string; // e.g., "Mon"
  sessions: number;
}