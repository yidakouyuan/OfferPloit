"use client";

import dynamic from "next/dynamic";
import { Sparkles } from "lucide-react";

import { PageHeader } from "@/components/app/page-header";
import { TopHeader } from "@/components/app/top-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAppStore } from "@/lib/store";
import { selectInsightsData } from "@/lib/store-selectors";

const InsightsCharts = dynamic(() => import("@/components/app/insights-charts"), {
  ssr: false,
  loading: () => (
    <div className="grid gap-6 lg:grid-cols-3">
      {Array.from({ length: 4 }).map((_, index) => (
        <div key={index} className={index === 0 ? "h-[25rem] rounded-xl border border-dashed border-[var(--border)] bg-white lg:col-span-3" : "h-80 rounded-xl border border-dashed border-[var(--border)] bg-white"} />
      ))}
    </div>
  ),
});

export default function InsightsPage() {
  const jobs = useAppStore((state) => state.jobs);
  const interviews = useAppStore((state) => state.interviews);
  const reviewDrafts = useAppStore((state) => state.reviewDrafts);
  const notifications = useAppStore((state) => state.notifications);
  const dismissedReminderIds = useAppStore((state) => state.dismissedReminderIds);
  const profile = useAppStore((state) => state.profile);

  const snapshot = { jobs, interviews, reviewDrafts, notifications, dismissedReminderIds, profile, selectedJobId: undefined };
  const insightsData = selectInsightsData(snapshot);

  function exportData() {
    const payload = JSON.stringify({ exportedAt: new Date().toISOString(), jobs, interviews, reviewDrafts, profile }, null, 2);
    const blob = new Blob([payload], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "offerpilot-demo-export.json";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <>
      <TopHeader title="数据洞察" breadcrumb="OfferPilot / 数据洞察" />
      <main className="space-y-8 px-4 py-6 sm:px-6">
        <PageHeader
          eyebrow="整体反馈"
          title="数据洞察"
          description="查看漏斗转化、面试薄弱项和投递节奏，明确下一阶段最值得投入的方向。"
          actionLabel="查看薄弱项"
          actionHref="/reviews"
          secondaryActionLabel="导出数据"
          secondaryActionOnClick={exportData}
        />

        <InsightsCharts />

        <div className="grid gap-6 lg:grid-cols-2">
          {insightsData.summaries.map((summary) => (
            <Card key={summary.id}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-[var(--primary)]" />
                  {summary.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm leading-6 text-slate-700">{summary.summary}</p>
                <div className="rounded-lg border border-[var(--border)] bg-slate-50 p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted-foreground)]">推荐动作</p>
                  <p className="mt-2 text-sm leading-6 text-slate-700">{summary.action}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </>
  );
}
