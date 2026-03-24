"use client";

import Link from "next/link";
import { ArrowRight, CalendarCheck2, CalendarRange, CheckCircle2, ClipboardList, Sparkles } from "lucide-react";

import { EmptyState } from "@/components/app/empty-state";
import { PageHeader } from "@/components/app/page-header";
import { StatCard } from "@/components/app/stat-card";
import { StatusBadge } from "@/components/app/status-badge";
import { TopHeader } from "@/components/app/top-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { formatDateTime, formatLongDate } from "@/lib/presentation";
import { useAppStore } from "@/lib/store";
import { selectDashboardStats, selectDashboardTasks, selectJobById, selectRecentActivity, selectUpcomingInterviews } from "@/lib/store-selectors";

export default function DashboardPage() {
  const hasHydrated = useAppStore((state) => state.hasHydrated);
  const jobs = useAppStore((state) => state.jobs);
  const interviews = useAppStore((state) => state.interviews);
  const reviewDrafts = useAppStore((state) => state.reviewDrafts);
  const notifications = useAppStore((state) => state.notifications);
  const dismissedReminderIds = useAppStore((state) => state.dismissedReminderIds);
  const profile = useAppStore((state) => state.profile);
  const openAddJobDrawer = useAppStore((state) => state.openAddJobDrawer);

  const snapshot = { jobs, interviews, reviewDrafts, notifications, dismissedReminderIds, profile, selectedJobId: undefined };
  const stats = selectDashboardStats(snapshot);
  const tasks = selectDashboardTasks(snapshot);
  const upcoming = selectUpcomingInterviews(snapshot);
  const recentActivity = selectRecentActivity(snapshot);
  const interviewingJobs = jobs.filter((job) => job.status === "interviewing");
  const latestInterview = interviews[0];
  const latestInterviewJob = selectJobById(snapshot, latestInterview?.jobId);

  if (!hasHydrated) {
    return (
      <>
        <TopHeader title="总览" breadcrumb="OfferPilot / 总览" />
        <main className="space-y-8 px-4 py-6 sm:px-6">
          <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="h-32 rounded-xl border border-dashed border-[var(--border)] bg-white" />
            ))}
          </section>
        </main>
      </>
    );
  }

  return (
    <>
      <TopHeader title="总览" breadcrumb="OfferPilot / 总览" />
      <main className="space-y-8 px-4 py-6 sm:px-6">
        <PageHeader
          eyebrow="每日起点"
          title={`早上好，${profile.name}`}
          description={`以下是截至 ${formatLongDate(new Date().toISOString())} 的求职进展。优先处理最能推动当前流程前进的事项。`}
          actionLabel="记录面试"
          actionHref={jobs[0] ? `/reviews?jobId=${jobs[0].id}` : "/reviews"}
          secondaryActionLabel="添加岗位"
          secondaryActionOnClick={() => openAddJobDrawer()}
          tertiaryActionLabel="查看完整看板"
          tertiaryActionHref="/jobs"
        />

        {jobs.length === 0 ? (
          <EmptyState
            icon={CalendarRange}
            title="你的求职看板还是空白"
            description="先添加第一个目标岗位，开始跟踪进度、记录面试，并持续积累反馈。"
            actionLabel="添加第一个岗位"
            onAction={() => openAddJobDrawer()}
            className="min-h-[420px]"
          />
        ) : (
          <>
            <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((stat) => (
                <StatCard key={stat.id} stat={stat} />
              ))}
            </section>

            <section className="grid gap-6 xl:grid-cols-12">
              <div className="space-y-6 xl:col-span-8">
                <Card className="border-indigo-100">
                  <CardHeader>
                    <CardTitle>接下来</CardTitle>
                    <CardDescription>未来 7 天内的面试安排，以及现在最值得准备的事项。</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {upcoming.length > 0 ? (
                      upcoming.map((interview) => {
                        const job = selectJobById(snapshot, interview.jobId);

                        return (
                          <div key={interview.id} className="flex flex-col gap-4 rounded-lg border border-[var(--border)] p-4 md:flex-row md:items-center md:justify-between">
                            <div className="space-y-1">
                              <p className="font-medium text-[var(--foreground)]">{interview.title}</p>
                              <p className="text-sm text-[var(--muted-foreground)]">{job?.company} · {job?.role}</p>
                              <p className="text-sm text-[var(--muted-foreground)]">{formatDateTime(interview.scheduledAt)} · 面试官 {interview.interviewer}</p>
                            </div>
                            <div className="flex items-center gap-3">
                              {job ? <StatusBadge status={job.status} /> : null}
                              <Button variant="outline" asChild>
                                <Link href={`/jobs/${interview.jobId}`}>查看准备重点</Link>
                              </Button>
                            </div>
                          </div>
                        );
                      })
                    ) : (
                      <EmptyState
                        icon={CalendarCheck2}
                        title="近期没有待处理面试"
                        description="当前节奏不错。可以继续添加新岗位，或在下一场面试结束后及时记录。"
                        actionLabel="添加岗位"
                        onAction={() => openAddJobDrawer()}
                        className="min-h-[220px]"
                      />
                    )}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>待处理事项</CardTitle>
                    <CardDescription>把最值得现在就做的动作清楚摆在前面。</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {tasks.length > 0 ? (
                      tasks.map((task) => (
                        <div key={task.id} className="flex flex-col gap-3 rounded-lg border border-[var(--border)] p-4 md:flex-row md:items-center md:justify-between">
                          <div className="flex items-start gap-3">
                            <span className="mt-0.5 rounded-full border border-[var(--border)] p-1.5">
                              <CheckCircle2 className="h-4 w-4 text-[var(--muted-foreground)]" />
                            </span>
                            <div className="space-y-1">
                              <p className="font-medium text-[var(--foreground)]">{task.title}</p>
                              <p className="text-sm text-[var(--muted-foreground)]">{task.context}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="rounded-full border border-amber-200 bg-amber-50 px-2 py-1 text-xs font-medium text-amber-700">{task.dueLabel}</span>
                            {task.jobId ? (
                              <Button variant="ghost" asChild>
                                <Link href={`/jobs/${task.jobId}`}>打开岗位</Link>
                              </Button>
                            ) : null}
                          </div>
                        </div>
                      ))
                    ) : (
                      <EmptyState icon={ClipboardList} title="你已经处理完当前事项" description="目前没有待跟进的动作，也没有需要立刻准备的面试。" className="min-h-[220px]" />
                    )}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>进行中的机会</CardTitle>
                    <CardDescription>处于面试阶段的岗位，需要持续准备与及时记录。</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {interviewingJobs.length > 0 ? (
                      interviewingJobs.map((job) => (
                        <div key={job.id} className="flex flex-col gap-3 rounded-lg border border-[var(--border)] p-4 md:flex-row md:items-center md:justify-between">
                          <div>
                            <p className="font-medium text-[var(--foreground)]">{job.company} · {job.role}</p>
                            <p className="mt-1 text-sm text-[var(--muted-foreground)]">{job.nextAction}</p>
                          </div>
                          <div className="flex items-center gap-3">
                            <StatusBadge status={job.status} />
                            <Button asChild>
                              <Link href={`/reviews?jobId=${job.id}`}>记录面试</Link>
                            </Button>
                          </div>
                        </div>
                      ))
                    ) : (
                      <EmptyState
                        icon={CalendarCheck2}
                        title="当前没有进行中的面试流程"
                        description="当岗位进入面试阶段后，这里会自动展示，并给出清晰的下一步动作。"
                        actionLabel="查看完整看板"
                        actionHref="/jobs"
                        className="min-h-[220px]"
                      />
                    )}
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-6 xl:col-span-4">
                <Card className="bg-indigo-50/60">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Sparkles className="h-4 w-4 text-[var(--primary)]" />
                      AI 副驾建议
                    </CardTitle>
                    <CardDescription>只保留真正能指导下一步动作的关键信号。</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm leading-6 text-slate-700">
                      根据你最近的复盘记录，现在最值得投入的是把系统设计和技术取舍类回答整理成固定框架，再带着它进入下一轮面试。
                    </p>
                    <ul className="space-y-2 text-sm text-slate-700">
                      <li>在下一场高优先级面试前，先练一遍 60 秒版本的系统设计回答。</li>
                      <li>把最近一次复盘里的薄弱点压缩成 2 条明确练习动作。</li>
                    </ul>
                    <Button asChild>
                      <Link href="/insights" className="inline-flex items-center gap-2">
                        查看薄弱项
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>最近一次面试复盘</CardTitle>
                    <CardDescription>刚结束的面试记录，尽快转成下一轮准备动作。</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {latestInterview && latestInterviewJob ? (
                      <>
                        <div className="space-y-1">
                          <p className="font-medium text-[var(--foreground)]">{latestInterview.title} · {latestInterviewJob.company}</p>
                          <p className="text-sm text-[var(--muted-foreground)]">自评 {latestInterview.confidence}/10 · {formatDateTime(latestInterview.scheduledAt)}</p>
                        </div>
                        <div className="rounded-lg border border-[var(--border)] bg-slate-50 p-4">
                          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted-foreground)]">最重要的下一步动作</p>
                          <p className="mt-2 text-sm leading-6 text-slate-700">{latestInterview.nextSteps[0]}</p>
                        </div>
                        <Button variant="outline" asChild>
                          <Link href={`/reviews?jobId=${latestInterview.jobId}`}>打开复盘</Link>
                        </Button>
                      </>
                    ) : (
                      <EmptyState
                        icon={ClipboardList}
                        title="还没有面试复盘"
                        description="记录下一场面试后，这里就会开始沉淀你的复盘反馈。"
                        actionLabel="记录面试"
                        actionHref={jobs[0] ? `/reviews?jobId=${jobs[0].id}` : "/reviews"}
                        className="min-h-[220px]"
                      />
                    )}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>最近动态</CardTitle>
                    <CardDescription>查看投递、沟通与面试相关的最新进展。</CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    {recentActivity.length > 0 ? (
                      <ScrollArea className="h-[420px] pr-3">
                        <div className="space-y-4">
                          {recentActivity.map((activity) => (
                            <div key={activity.id} className="relative pl-6">
                              <div className="absolute left-1 top-1 h-full w-px bg-[var(--border)]" />
                              <div className="absolute left-0 top-1.5 h-2.5 w-2.5 rounded-full bg-[var(--primary)]" />
                              <p className="text-sm font-medium text-[var(--foreground)]">{activity.title}</p>
                              <p className="text-sm text-[var(--muted-foreground)]">{activity.company} · {activity.role}</p>
                              <p className="mt-1 text-sm text-[var(--muted-foreground)]">{activity.detail}</p>
                              <p className="mt-1 text-xs uppercase tracking-[0.16em] text-[var(--muted-foreground)]">{formatDateTime(activity.timestamp)}</p>
                            </div>
                          ))}
                        </div>
                      </ScrollArea>
                    ) : (
                      <EmptyState
                        icon={CalendarRange}
                        title="最近暂无动态"
                        description="添加新岗位或记录面试后，这里会自动展示最新动作。"
                        className="min-h-[260px]"
                      />
                    )}
                  </CardContent>
                </Card>
              </div>
            </section>
          </>
        )}
      </main>
    </>
  );
}
