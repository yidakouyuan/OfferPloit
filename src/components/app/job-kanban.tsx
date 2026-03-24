import Link from "next/link";
import { AlertCircle, ArrowUpRight, Plus } from "lucide-react";

import { StatusBadge } from "@/components/app/status-badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatPriority, formatRelativeDate } from "@/lib/presentation";
import { type Job, type JobStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

const columns: { status: JobStatus; label: string; hint: string }[] = [
  { status: "wishlist", label: "意向岗位", hint: "准备优先投递与跟进的目标岗位。" },
  { status: "applied", label: "已投递", hint: "等待 HR 或招聘经理进一步反馈。" },
  { status: "interviewing", label: "面试中", hint: "正在推进中的流程，需要持续准备。" },
  { status: "offer", label: "Offer", hint: "已进入比较与决策阶段的机会。" },
  { status: "rejected", label: "未通过", hint: "保留结果与复盘线索，便于后续总结。" },
];

export function JobKanban({ jobs, onQuickAdd }: { jobs: Job[]; onQuickAdd: (status: JobStatus) => void }) {
  return (
    <div className="grid gap-4 xl:grid-cols-5">
      {columns.map((column) => {
        const items = jobs.filter((job) => job.status === column.status);

        return (
          <section key={column.status} className="min-w-0 rounded-xl border border-[var(--border)] bg-slate-50/70 p-3">
            <div className="mb-3 flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-medium text-[var(--foreground)]">{column.label}</h3>
                  <span className="rounded-full border border-[var(--border)] bg-white px-2 py-0.5 text-xs text-[var(--muted-foreground)]">{items.length}</span>
                </div>
                <p className="mt-1 text-xs text-[var(--muted-foreground)]">{column.hint}</p>
              </div>
              <button className="rounded-md border border-dashed border-[var(--border)] p-1.5 text-[var(--muted-foreground)]" onClick={() => onQuickAdd(column.status)}>
                <Plus className="h-4 w-4" />
                <span className="sr-only">在该列添加岗位</span>
              </button>
            </div>

            <div className="space-y-3">
              {items.length === 0 ? (
                <div className="rounded-lg border border-dashed border-[var(--border)] bg-white px-4 py-10 text-center text-sm text-[var(--muted-foreground)]">
                  将岗位拖到这里
                </div>
              ) : (
                items.map((job) => (
                  <Link href={`/jobs/${job.id}`} key={job.id}>
                    <Card className="cursor-pointer bg-white transition-colors hover:border-slate-300">
                      <CardHeader className="space-y-3 p-4">
                        <div className="flex items-center justify-between gap-3">
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="flex h-6 w-6 items-center justify-center rounded-md border border-[var(--border)] bg-slate-50 text-[10px] font-semibold text-[var(--muted-foreground)]">
                                {job.company.slice(0, 1)}
                              </span>
                              <p className="truncate text-xs text-[var(--muted-foreground)]">{job.company}</p>
                            </div>
                            <CardTitle className="mt-1 text-sm leading-5">{job.role}</CardTitle>
                          </div>
                          <ArrowUpRight className="h-4 w-4 text-[var(--muted-foreground)]" />
                        </div>
                        <StatusBadge status={job.status} />
                      </CardHeader>
                      <CardContent className="space-y-3 px-4 pb-4 pt-0">
                        <p className="line-clamp-2 text-sm text-[var(--muted-foreground)]">{job.nextAction}</p>
                        <div className="flex items-center justify-between gap-3 text-xs text-[var(--muted-foreground)]">
                          <span className="inline-flex items-center gap-1.5">
                            <AlertCircle className="h-3.5 w-3.5" />
                            {formatPriority(job.priority)}优先级
                          </span>
                          <span className={cn(job.status === "offer" && "text-emerald-700")}>更新于 {formatRelativeDate(job.updatedAt)}</span>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
}
