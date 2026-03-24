"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Bell, Command, Search } from "lucide-react";

import { AppSidebar } from "@/components/app/app-sidebar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatDateTime } from "@/lib/presentation";
import { useAppStore } from "@/lib/store";
import { selectSearchResults } from "@/lib/store-selectors";

interface TopHeaderProps {
  title: string;
  breadcrumb?: string;
}

export function TopHeader({ title, breadcrumb }: TopHeaderProps) {
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const openAddJobDrawer = useAppStore((state) => state.openAddJobDrawer);
  const openNotifications = useAppStore((state) => state.openNotifications);
  const jobs = useAppStore((state) => state.jobs);
  const interviews = useAppStore((state) => state.interviews);
  const reviewDrafts = useAppStore((state) => state.reviewDrafts);
  const notifications = useAppStore((state) => state.notifications);
  const dismissedReminderIds = useAppStore((state) => state.dismissedReminderIds);
  const profile = useAppStore((state) => state.profile);

  const results = useMemo(
    () => selectSearchResults({ jobs, interviews, reviewDrafts, notifications, dismissedReminderIds, profile, selectedJobId: undefined }, query),
    [dismissedReminderIds, interviews, jobs, notifications, profile, query, reviewDrafts],
  );

  const shouldShowPanel = focused && query.trim().length > 0;

  return (
    <header className="sticky top-0 z-20 border-b border-[var(--border)] bg-white/95 backdrop-blur">
      <div className="flex h-16 items-center gap-3 px-4 sm:px-6">
        <AppSidebar showDesktop={false} />
        <div className="min-w-0 flex-1">
          {breadcrumb ? (
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--muted-foreground)]">{breadcrumb}</p>
          ) : null}
          <p className="truncate text-sm font-semibold text-[var(--foreground)]">{title}</p>
        </div>
        <div className="relative hidden max-w-md flex-1 items-center md:flex">
          <div className="relative w-full">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted-foreground)]" />
            <Input
              className="pl-9 pr-14"
              placeholder="搜索岗位、面试或笔记"
              value={query}
              onFocus={() => setFocused(true)}
              onBlur={() => window.setTimeout(() => setFocused(false), 120)}
              onChange={(event) => setQuery(event.target.value)}
            />
            <span className="pointer-events-none absolute right-3 top-1/2 inline-flex -translate-y-1/2 items-center gap-1 rounded border border-[var(--border)] px-1.5 py-0.5 text-[10px] text-[var(--muted-foreground)]">
              <Command className="h-3 w-3" />K
            </span>
          </div>

          {shouldShowPanel ? (
            <div className="absolute left-0 top-[calc(100%+0.5rem)] w-full rounded-xl border border-[var(--border)] bg-white p-3 shadow-lg">
              {results.jobs.length === 0 && results.interviews.length === 0 ? (
                <p className="px-2 py-6 text-center text-sm text-[var(--muted-foreground)]">没有找到匹配的岗位或面试记录。</p>
              ) : (
                <div className="space-y-3">
                  {results.jobs.length > 0 ? (
                    <div className="space-y-2">
                      <p className="px-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted-foreground)]">岗位</p>
                      {results.jobs.map((job) => (
                        <Link key={job.id} href={`/jobs/${job.id}`} className="block rounded-lg px-2 py-2 hover:bg-slate-50">
                          <p className="font-medium text-[var(--foreground)]">{job.company} · {job.role}</p>
                          <p className="text-sm text-[var(--muted-foreground)]">{job.nextAction}</p>
                        </Link>
                      ))}
                    </div>
                  ) : null}

                  {results.interviews.length > 0 ? (
                    <div className="space-y-2">
                      <p className="px-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted-foreground)]">面试记录</p>
                      {results.interviews.map((interview) => (
                        <Link key={interview.id} href={`/reviews?jobId=${interview.jobId}`} className="block rounded-lg px-2 py-2 hover:bg-slate-50">
                          <p className="font-medium text-[var(--foreground)]">{interview.title} · {interview.stage}</p>
                          <p className="text-sm text-[var(--muted-foreground)]">{formatDateTime(interview.scheduledAt)}</p>
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </div>
              )}
            </div>
          ) : null}
        </div>
        <Button variant="outline" size="icon" onClick={openNotifications}>
          <Bell className="h-4 w-4" />
          <span className="sr-only">通知</span>
        </Button>
        <Button className="hidden sm:inline-flex" onClick={() => openAddJobDrawer()}>
          添加岗位
        </Button>
      </div>
    </header>
  );
}
