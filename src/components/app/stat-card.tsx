import { TrendingUp } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { type DashboardStat } from "@/lib/types";
import { cn } from "@/lib/utils";

export function StatCard({ stat }: { stat: DashboardStat }) {
  return (
    <Card className="shadow-none">
      <CardContent className="space-y-3 p-5">
        <p className="text-sm text-[var(--muted-foreground)]">{stat.label}</p>
        <div className="flex items-end justify-between gap-3">
          <p className="text-3xl font-semibold tracking-tight text-[var(--foreground)]">{stat.value}</p>
          <span
            className={cn(
              "inline-flex items-center gap-1 rounded-full border px-2 py-1 text-xs font-medium",
              stat.tone === "success" && "border-emerald-200 bg-emerald-50 text-emerald-700",
              stat.tone === "warning" && "border-amber-200 bg-amber-50 text-amber-700",
              stat.tone === "default" && "border-slate-200 bg-slate-50 text-slate-600",
            )}
          >
            <TrendingUp className="h-3.5 w-3.5" />
            {stat.delta}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
