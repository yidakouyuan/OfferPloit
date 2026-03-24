"use client";

import { PageHeader } from "@/components/app/page-header";
import { PipelineWorkspace } from "@/components/app/pipeline-workspace";
import { TopHeader } from "@/components/app/top-header";
import { useAppStore } from "@/lib/store";

export default function JobsPage() {
  const jobs = useAppStore((state) => state.jobs);
  const openAddJobDrawer = useAppStore((state) => state.openAddJobDrawer);

  return (
    <>
      <TopHeader title="岗位看板" breadcrumb="OfferPilot / 岗位看板" />
      <main className="space-y-8 px-4 py-6 sm:px-6">
        <PageHeader
          eyebrow="求职主视图"
          title="岗位看板"
          description={`当前共维护 ${jobs.length} 条岗位记录。你可以在看板和列表之间切换，并且所有变更都会自动保存在本地。`}
          actionLabel="添加岗位"
          actionOnClick={() => openAddJobDrawer()}
        />
        <PipelineWorkspace />
      </main>
    </>
  );
}
