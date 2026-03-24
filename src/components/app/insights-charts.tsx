"use client";

import { Activity, Lock, Sparkles, Target } from "lucide-react";
import { Bar, BarChart, CartesianGrid, Line, LineChart, PolarAngleAxis, PolarGrid, Radar, RadarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

import { EmptyState } from "@/components/app/empty-state";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAppStore } from "@/lib/store";
import { selectInsightsData } from "@/lib/store-selectors";

export default function InsightsCharts() {
  const jobs = useAppStore((state) => state.jobs);
  const interviews = useAppStore((state) => state.interviews);
  const reviewDrafts = useAppStore((state) => state.reviewDrafts);
  const notifications = useAppStore((state) => state.notifications);
  const dismissedReminderIds = useAppStore((state) => state.dismissedReminderIds);
  const profile = useAppStore((state) => state.profile);
  const snapshot = { jobs, interviews, reviewDrafts, notifications, dismissedReminderIds, profile, selectedJobId: undefined };
  const insightsData = selectInsightsData(snapshot);
  const enoughApplications = jobs.length >= 3;
  const enoughInterviews = interviews.length >= 3;
  const conversionRate = Math.round(((insightsData.pipeline.find((item) => item.label === "Offer")?.value ?? 0) / Math.max(insightsData.pipeline.find((item) => item.label === "已投递")?.value ?? 1, 1)) * 100);
  const weakestArea = [...insightsData.radar].sort((a, b) => a.score - b.score)[0];
  const paceAverage = Math.round(insightsData.weeklyPace.reduce((sum, point) => sum + point.applications, 0) / Math.max(insightsData.weeklyPace.length, 1));

  if (!enoughApplications) {
    return (
      <EmptyState
        icon={Lock}
        title="积累更多数据后即可解锁洞察"
        description="至少记录 3 个岗位后，才能看到漏斗指标、节奏趋势和策略建议。"
        actionLabel="添加岗位"
        actionHref="/jobs"
        className="min-h-[520px]"
      />
    );
  }

  return (
    <div className="space-y-6">
      <section className="grid gap-4 md:grid-cols-3">
        <MetricCard icon={Target} label="Offer 转化率" value={`${conversionRate}%`} detail="从已投递到 Offer" />
        <MetricCard icon={Sparkles} label="当前薄弱项" value={weakestArea.subject} detail={`当前得分 ${weakestArea.score}/100`} />
        <MetricCard icon={Activity} label="每周节奏" value={`${paceAverage}/wk`} detail="平均每周新增岗位" />
      </section>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>求职漏斗</CardTitle>
            <CardDescription>从意向岗位到 Offer 的整体转化，重点识别后段流失。</CardDescription>
          </CardHeader>
          <CardContent className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={insightsData.pipeline} layout="vertical" margin={{ left: 16, right: 16 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e5e7eb" />
                <XAxis type="number" stroke="#6b7280" />
                <YAxis type="category" dataKey="label" stroke="#6b7280" width={90} />
                <Tooltip cursor={{ fill: "#f3f4f6" }} />
                <Bar dataKey="value" radius={[0, 8, 8, 0]} fill="#4f46e5" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>能力维度雷达图</CardTitle>
            <CardDescription>当前表现与目标基线的对比，帮助你快速定位薄弱项。</CardDescription>
          </CardHeader>
          <CardContent className="h-80">
            {enoughInterviews ? (
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={insightsData.radar}>
                  <PolarGrid stroke="#e5e7eb" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: "#6b7280", fontSize: 12 }} />
                  <Tooltip />
                  <Radar dataKey="benchmark" fill="#cbd5e1" stroke="#94a3b8" fillOpacity={0.5} />
                  <Radar dataKey="score" fill="#4f46e5" stroke="#4f46e5" fillOpacity={0.35} />
                </RadarChart>
              </ResponsiveContainer>
            ) : (
              <WidgetLock message="完成 3 次面试复盘后，即可解锁能力维度反馈。" />
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>投递节奏趋势</CardTitle>
            <CardDescription>稳定推进通常比短期冲量更重要，保持节奏更有价值。</CardDescription>
          </CardHeader>
          <CardContent className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={insightsData.weeklyPace}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="week" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip />
                <Line type="monotone" dataKey="applications" stroke="#10b981" strokeWidth={2.5} dot={{ fill: "#10b981" }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>AI 策略总结</CardTitle>
            <CardDescription>基于当前求职进度与复盘记录，提炼出更值得投入的方向。</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-lg border border-indigo-100 bg-indigo-50/60 p-4">
              <p className="font-medium text-[var(--foreground)]">
                {weakestArea.subject === "系统设计" ? "你已经能拿到面试机会，真正的瓶颈更偏向后段表达和取舍。 " : "当前节奏不错，下一步重点是持续提高高优先级岗位的转化。"}
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-700">
                现在更值得投入在最薄弱的一项能力，而不是单纯增加投递量。把最近一次复盘里的问题收束成固定回答模板，会更容易看到下一轮结果。
              </p>
            </div>
            <div className="space-y-3">
              {[
                `下一轮高优先级面试前，优先复习“${weakestArea.subject}”相关框架。`,
                "把最近 2 次复盘里重复出现的问题合并成一套标准回答结构。",
                "保持节奏，但优先推进更匹配当前优势的岗位方向。",
              ].map((item) => (
                <div key={item} className="flex gap-3 rounded-lg border border-[var(--border)] p-3">
                  <span className="mt-0.5 h-2.5 w-2.5 rounded-full bg-[var(--primary)]" />
                  <p className="text-sm leading-6 text-slate-700">{item}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function MetricCard({
  icon: Icon,
  label,
  value,
  detail,
}: {
  icon: typeof Target;
  label: string;
  value: string;
  detail: string;
}) {
  return (
    <Card>
      <CardContent className="flex items-start justify-between gap-3 p-5">
        <div className="space-y-2">
          <p className="text-sm text-[var(--muted-foreground)]">{label}</p>
          <p className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">{value}</p>
          <p className="text-xs tracking-[0.16em] text-[var(--muted-foreground)]">{detail}</p>
        </div>
        <div className="rounded-lg border border-[var(--border)] bg-slate-50 p-2.5">
          <Icon className="h-4 w-4 text-[var(--muted-foreground)]" />
        </div>
      </CardContent>
    </Card>
  );
}

function WidgetLock({ message }: { message: string }) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 rounded-lg border border-dashed border-[var(--border)] bg-slate-50/70 px-6 text-center">
      <div className="rounded-full border border-[var(--border)] bg-white p-3">
        <Lock className="h-5 w-5 text-[var(--muted-foreground)]" />
      </div>
      <p className="max-w-xs text-sm leading-6 text-[var(--muted-foreground)]">{message}</p>
    </div>
  );
}
