"use client";

import { useSearchParams } from "next/navigation";

import { InterviewReviewFlow } from "@/components/app/interview-review-flow";
import { TopHeader } from "@/components/app/top-header";

export default function ReviewsPage() {
  const searchParams = useSearchParams();
  const jobId = searchParams.get("jobId") ?? undefined;

  return (
    <>
      <TopHeader title="面试复盘" breadcrumb="OfferPilot / 面试复盘" />
      <InterviewReviewFlow initialJobId={jobId} />
    </>
  );
}
