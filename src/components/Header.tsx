import { motion } from "framer-motion";
import { Antenna, Flame } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { useLanguage } from "../hooks/useLanguage";
import { LanguageToggle } from "./LanguageToggle";

interface HeaderProps {
  streak: number;
  compact: boolean;
  setCompact: (compact: boolean) => void;
}

export function Header({ streak, compact, setCompact }: HeaderProps) {
  const { t } = useLanguage();

  return (
    <header className="mx-auto max-w-6xl px-4 pt-8">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-3 text-3xl font-black tracking-tight md:text-4xl"
          >
            <Antenna className="h-8 w-8" />
            <span className="[text-shadow:0_4px_24px_rgba(132,204,22,0.4)] text-lime-400">
              {t.app.title}
            </span>
          </motion.h1>
          <p className="mt-1 text-sm text-gray-300/90">
            {t.app.subtitle}
          </p>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
          <div className="flex items-center gap-2 text-sm">
            <Flame className="h-4 w-4 text-orange-400" />
            <span className="font-semibold">{t.header.streak}</span>
            <span className="rounded-full bg-orange-500/20 px-2 py-0.5 text-orange-200 font-semibold">
              {streak} {t.header.streakDays}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <LanguageToggle />
            <span className="text-xs text-gray-400">{t.header.compact}</span>
            <Switch checked={compact} onCheckedChange={setCompact} />
          </div>
        </div>
      </div>
    </header>
  );
}