"use client";

import { useMemo, useState } from "react";
import { BriefcaseBusiness, Filter, LayoutGrid, List, Plus, Search } from "lucide-react";

import { EmptyState } from "@/components/app/empty-state";
import { JobKanban } from "@/components/app/job-kanban";
import { JobsTable } from "@/components/app/jobs-table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { JOB_PRIORITIES } from "@/lib/mock-data";
import { formatJobStatus, formatPriority, formatRoleCategory } from "@/lib/presentation";
import { useAppStore } from "@/lib/store";
import { selectRoleCategories } from "@/lib/store-selectors";
import { type Job, type JobPriority, type JobStatus } from "@/lib/types";

type PipelineView = "board" | "list";
type SortValue = "updated" | "applied" | "company";

export function PipelineWorkspace() {
  const jobs = useAppStore((state) => state.jobs);
  const updateJobStatus = useAppStore((state) => state.updateJobStatus);
  const openAddJobDrawer = useAppStore((state) => state.openAddJobDrawer);
  const [view, setView] = useState<PipelineView>("board");
  const [search, setSearch] = useState("");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [statusFilter, setStatusFilter] = useState<JobStatus | "all">("all");
  const [roleFilter, setRoleFilter] = useState<Job["roleCategory"] | "all">("all");
  const [priorityFilter, setPriorityFilter] = useState<JobPriority | "all">("all");
  const [sortBy, setSortBy] = useState<SortValue>("updated");

  const roleCategories = useMemo(() => selectRoleCategories({ jobs, interviews: [], reviewDrafts: [], notifications: [], dismissedReminderIds: [], profile: { name: "" } }), [jobs]);

  const filteredJobs = useMemo(() => {
    const query = search.trim().toLowerCase();

    return [...jobs]
      .filter((job) => {
        const matchesSearch = query.length === 0 || job.company.toLowerCase().includes(query) || job.role.toLowerCase().includes(query);
        const matchesStatus = statusFilter === "all" || job.status === statusFilter;
        const matchesRole = roleFilter === "all" || job.roleCategory === roleFilter;
        const matchesPriority = priorityFilter === "all" || job.priority === priorityFilter;

        return matchesSearch && matchesStatus && matchesRole && matchesPriority;
      })
      .sort((a, b) => {
        if (sortBy === "company") return a.company.localeCompare(b.company);
        if (sortBy === "applied") return Date.parse(b.appliedDate) - Date.parse(a.appliedDate);
        return Date.parse(b.updatedAt) - Date.parse(a.updatedAt);
      });
  }, [jobs, priorityFilter, roleFilter, search, sortBy, statusFilter]);

  const activeFilters = [
    statusFilter !== "all" ? { label: `状态：${formatJobStatus(statusFilter)}`, reset: () => setStatusFilter("all") } : null,
    roleFilter !== "all" ? { label: `岗位方向：${formatRoleCategory(roleFilter)}`, reset: () => setRoleFilter("all") } : null,
    priorityFilter !== "all" ? { label: `优先级：${formatPriority(priorityFilter)}`, reset: () => setPriorityFilter("all") } : null,
  ].filter(Boolean) as { label: string; reset: () => void }[];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-xl border border-[var(--border)] bg-white p-4">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex flex-1 flex-col gap-4 md:flex-row md:items-center">
            <div className="relative w-full max-w-md">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted-foreground)]" />
              <Input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="搜索公司或岗位"
                className="pl-9"
              />
            </div>

            <div className="flex items-center gap-3">
              <Button variant="outline" onClick={() => setFiltersOpen((current) => !current)}>
                <Filter className="mr-2 h-4 w-4" />
                筛选
              </Button>
              <Select value={sortBy} onValueChange={(value) => setSortBy(value as SortValue)}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="排序方式" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="updated">最近更新</SelectItem>
                  <SelectItem value="applied">最近添加</SelectItem>
                  <SelectItem value="company">公司名称</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3">
            <Tabs value={view} onValueChange={(value) => setView(value as PipelineView)}>
              <TabsList>
                <TabsTrigger value="board">
                  <LayoutGrid className="mr-2 h-4 w-4" />
                  看板
                </TabsTrigger>
                <TabsTrigger value="list">
                  <List className="mr-2 h-4 w-4" />
                  列表
                </TabsTrigger>
              </TabsList>
            </Tabs>

            <Button onClick={() => openAddJobDrawer()}>
              <Plus className="mr-2 h-4 w-4" />
              添加岗位
            </Button>
          </div>
        </div>

        {filtersOpen ? (
          <div className="grid gap-3 rounded-lg border border-[var(--border)] bg-slate-50 p-3 md:grid-cols-3">
            <Select value={statusFilter} onValueChange={(value) => setStatusFilter(value as JobStatus | "all")}>
              <SelectTrigger>
                <SelectValue placeholder="状态" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">全部状态</SelectItem>
                {(["wishlist", "applied", "interviewing", "offer", "rejected"] as JobStatus[]).map((option) => (
                  <SelectItem key={option} value={option}>
                    {formatJobStatus(option)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={roleFilter} onValueChange={(value) => setRoleFilter(value as Job["roleCategory"] | "all")}>
              <SelectTrigger>
                <SelectValue placeholder="岗位方向" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">全部岗位方向</SelectItem>
                {roleCategories.map((role) => (
                  <SelectItem key={role} value={role}>
                    {formatRoleCategory(role)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={priorityFilter} onValueChange={(value) => setPriorityFilter(value as JobPriority | "all")}>
              <SelectTrigger>
                <SelectValue placeholder="优先级" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">全部优先级</SelectItem>
                {JOB_PRIORITIES.map((priority) => (
                  <SelectItem key={priority} value={priority}>
                    {formatPriority(priority)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        ) : null}

        {activeFilters.length > 0 ? (
          <div className="flex flex-wrap items-center gap-2">
            {activeFilters.map((filter) => (
              <button
                key={filter.label}
                onClick={filter.reset}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-slate-50 px-3 py-1 text-xs font-medium text-[var(--muted-foreground)]"
              >
                {filter.label}
                <span className="text-sm leading-none">×</span>
              </button>
            ))}
          </div>
        ) : null}
      </div>

      {filteredJobs.length === 0 ? (
        <EmptyState
          icon={BriefcaseBusiness}
          title="当前筛选下暂无岗位"
          description="试试清空筛选条件，或先添加一个新岗位继续推进。"
          actionLabel="清空筛选"
          onAction={() => {
            setSearch("");
            setStatusFilter("all");
            setRoleFilter("all");
            setPriorityFilter("all");
          }}
          className="min-h-[360px]"
        />
      ) : view === "board" ? (
        <JobKanban jobs={filteredJobs} onQuickAdd={(status) => openAddJobDrawer(status)} />
      ) : (
        <JobsTable jobs={filteredJobs} onStatusChange={updateJobStatus} />
      )}
    </div>
  );
}
