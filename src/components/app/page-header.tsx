import Link from "next/link";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  actionLabel?: string;
  actionHref?: string;
  actionOnClick?: () => void;
  secondaryActionLabel?: string;
  secondaryActionHref?: string;
  secondaryActionOnClick?: () => void;
  tertiaryActionLabel?: string;
  tertiaryActionHref?: string;
  tertiaryActionOnClick?: () => void;
  className?: string;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  actionLabel,
  actionHref,
  actionOnClick,
  secondaryActionLabel,
  secondaryActionHref,
  secondaryActionOnClick,
  tertiaryActionLabel,
  tertiaryActionHref,
  tertiaryActionOnClick,
  className,
}: PageHeaderProps) {
  return (
    <div className={cn("flex flex-col gap-4 border-b border-[var(--border)] pb-6 md:flex-row md:items-end md:justify-between", className)}>
      <div className="space-y-2">
        {eyebrow ? <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted-foreground)]">{eyebrow}</p> : null}
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">{title}</h1>
          {description ? <p className="max-w-2xl text-sm text-[var(--muted-foreground)]">{description}</p> : null}
        </div>
      </div>
      {(actionLabel || secondaryActionLabel || tertiaryActionLabel) ? (
        <div className="flex flex-wrap items-center gap-3">
          {tertiaryActionLabel ? (
            tertiaryActionHref ? (
              <Link
                className="text-sm font-medium text-[var(--muted-foreground)] transition-colors hover:text-[var(--foreground)]"
                href={tertiaryActionHref}
              >
                {tertiaryActionLabel}
              </Link>
            ) : (
              <button className="text-sm font-medium text-[var(--muted-foreground)] transition-colors hover:text-[var(--foreground)]" onClick={tertiaryActionOnClick}>
                {tertiaryActionLabel}
              </button>
            )
          ) : null}
          {secondaryActionLabel ? (
            <Button variant="outline" asChild={Boolean(secondaryActionHref)} onClick={secondaryActionOnClick}>
              {secondaryActionHref ? <Link href={secondaryActionHref}>{secondaryActionLabel}</Link> : secondaryActionLabel}
            </Button>
          ) : null}
          {actionLabel ? (
            <Button asChild={Boolean(actionHref)} onClick={actionOnClick}>
              {actionHref ? <Link href={actionHref}>{actionLabel}</Link> : actionLabel}
            </Button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
