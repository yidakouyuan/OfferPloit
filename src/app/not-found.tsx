import { SearchX } from "lucide-react";

import { EmptyState } from "@/components/app/empty-state";
import { TopHeader } from "@/components/app/top-header";

export default function NotFound() {
  return (
    <>
      <TopHeader title="未找到页面" breadcrumb="OfferPilot / 页面缺失" />
      <main className="px-4 py-6 sm:px-6">
        <EmptyState
          icon={SearchX}
          title="没有找到对应内容"
          description="返回岗位看板，重新选择一个岗位或页面继续操作。"
          actionLabel="返回岗位看板"
          actionHref="/jobs"
          className="min-h-[70vh]"
        />
      </main>
    </>
  );
}
