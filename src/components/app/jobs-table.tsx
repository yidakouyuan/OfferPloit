import Link from "next/link";
import { MoreHorizontal } from "lucide-react";

import { StatusBadge } from "@/components/app/status-badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatDate, formatJobStatus, formatRoleCategory } from "@/lib/presentation";
import { type Job, type JobStatus } from "@/lib/types";

export function JobsTable({
  jobs,
  onStatusChange,
}: {
  jobs: Job[];
  onStatusChange: (jobId: string, nextStatus: JobStatus) => void;
}) {
  return (
    <div className="rounded-xl border border-[var(--border)] bg-white">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>公司</TableHead>
            <TableHead>岗位</TableHead>
            <TableHead>状态</TableHead>
            <TableHead>投递日期</TableHead>
            <TableHead>下一步动作</TableHead>
            <TableHead>操作</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {jobs.map((job) => (
            <TableRow key={job.id}>
              <TableCell>
                <Link href={`/jobs/${job.id}`} className="flex items-center gap-3 font-medium text-[var(--foreground)] hover:underline">
                  <span className="flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border)] bg-slate-50 text-xs font-semibold text-[var(--muted-foreground)]">
                    {job.company.slice(0, 1)}
                  </span>
                  <span>{job.company}</span>
                </Link>
              </TableCell>
              <TableCell>
                <div className="space-y-1">
                  <p className="font-medium text-[var(--foreground)]">{job.role}</p>
                  <p className="text-xs text-[var(--muted-foreground)]">{formatRoleCategory(job.roleCategory)}</p>
                </div>
              </TableCell>
              <TableCell>
                <Select value={job.status} onValueChange={(value) => onStatusChange(job.id, value as JobStatus)}>
                  <SelectTrigger className="w-[168px]">
                    <SelectValue asChild>
                      <StatusBadge status={job.status} />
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
              </TableCell>
              <TableCell>{formatDate(job.appliedDate)}</TableCell>
              <TableCell className="max-w-sm text-[var(--muted-foreground)]">{job.nextAction}</TableCell>
              <TableCell>
                <button
                  aria-label="更多操作"
                  className="rounded-md border border-[var(--border)] p-2 text-[var(--muted-foreground)] transition-colors hover:bg-[var(--muted)]"
                >
                  <MoreHorizontal className="h-4 w-4" />
                </button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
