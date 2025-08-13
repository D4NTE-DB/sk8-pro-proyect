import { useEffect, useRef, useState } from "react";
import { Timer as TimerIcon } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLanguage } from "../hooks/useLanguage";

interface SessionTimerProps {
  logSession: () => void;
}

export function SessionTimer({ logSession }: SessionTimerProps) {
  const { t } = useLanguage();
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (running) {
      timerRef.current = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    } else if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [running]);

  const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
  const ss = String(seconds % 60).padStart(2, "0");

  function resetTimer() {
    setSeconds(0);
    setRunning(false);
  }

  function finishTimer() {
    setRunning(false);
    setSeconds(0);
    logSession();
  }

  return (
    <Card className="border-orange-500/20 bg-slate-800/80 backdrop-blur-md shadow-lg shadow-orange-500/10">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl">
          <TimerIcon className="h-5 w-5" />
          {t.timer.title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="rounded-2xl border border-orange-400/30 bg-slate-900/50 p-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="text-4xl font-black tabular-nums tracking-tight">
                {mm}:{ss}
              </div>
              <p className="mt-1 text-xs text-orange-400">{t.timer.focusBlock}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button onClick={() => setRunning((r) => !r)}>
                {running ? t.timer.pause : t.timer.start}
              </Button>
              <Button variant="outline" onClick={resetTimer}>{t.timer.reset}</Button>
              <Button variant="secondary" onClick={finishTimer}>{t.timer.finish}</Button>
            </div>
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <p className="text-xs text-gray-400">
          {t.timer.footer}
        </p>
      </CardFooter>
    </Card>
  );
}