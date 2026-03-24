import { JobDetailView } from "@/components/app/job-detail-view";
import { TopHeader } from "@/components/app/top-header";

export default async function JobDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  return (
    <>
      <TopHeader title="岗位详情" breadcrumb="OfferPilot / 岗位看板 / 岗位详情" />
      <JobDetailView jobId={id} />
    </>
  );
}
