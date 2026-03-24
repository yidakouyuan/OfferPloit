"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Building2, CalendarDays, ChevronDown, ChevronUp, CircleDollarSign, Clock3, FileText, NotebookPen } from "lucide-react";

import { EmptyState } from "@/components/app/empty-state";
import { StatusBadge } from "@/components/app/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { formatDate, formatDateTime, formatEmploymentType, formatJobStatus, formatRoleCategory } from "@/lib/presentation";
import { useAppStore } from "@/lib/store";
import { selectInterviewsForJob, selectJobById } from "@/lib/store-selectors";
import { type Interview, type Job, type JobStatus } from "@/lib/types";

const DESCRIPTION_CLAMP = 320;

export function JobDetailView({ jobId }: { jobId: string }) {
  const jobs = useAppStore((state) => state.jobs);
  const interviews = useAppStore((state) => state.interviews);
  const reviewDrafts = useAppStore((state) => state.reviewDrafts);
  const notifications = useAppStore((state) => state.notifications);
  const dismissedReminderIds = useAppStore((state) => state.dismissedReminderIds);
  const profile = useAppStore((state) => state.profile);
  const updateJob = useAppStore((state) => state.updateJob);
  const updateJobStatus = useAppStore((state) => state.updateJobStatus);
  const [expanded, setExpanded] = useState(false);
  const [editOpen, setEditOpen] = useState(false);

  const snapshot = { jobs, interviews, reviewDrafts, notifications, dismissedReminderIds, profile, selectedJobId: jobId };
  const job = selectJobById(snapshot, jobId);
  const jobInterviews = selectInterviewsForJob(snapshot, jobId);

  if (!job) {
    return (
      <main className="px-4 py-6 sm:px-6">
        <EmptyState
          icon={Building2}
          title="无法加载岗位详情"
          description="当前打开的岗位记录不在本地数据里。返回岗位看板，切换到其他岗位继续查看。"
          actionLabel="返回岗位看板"
          actionHref="/jobs"
          className="min-h-[70vh]"
        />
      </main>
    );
  }

  const timeline = [...job.activity].sort((a, b) => Date.parse(b.timestamp) - Date.parse(a.timestamp));
  const descriptionLooksLong = job.description.length > DESCRIPTION_CLAMP;
  const descriptionText = expanded || !descriptionLooksLong ? job.description : `${job.description.slice(0, DESCRIPTION_CLAMP).trim()}...`;

  return (
    <main className="space-y-8 px-4 py-6 sm:px-6">
      <div className="flex flex-col gap-4 border-b border-[var(--border)] pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-3">
          <Button variant="ghost" asChild className="w-fit px-0 text-[var(--muted-foreground)]">
            <Link href="/jobs">
              <ArrowLeft className="mr-2 h-4 w-4" />
              岗位看板 / {job.company}
            </Link>
          </Button>
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted-foreground)]">{job.company}</p>
            <h1 className="text-3xl font-semibold tracking-tight text-[var(--foreground)]">{job.role}</h1>
            <p className="text-sm text-[var(--muted-foreground)]">{job.location} · {formatEmploymentType(job.employmentType)} · {formatRoleCategory(job.roleCategory)}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="min-w-[180px]">
            <Select value={job.status} onValueChange={(value) => updateJobStatus(job.id, value as JobStatus)}>
              <SelectTrigger className="h-10">
                <SelectValue asChild>
                  <StatusBadge status={job.status} className="text-sm" />
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                {(["wishlist", "applied", "interviewing", "offer", "rejected"] as JobStatus[]).map((option) => (
                  <SelectItem key={option} value={option}>
                    {formatJobStatus(option)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <Button variant="outline" onClick={() => setEditOpen(true)}>编辑岗位信息</Button>
          <Button asChild>
            <Link href={`/reviews?jobId=${job.id}`}>记录面试</Link>
          </Button>
        </div>
      </div>

      <section className="grid gap-6 xl:grid-cols-[minmax(0,1.65fr)_minmax(320px,0.95fr)]">
        <div className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <InfoCard icon={Building2} label="来源" value={job.source} />
            <InfoCard icon={CalendarDays} label="投递时间" value={formatDate(job.appliedDate)} />
            <InfoCard icon={CircleDollarSign} label="薪资范围" value={job.salaryRange} />
            <InfoCard icon={Clock3} label="下一步动作" value={job.nextAction} />
          </div>

          <Tabs defaultValue="description">
            <TabsList>
              <TabsTrigger value="description">
                <FileText className="mr-2 h-4 w-4" />
                岗位描述
              </TabsTrigger>
              <TabsTrigger value="notes">
                <NotebookPen className="mr-2 h-4 w-4" />
                我的笔记
              </TabsTrigger>
            </TabsList>
            <TabsContent value="description">
              <Card>
                <CardHeader>
                  <CardTitle>岗位概览</CardTitle>
                  <CardDescription>把这里当作当前岗位的唯一信息来源，面试前先回看一遍。</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 text-sm leading-7 text-slate-700">
                  <div className="relative overflow-hidden rounded-lg border border-[var(--border)] bg-white p-4">
                    <p>{descriptionText}</p>
                    {!expanded && descriptionLooksLong ? <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white to-transparent" /> : null}
                  </div>
                  {descriptionLooksLong ? (
                    <Button variant="ghost" className="px-0 text-[var(--primary)] hover:bg-transparent hover:text-[var(--primary-hover)]" onClick={() => setExpanded((current) => !current)}>
                      {expanded ? <>收起 <ChevronUp className="ml-2 h-4 w-4" /></> : <>展开完整描述 <ChevronDown className="ml-2 h-4 w-4" /></>}
                    </Button>
                  ) : null}
                  <div className="rounded-lg border border-[var(--border)] bg-slate-50 p-4">
                    <p className="font-medium text-[var(--foreground)]">岗位判断</p>
                    <p className="mt-2">{job.summary}</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="notes">
              <Card>
                <CardHeader>
                  <CardTitle>我的笔记</CardTitle>
                  <CardDescription>把招聘背景、准备重点和待确认问题集中记录在这里。</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 text-sm leading-7 text-slate-700">
                  <div className="rounded-lg border border-[var(--border)] bg-slate-50 p-4">
                    <p>{job.notes}</p>
                  </div>
                  {job.contact ? (
                    <div className="rounded-lg border border-[var(--border)] bg-white p-4">
                      <p className="font-medium text-[var(--foreground)]">主要联系人</p>
                      <p className="mt-2 text-sm text-[var(--muted-foreground)]">{job.contact}</p>
                    </div>
                  ) : null}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>流程追踪</CardTitle>
            <CardDescription>跟踪状态变化、面试记录，以及最值得现在推进的下一步动作。</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <Button className="w-full" asChild>
              <Link href={`/reviews?jobId=${job.id}`}>记录面试</Link>
            </Button>

            <div className="rounded-lg border border-[var(--border)] bg-slate-50 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted-foreground)]">当前状态</p>
              <div className="mt-3 flex items-center justify-between gap-3">
                <StatusBadge status={job.status} />
                <span className="text-sm text-[var(--muted-foreground)]">更新于 {formatDateTime(job.updatedAt)}</span>
              </div>
            </div>

            {timeline.length === 0 ? (
              <EmptyState icon={CalendarDays} title="还没有记录任何动态" description="先记录第一次沟通或面试，这个页面才会真正成为该岗位的完整档案。" actionLabel="记录面试" actionHref={`/reviews?jobId=${job.id}`} className="min-h-[320px]" />
            ) : (
              <ScrollArea className="h-[320px] pr-3">
                <div className="space-y-6">
                  {timeline.map((activity) => (
                    <div key={activity.id} className="relative pl-6">
                      <div className="absolute left-1 top-1 h-full w-px bg-[var(--border)]" />
                      <div className="absolute left-0 top-1.5 h-2.5 w-2.5 rounded-full bg-[var(--primary)]" />
                      <p className="font-medium text-[var(--foreground)]">{activity.title}</p>
                      <p className="mt-1 text-sm text-[var(--muted-foreground)]">{activity.detail}</p>
                      <p className="mt-2 text-xs uppercase tracking-[0.16em] text-[var(--muted-foreground)]">{formatDateTime(activity.timestamp)}</p>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            )}

            <div className="rounded-xl border border-[var(--border)] bg-white p-4">
              <p className="text-sm font-medium text-[var(--foreground)]">面试复盘记录</p>
              {jobInterviews.length > 0 ? (
                <div className="mt-3 space-y-3">
                  {jobInterviews.map((interview) => (
                    <div key={interview.id} className="rounded-lg border border-[var(--border)] bg-slate-50 p-3">
                      <p className="font-medium text-[var(--foreground)]">{interview.title}</p>
                      <p className="mt-1 text-sm text-[var(--muted-foreground)]">{interview.stage} · 自评 {interview.confidence}/10</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="mt-2 text-sm text-[var(--muted-foreground)]">这个岗位暂时还没有关联的面试复盘记录。</p>
              )}
            </div>
          </CardContent>
        </Card>
      </section>

      <EditJobSheet open={editOpen} job={job} interviews={jobInterviews} onOpenChange={setEditOpen} onSave={(patch) => updateJob(job.id, patch)} />
    </main>
  );
}

function EditJobSheet({
  open,
  job,
  interviews,
  onOpenChange,
  onSave,
}: {
  open: boolean;
  job: Job;
  interviews: Interview[];
  onOpenChange: (open: boolean) => void;
  onSave: (patch: Partial<Job>) => void;
}) {
  const [form, setForm] = useState(job);

  return (
    <Sheet
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) setForm(job);
        onOpenChange(nextOpen);
      }}
    >
      <SheetContent side="right" className="sm:max-w-lg">
        <SheetHeader>
          <SheetTitle>编辑岗位信息</SheetTitle>
          <SheetDescription>这些修改会立即同步到看板、详情、总览和数据洞察。</SheetDescription>
        </SheetHeader>
        <div className="mt-6 space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-medium">公司</label>
              <Input value={form.company} onChange={(event) => setForm((current) => ({ ...current, company: event.target.value }))} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">岗位</label>
              <Input value={form.role} onChange={(event) => setForm((current) => ({ ...current, role: event.target.value }))} />
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-medium">薪资范围</label>
              <Input value={form.salaryRange} onChange={(event) => setForm((current) => ({ ...current, salaryRange: event.target.value }))} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">下一步动作</label>
              <Input value={form.nextAction} onChange={(event) => setForm((current) => ({ ...current, nextAction: event.target.value }))} />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">岗位总结</label>
            <Textarea value={form.summary} onChange={(event) => setForm((current) => ({ ...current, summary: event.target.value }))} />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">我的笔记</label>
            <Textarea value={form.notes} onChange={(event) => setForm((current) => ({ ...current, notes: event.target.value }))} />
          </div>
          <div className="rounded-lg border border-[var(--border)] bg-slate-50 p-4 text-sm text-[var(--muted-foreground)]">
            当前已关联 {interviews.length} 条面试记录。修改岗位信息不会影响已经保存的复盘内容。
          </div>
          <div className="flex items-center gap-3">
            <Button
              onClick={() => {
                onSave({
                  company: form.company,
                  role: form.role,
                  salaryRange: form.salaryRange,
                  nextAction: form.nextAction,
                  summary: form.summary,
                  notes: form.notes,
                });
                onOpenChange(false);
              }}
            >
              保存修改
            </Button>
            <Button variant="outline" onClick={() => onOpenChange(false)}>取消</Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}

function InfoCard({ icon: Icon, label, value }: { icon: typeof Building2; label: string; value: string }) {
  return (
    <Card>
      <CardContent className="flex items-start gap-3 p-5">
        <Icon className="h-8 w-8 rounded-lg bg-[var(--muted)] p-2 text-[var(--muted-foreground)]" />
        <div className="min-w-0">
          <p className="text-sm text-[var(--muted-foreground)]">{label}</p>
          <p className="mt-1 text-sm font-medium leading-6 text-[var(--foreground)]">{value}</p>
        </div>
      </CardContent>
    </Card>
  );
}
