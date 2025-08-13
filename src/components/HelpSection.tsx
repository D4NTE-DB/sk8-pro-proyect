import { Rocket } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { useLanguage } from "../hooks/useLanguage";

export function HelpSection() {
  const { t } = useLanguage();

  return (
    <Card className="border-blue-500/20 bg-slate-800/80 backdrop-blur-md shadow-lg shadow-blue-500/10">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl">
          <Rocket className="h-5 w-5" />
          {t.help.title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ol className="list-decimal space-y-2 pl-5 text-sm text-gray-300/90">
          <li dangerouslySetInnerHTML={{ __html: t.help.step1 }} />
          <li dangerouslySetInnerHTML={{ __html: t.help.step2 }} />
          <li dangerouslySetInnerHTML={{ __html: t.help.step3 }} />
          <li dangerouslySetInnerHTML={{ __html: t.help.step4 }} />
          <li dangerouslySetInnerHTML={{ __html: t.help.step5 }} />
        </ol>
      </CardContent>
    </Card>
  );
}