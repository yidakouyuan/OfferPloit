import { Briefcase, CircleCheckBig, Clock3, Sparkles, XCircle } from "lucide-react";

import { formatJobStatus } from "@/lib/presentation";
import { type JobStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

const statusConfig: Record<
  JobStatus,
  { className: string; icon: typeof Briefcase }
> = {
  wishlist: {
    className: "border-slate-200 bg-slate-100 text-slate-700",
    icon: Sparkles,
  },
  applied: {
    className: "border-blue-200 bg-blue-50 text-blue-700",
    icon: Clock3,
  },
  interviewing: {
    className: "border-violet-200 bg-violet-50 text-violet-700",
    icon: Briefcase,
  },
  offer: {
    className: "border-emerald-200 bg-emerald-50 text-emerald-700",
    icon: CircleCheckBig,
  },
  rejected: {
    className: "border-rose-200 bg-rose-50 text-rose-700",
    icon: XCircle,
  },
};

export function StatusBadge({ status, className }: { status: JobStatus; className?: string }) {
  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium",
        config.className,
        className,
      )}
    >
      <Icon className="h-3.5 w-3.5" />
      {formatJobStatus(status)}
    </span>
  );
}
