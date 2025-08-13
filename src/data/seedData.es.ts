import { uid } from "../utils";
import type { Tip, Objective } from "../types";

export const SEED_TIPS_ES: Tip[] = [
  {
    id: uid(),
    text: "Calienta con 5 minutos de impulsos, carving y manuales.",
    tags: ["warmup"],
    difficulty: "facil",
  },
  {
    id: uid(),
    text: "Comprométete con tu ollie: snap fuerte, arrastra alto, aterriza centrado.",
    tags: ["flatground"],
    difficulty: "facil",
  },
  {
    id: uid(),
    text: "Practica pop shove-it en línea: 3 seguidos antes de continuar.",
    tags: ["flatground"],
    difficulty: "medio",
  },
  {
    id: uid(),
    text: "Filma una línea, revisa posición de pies y hombros.",
    tags: ["filming"],
    difficulty: "facil",
  },
  {
    id: uid(),
    text: "Repeticiones de kickflip: enfócate en flick hacia arriba y afuera, atrapa con pie delantero.",
    tags: ["flatground"],
    difficulty: "dificil",
  },
  {
    id: uid(),
    text: "Chequeo de seguridad: ajusta hardware, revisa bushings y kingpin.",
    tags: ["safety", "maintenance"],
    difficulty: "facil",
  },
  {
    id: uid(),
    text: "Sesión de ledge: 15 min noseslides, 15 min 50-50s.",
    tags: ["ledge"],
    difficulty: "medio",
  },
  {
    id: uid(),
    text: "Ejercicio de balance: 60s por pierna en la tabla, 3 sets.",
    tags: ["balance"],
    difficulty: "facil",
  },
];

export const SEED_OBJECTIVES_ES: Objective[] = [
  {
    id: uid(),
    title: "Aterrizar 10 ollies limpios",
    description: "Enfócate en altura y velocidad rodando",
    due: new Date().toISOString().slice(0, 10),
    done: false,
    tags: ["flatground"],
    difficulty: "facil",
  },
  {
    id: uid(),
    title: "5 intentos de kickflip x 3 sets",
    description: "Reinicia entre intentos, apunta a atrapada controlada",
    due: new Date().toISOString().slice(0, 10),
    done: false,
    tags: ["flatground"],
    difficulty: "dificil",
  },
  {
    id: uid(),
    title: "15 min balance / manuales",
    description: "Velocidad lenta, core activo",
    due: new Date().toISOString().slice(0, 10),
    done: false,
    tags: ["balance"],
    difficulty: "medio",
  },
  {
    id: uid(),
    title: "Limpiar rodamientos",
    description: "Limpia, lubrica, recoloca protectores",
    due: new Date().toISOString().slice(0, 10),
    done: false,
    tags: ["maintenance"],
    difficulty: "facil",
  },
];