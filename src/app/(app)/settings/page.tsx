"use client";

import { useMemo, useRef, useState } from "react";
import { Download, Eraser, FileJson, FileSpreadsheet, HardDriveDownload, HardDriveUpload, Info, ShieldCheck, Sparkles, Trash2 } from "lucide-react";

import { PageHeader } from "@/components/app/page-header";
import { TopHeader } from "@/components/app/top-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Toast, ToastClose, ToastDescription, ToastProvider, ToastTitle, ToastViewport } from "@/components/ui/toast";
import { createAppBackup, parseAppBackup, useAppStore } from "@/lib/store";

type ToastMessage = {
  id: string;
  title: string;
  description: string;
  variant?: "default" | "destructive";
};

export default function SettingsPage() {
  const jobs = useAppStore((state) => state.jobs);
  const interviews = useAppStore((state) => state.interviews);
  const reviewDrafts = useAppStore((state) => state.reviewDrafts);
  const profile = useAppStore((state) => state.profile);
  const notifications = useAppStore((state) => state.notifications);
  const dismissedReminderIds = useAppStore((state) => state.dismissedReminderIds);
  const selectedJobId = useAppStore((state) => state.selectedJobId);
  const importPersistedData = useAppStore((state) => state.importPersistedData);
  const resetToDemoData = useAppStore((state) => state.resetToDemoData);
  const clearLocalData = useAppStore((state) => state.clearLocalData);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [clearOpen, setClearOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const exportPayload = useMemo(
    () =>
      createAppBackup({
        jobs,
        interviews,
        reviewDrafts,
        profile,
        notifications,
        dismissedReminderIds,
        selectedJobId,
      }),
    [dismissedReminderIds, interviews, jobs, notifications, profile, reviewDrafts, selectedJobId],
  );

  function pushToast(message: Omit<ToastMessage, "id">) {
    const id = `toast-${Date.now().toString(36)}`;
    setToasts((current) => [...current, { id, ...message }]);
  }

  function exportJson() {
    downloadBlob(JSON.stringify(exportPayload, null, 2), "offerpilot-backup.json", "application/json");
    pushToast({ title: "已导出 JSON 备份", description: "当前浏览器中的本地数据已经打包为备份文件。建议妥善保存。" });
  }

  function exportJobsCsv() {
    const header = ["公司", "岗位", "状态", "投递日期", "下一步动作"];
    const rows = jobs.map((job) => [job.company, job.role, job.status, job.appliedDate, job.nextAction]);
    downloadBlob(toCsv([header, ...rows]), "offerpilot-jobs.csv", "text/csv;charset=utf-8");
    pushToast({ title: "已导出岗位 CSV", description: "岗位数据已导出，适合做简单备份或演示分享。" });
  }

  function exportInterviewsCsv() {
    const header = ["岗位 ID", "标题", "轮次", "时间", "信心分", "总结"];
    const rows = interviews.map((interview) => [
      interview.jobId,
      interview.title,
      interview.stage,
      interview.scheduledAt,
      String(interview.confidence),
      interview.summary,
    ]);
    downloadBlob(toCsv([header, ...rows]), "offerpilot-interviews.csv", "text/csv;charset=utf-8");
    pushToast({ title: "已导出面试 CSV", description: "面试记录已导出，适合做演示或轻量归档。" });
  }

  async function handleImport(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      const text = await file.text();
      const parsed = parseAppBackup(JSON.parse(text));
      if (!parsed) {
        pushToast({ title: "导入失败", description: "文件格式不兼容，未能识别为 OfferPilot 本地备份。", variant: "destructive" });
        return;
      }

      importPersistedData(parsed);
      pushToast({ title: "已恢复本地备份", description: "备份内容已经导入到当前浏览器，并会继续自动保存。" });
    } catch {
      pushToast({ title: "导入失败", description: "无法读取该文件，请确认它是有效的 JSON 备份。", variant: "destructive" });
    } finally {
      event.target.value = "";
    }
  }

  function handleClearData() {
    clearLocalData();
    setClearOpen(false);
    pushToast({ title: "已清空此设备上的本地数据", description: "岗位、复盘、草稿、通知和个人资料都已重置。你可以随时重新加载 demo 数据。" });
  }

  function handleLoadDemoData() {
    resetToDemoData();
    pushToast({ title: "已加载演示数据", description: "当前浏览器已恢复到演示模式，适合继续探索或展示产品。" });
  }

  return (
    <ToastProvider swipeDirection="right">
      <TopHeader title="设置" breadcrumb="OfferPilot / 设置" />
      <main className="space-y-8 px-4 py-6 sm:px-6">
        <PageHeader
          eyebrow="本地优先"
          title="设置与隐私"
          description="这里用于管理当前浏览器中的本地数据、备份方式和演示模式。整个 MVP 目前不会自动把数据上传到服务器。"
        />

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(320px,0.8fr)]">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-[var(--primary)]" />
                  隐私与存储
                </CardTitle>
                <CardDescription>明确告诉用户数据在哪里、不会去哪里，以及应该如何保护自己的备份。</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 text-sm leading-6 text-slate-700">
                <div className="inline-flex rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
                  当前模式：仅存储在此浏览器
                </div>
                <p>岗位、面试复盘、草稿、洞察所需数据以及个人设置，当前都保存在你正在使用的这个浏览器里。</p>
                <p>这些数据不会自动上传到服务器，也不会自动同步到其他设备。</p>
                <p>如果你清除了浏览器存储、换了设备，或者使用无痕窗口，数据可能会丢失。建议定期导出备份。</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <HardDriveDownload className="h-4 w-4 text-[var(--primary)]" />
                  数据管理
                </CardTitle>
                <CardDescription>导出、导入和清理当前设备上的本地数据。</CardDescription>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="rounded-xl border border-[var(--border)] bg-slate-50 p-4">
                  <p className="font-medium text-[var(--foreground)]">导出本地备份</p>
                  <p className="mt-1 text-sm leading-6 text-[var(--muted-foreground)]">JSON 备份会包含恢复当前会话所需的全部实体数据；CSV 更适合快速查看或分享演示数据。</p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <Button onClick={exportJson}>
                      <FileJson className="mr-2 h-4 w-4" />
                      导出 JSON 备份
                    </Button>
                    <Button variant="outline" onClick={exportJobsCsv}>
                      <FileSpreadsheet className="mr-2 h-4 w-4" />
                      导出岗位 CSV
                    </Button>
                    <Button variant="outline" onClick={exportInterviewsCsv}>
                      <Download className="mr-2 h-4 w-4" />
                      导出面试 CSV
                    </Button>
                  </div>
                </div>

                <div className="rounded-xl border border-[var(--border)] bg-slate-50 p-4">
                  <p className="font-medium text-[var(--foreground)]">导入本地备份</p>
                  <p className="mt-1 text-sm leading-6 text-[var(--muted-foreground)]">支持导入之前导出的 JSON 备份。导入后会覆盖当前浏览器中的本地数据。</p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <Button variant="outline" onClick={() => fileInputRef.current?.click()}>
                      <HardDriveUpload className="mr-2 h-4 w-4" />
                      导入 JSON 备份
                    </Button>
                    <input ref={fileInputRef} type="file" accept="application/json,.json" className="hidden" onChange={handleImport} />
                  </div>
                </div>

                <div className="rounded-xl border border-rose-200 bg-rose-50 p-4">
                  <p className="font-medium text-rose-900">清空此设备上的本地数据</p>
                  <p className="mt-1 text-sm leading-6 text-rose-800">这会重置岗位、复盘、草稿、通知和个人资料。该操作只影响当前浏览器，不会影响其他设备。</p>
                  <div className="mt-4">
                    <Button variant="outline" className="border-rose-300 text-rose-700 hover:bg-rose-100" onClick={() => setClearOpen(true)}>
                      <Trash2 className="mr-2 h-4 w-4" />
                      清空本地数据
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-[var(--primary)]" />
                  演示模式
                </CardTitle>
                <CardDescription>适合探索产品流程、准备作品集演示或把当前浏览器恢复到稳定的示例状态。</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm leading-6 text-slate-700">演示模式会加载一套示例岗位、面试和通知数据，方便你快速展示体验。它不适合存放私人真实数据。</p>
                <div className="flex flex-wrap gap-3">
                  <Button onClick={handleLoadDemoData}>加载演示数据</Button>
                  <Button variant="outline" onClick={handleLoadDemoData}>
                    <Eraser className="mr-2 h-4 w-4" />
                    重置为演示状态
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Info className="h-4 w-4 text-[var(--primary)]" />
                  当前版本说明
                </CardTitle>
                <CardDescription>让用户清楚知道这是什么、还不是什么。</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 text-sm leading-6 text-slate-700">
                <p>OfferPilot 目前是一个本地优先的 MVP / Demo，重点在于展示求职管理、复盘和洞察流程。</p>
                <p>账号系统、云同步和跨设备同步当前都还没有启用。</p>
                <p>如果你希望保留当前进度，请定期导出 JSON 备份。</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>当前本地数据概览</CardTitle>
                <CardDescription>帮助用户确认当前设备里到底存了什么。</CardDescription>
              </CardHeader>
              <CardContent className="grid gap-3 text-sm">
                <SummaryRow label="岗位记录" value={`${jobs.length} 条`} />
                <SummaryRow label="面试复盘" value={`${interviews.length} 条`} />
                <SummaryRow label="复盘草稿" value={`${reviewDrafts.length} 条`} />
                <SummaryRow label="通知与提醒" value={`${notifications.length} 条`} />
                <SummaryRow label="当前资料名称" value={profile.name} />
              </CardContent>
            </Card>
          </div>
        </div>

        <Dialog open={clearOpen} onOpenChange={setClearOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>确认清空本地数据？</DialogTitle>
              <DialogDescription>这会清空当前浏览器中的岗位、面试复盘、草稿、通知和个人资料。建议先导出 JSON 备份。</DialogDescription>
            </DialogHeader>
            <div className="flex items-center gap-3">
              <Button className="bg-rose-600 hover:bg-rose-700" onClick={handleClearData}>确认清空</Button>
              <Button variant="outline" onClick={() => setClearOpen(false)}>取消</Button>
            </div>
          </DialogContent>
        </Dialog>
      </main>

      {toasts.map((toast) => (
        <Toast key={toast.id} open onOpenChange={(open) => !open && setToasts((current) => current.filter((item) => item.id !== toast.id))} variant={toast.variant}>
          <div className="pr-6">
            <ToastTitle>{toast.title}</ToastTitle>
            <ToastDescription>{toast.description}</ToastDescription>
          </div>
          <ToastClose />
        </Toast>
      ))}
      <ToastViewport />
    </ToastProvider>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between rounded-lg border border-[var(--border)] bg-slate-50 px-4 py-3">
      <span className="text-[var(--muted-foreground)]">{label}</span>
      <span className="font-medium text-[var(--foreground)]">{value}</span>
    </div>
  );
}

function downloadBlob(content: string, filename: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

function toCsv(rows: string[][]) {
  return rows
    .map((row) =>
      row
        .map((cell) => `"${String(cell ?? "").replaceAll('"', '""')}"`)
        .join(","),
    )
    .join("\n");
}
