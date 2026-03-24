"use client";

import { useMemo, useState } from "react";
import { Bell, Plus, UserRound } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";
import { JOB_PRIORITIES, ROLE_CATEGORIES } from "@/lib/mock-data";
import { formatJobStatus, formatPriority, formatRoleCategory } from "@/lib/presentation";
import { useAppStore } from "@/lib/store";
import { selectNotifications } from "@/lib/store-selectors";
import { type Job, type JobPriority, type JobStatus, type NotificationItem, type UserProfile } from "@/lib/types";

export function AppOverlays() {
  const hasHydrated = useAppStore((state) => state.hasHydrated);
  const addJobDrawerOpen = useAppStore((state) => state.addJobDrawerOpen);
  const addJobPresetStatus = useAppStore((state) => state.addJobPresetStatus);
  const closeAddJobDrawer = useAppStore((state) => state.closeAddJobDrawer);
  const addJob = useAppStore((state) => state.addJob);
  const profileDialogOpen = useAppStore((state) => state.profileDialogOpen);
  const closeProfileDialog = useAppStore((state) => state.closeProfileDialog);
  const updateProfile = useAppStore((state) => state.updateProfile);
  const profile = useAppStore((state) => state.profile);
  const notificationsOpen = useAppStore((state) => state.notificationsOpen);
  const closeNotifications = useAppStore((state) => state.closeNotifications);
  const markNotificationRead = useAppStore((state) => state.markNotificationRead);
  const jobs = useAppStore((state) => state.jobs);
  const interviews = useAppStore((state) => state.interviews);
  const reviewDrafts = useAppStore((state) => state.reviewDrafts);
  const notifications = useAppStore((state) => state.notifications);
  const dismissedReminderIds = useAppStore((state) => state.dismissedReminderIds);

  const notificationFeed = useMemo(
    () => selectNotifications({ jobs, interviews, reviewDrafts, notifications, dismissedReminderIds, profile, selectedJobId: undefined }),
    [dismissedReminderIds, interviews, jobs, notifications, profile, reviewDrafts],
  );

  if (!hasHydrated) return null;

  return (
    <>
      <AddJobDrawer
        open={addJobDrawerOpen}
        presetStatus={addJobPresetStatus}
        onOpenChange={(open) => {
          if (!open) closeAddJobDrawer();
        }}
        onAddJob={addJob}
      />
      <ProfileDialog open={profileDialogOpen} profile={profile} onOpenChange={closeProfileDialog} onSave={updateProfile} />
      <NotificationSheet
        open={notificationsOpen}
        items={notificationFeed}
        onOpenChange={(open) => {
          if (!open) closeNotifications();
        }}
        onMarkRead={markNotificationRead}
      />
    </>
  );
}

function AddJobDrawer({
  open,
  presetStatus,
  onOpenChange,
  onAddJob,
}: {
  open: boolean;
  presetStatus?: JobStatus;
  onOpenChange: (open: boolean) => void;
  onAddJob: (input: { company: string; role: string; roleCategory: Job["roleCategory"]; status: JobStatus; priority: JobPriority }) => string;
}) {
  return (
    <Sheet
      open={open}
      onOpenChange={(nextOpen) => {
        onOpenChange(nextOpen);
      }}
    >
      <SheetContent side="right" className="sm:max-w-md">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <Plus className="h-4 w-4" />
            添加岗位
          </SheetTitle>
          <SheetDescription>先记录最关键的信息，其他内容稍后再补，不用离开当前页面。</SheetDescription>
        </SheetHeader>
        <AddJobDrawerBody key={`${presetStatus ?? "wishlist"}-${open ? "open" : "closed"}`} presetStatus={presetStatus} onAddJob={onAddJob} />
      </SheetContent>
    </Sheet>
  );
}

function AddJobDrawerBody({
  presetStatus,
  onAddJob,
}: {
  presetStatus?: JobStatus;
  onAddJob: (input: { company: string; role: string; roleCategory: Job["roleCategory"]; status: JobStatus; priority: JobPriority }) => string;
}) {
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [roleCategory, setRoleCategory] = useState<Job["roleCategory"]>("Frontend");
  const [status, setStatus] = useState<JobStatus>(presetStatus ?? "wishlist");
  const [priority, setPriority] = useState<JobPriority>("high");

  function reset(nextStatus = presetStatus ?? "wishlist") {
    setCompany("");
    setRole("");
    setRoleCategory("Frontend");
    setStatus(nextStatus);
    setPriority("high");
  }

  function handleSubmit() {
    if (!company.trim() || !role.trim()) return;
    onAddJob({ company, role, roleCategory, status, priority });
    reset();
  }

  return (
    <div className="mt-6 space-y-4">
      <div className="space-y-2">
        <label className="text-sm font-medium text-[var(--foreground)]">公司</label>
        <Input value={company} onChange={(event) => setCompany(event.target.value)} placeholder="例如：Stripe" />
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium text-[var(--foreground)]">岗位</label>
        <Input value={role} onChange={(event) => setRole(event.target.value)} placeholder="例如：前端工程师实习生" />
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium text-[var(--foreground)]">岗位方向</label>
        <Select value={roleCategory} onValueChange={(value) => setRoleCategory(value as Job["roleCategory"])}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {ROLE_CATEGORIES.map((option) => (
              <SelectItem key={option} value={option}>
                {formatRoleCategory(option)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <label className="text-sm font-medium text-[var(--foreground)]">初始状态</label>
          <Select value={status} onValueChange={(value) => setStatus(value as JobStatus)}>
            <SelectTrigger>
              <SelectValue />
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
        <div className="space-y-2">
          <label className="text-sm font-medium text-[var(--foreground)]">优先级</label>
          <Select value={priority} onValueChange={(value) => setPriority(value as JobPriority)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {JOB_PRIORITIES.map((option) => (
                <SelectItem key={option} value={option}>
                  {formatPriority(option)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="rounded-lg border border-[var(--border)] bg-slate-50 p-4 text-sm text-[var(--muted-foreground)]">
        当前演示模式只做本地保存，不接入抓取、解析或真实 AI 提取能力。
      </div>

      <div className="flex items-center gap-3">
        <Button onClick={handleSubmit}>添加岗位</Button>
        <Button variant="outline" onClick={() => reset()}>
          重置
        </Button>
      </div>
    </div>
  );
}

function ProfileDialog({
  open,
  profile,
  onOpenChange,
  onSave,
}: {
  open: boolean;
  profile: UserProfile;
  onOpenChange: () => void;
  onSave: (patch: Partial<UserProfile>) => void;
}) {
  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) onOpenChange();
      }}
    >
      <DialogContent>
        <ProfileDialogBody key={`${profile.name}-${profile.role}-${open ? "open" : "closed"}`} profile={profile} onSave={onSave} onClose={onOpenChange} />
      </DialogContent>
    </Dialog>
  );
}

function ProfileDialogBody({
  profile,
  onSave,
  onClose,
}: {
  profile: UserProfile;
  onSave: (patch: Partial<UserProfile>) => void;
  onClose: () => void;
}) {
  const [form, setForm] = useState(profile);

  return (
    <>
      <DialogHeader>
        <DialogTitle className="flex items-center gap-2">
          <UserRound className="h-4 w-4" />
          编辑个人资料
        </DialogTitle>
        <DialogDescription>这些信息只保存在本地，用来让演示数据更像真实的个人工作台。</DialogDescription>
      </DialogHeader>

      <div className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium">姓名</label>
          <Input value={form.name} onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))} />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium">当前定位</label>
          <Input value={form.role} onChange={(event) => setForm((current) => ({ ...current, role: event.target.value }))} />
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <label className="text-sm font-medium">所在地</label>
            <Input value={form.location} onChange={(event) => setForm((current) => ({ ...current, location: event.target.value }))} />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">重点方向</label>
            <Input value={form.focusArea} onChange={(event) => setForm((current) => ({ ...current, focusArea: event.target.value }))} />
          </div>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium">简介</label>
          <Textarea value={form.bio} onChange={(event) => setForm((current) => ({ ...current, bio: event.target.value }))} />
        </div>
        <div className="flex items-center gap-3">
          <Button onClick={() => onSave(form)}>保存资料</Button>
          <Button variant="outline" onClick={onClose}>关闭</Button>
        </div>
      </div>
    </>
  );
}

function NotificationSheet({
  open,
  items,
  onOpenChange,
  onMarkRead,
}: {
  open: boolean;
  items: NotificationItem[];
  onOpenChange: (open: boolean) => void;
  onMarkRead: (id: string) => void;
}) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="sm:max-w-md">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <Bell className="h-4 w-4" />
            通知与提醒
          </SheetTitle>
          <SheetDescription>这些提醒会根据你当前的岗位、复盘和草稿自动生成。</SheetDescription>
        </SheetHeader>

        <div className="mt-6 space-y-3">
          {items.length > 0 ? (
            items.map((item) => (
              <button
                key={item.id}
                onClick={() => onMarkRead(item.id)}
                className="block w-full rounded-xl border border-[var(--border)] p-4 text-left transition-colors hover:bg-slate-50"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <p className="font-medium text-[var(--foreground)]">{item.title}</p>
                    <p className="text-sm leading-6 text-[var(--muted-foreground)]">{item.body}</p>
                  </div>
                  <span className={`mt-1 h-2.5 w-2.5 rounded-full ${item.read ? "bg-slate-200" : "bg-[var(--primary)]"}`} />
                </div>
              </button>
            ))
          ) : (
            <div className="rounded-xl border border-dashed border-[var(--border)] bg-slate-50 p-6 text-sm text-[var(--muted-foreground)]">
              当前没有新的提醒。继续推进岗位或保存复盘后，这里会自动更新。
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
