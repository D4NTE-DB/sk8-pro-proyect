import { Flame } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip as ReTooltip } from "recharts";
import { useLanguage } from "../hooks/useLanguage";
import type { SessionPoint } from "../types";

interface SessionsChartProps {
  sessionsByDate: Record<string, number>;
}

export function SessionsChart({ sessionsByDate }: SessionsChartProps) {
  const { t } = useLanguage();
  const weekDaysKeys = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
  const getTranslatedWeekDay = (dayKey: string) => {
    return (t.weekDays as any)[dayKey] || dayKey;
  };

  // Charts data for last 7 days
  const last7: SessionPoint[] = new Array(7).fill(0).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const key = d.toISOString().slice(0, 10);
    const dayKey = weekDaysKeys[d.getDay()];
    const label = getTranslatedWeekDay(dayKey);
    return { day: label, sessions: sessionsByDate[key] ?? 0 };
  });

  return (
    <Card className="border-lime-500/20 bg-slate-800/80 backdrop-blur-md shadow-lg shadow-lime-500/10">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl">
          <Flame className="h-5 w-5" />
          {t.chart.title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={last7}>
              <XAxis 
                dataKey="day" 
                tick={{ fill: "#84cc16", fontSize: 12 }} 
                axisLine={{ stroke: "#65a30d" }} 
                tickLine={{ stroke: "#65a30d" }} 
              />
              <YAxis 
                allowDecimals={false} 
                tick={{ fill: "#84cc16", fontSize: 12 }} 
                axisLine={{ stroke: "#65a30d" }} 
                tickLine={{ stroke: "#65a30d" }} 
              />
              <ReTooltip 
                cursor={{ fill: "rgba(132,204,22,0.1)" }} 
                contentStyle={{ 
                  background: "#1e293b", 
                  border: "1px solid #84cc16", 
                  color: "#84cc16", 
                  borderRadius: "8px" 
                }} 
              />
              <Bar dataKey="sessions" radius={[8, 8, 0, 0]} fill="#84cc16" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}