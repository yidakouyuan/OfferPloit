import Link from "next/link";
import { type LucideIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
  onAction?: () => void;
  className?: string;
}

export function EmptyState({ icon: Icon, title, description, actionLabel, actionHref, onAction, className }: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex min-h-[240px] flex-col items-center justify-center rounded-xl border border-dashed border-[var(--border)] bg-[var(--card)] px-6 py-10 text-center",
        className,
      )}
    >
      <div className="mb-4 rounded-full border border-[var(--border)] bg-slate-50 p-3.5">
        <Icon className="h-6 w-6 text-[var(--muted-foreground)]" />
      </div>
      <h3 className="text-lg font-semibold tracking-tight text-[var(--foreground)]">{title}</h3>
      <p className="mt-2 max-w-md text-sm leading-6 text-[var(--muted-foreground)]">{description}</p>
      {actionLabel ? (
        <Button variant="outline" className="mt-5" asChild={Boolean(actionHref)} onClick={onAction}>
          {actionHref ? <Link href={actionHref}>{actionLabel}</Link> : actionLabel}
        </Button>
      ) : null}
    </div>
  );
}
