import {
  type DashboardStat,
  type DashboardTask,
  type InsightSummary,
  type InsightsData,
  type Interview,
  type Job,
  type NotificationItem,
  type ReviewDraft,
} from "@/lib/types";

export interface AppStoreSnapshot {
  jobs: Job[];
  interviews: Interview[];
  reviewDrafts: ReviewDraft[];
  notifications: NotificationItem[];
  dismissedReminderIds: string[];
  profile: { name: string };
  selectedJobId?: string;
}

export function selectJobById(snapshot: AppStoreSnapshot, jobId?: string) {
  if (!jobId) return undefined;
  return snapshot.jobs.find((job) => job.id === jobId);
}

export function selectInterviewsForJob(snapshot: AppStoreSnapshot, jobId?: string) {
  if (!jobId) return [];
  return snapshot.interviews
    .filter((interview) => interview.jobId === jobId)
    .sort((a, b) => Date.parse(b.scheduledAt) - Date.parse(a.scheduledAt));
}

export function selectDraftForJob(snapshot: AppStoreSnapshot, jobId?: string) {
  if (!jobId) return undefined;
  return snapshot.reviewDrafts.find((draft) => draft.jobId === jobId);
}

export function selectRoleCategories(snapshot: AppStoreSnapshot) {
  return Array.from(new Set(snapshot.jobs.map((job) => job.roleCategory)));
}

export function selectRecentActivity(snapshot: AppStoreSnapshot) {
  return snapshot.jobs
    .flatMap((job) =>
      job.activity.map((activity) => ({
        ...activity,
        company: job.company,
        role: job.role,
        jobId: job.id,
      })),
    )
    .sort((a, b) => Date.parse(b.timestamp) - Date.parse(a.timestamp))
    .slice(0, 8);
}

export function selectUpcomingInterviews(snapshot: AppStoreSnapshot) {
  return [...snapshot.interviews]
    .sort((a, b) => Date.parse(a.scheduledAt) - Date.parse(b.scheduledAt))
    .slice(0, 4);
}

export function selectDashboardStats(snapshot: AppStoreSnapshot): DashboardStat[] {
  const activeJobs = snapshot.jobs.filter((job) => job.status !== "rejected").length;
  const interviewing = snapshot.jobs.filter((job) => job.status === "interviewing").length;
  const offers = snapshot.jobs.filter((job) => job.status === "offer").length;
  const drafts = snapshot.reviewDrafts.length;

  return [
    { id: "active", label: "活跃岗位", value: String(activeJobs), delta: `总计 ${snapshot.jobs.length} 条`, tone: "default" },
    { id: "interviewing", label: "面试中", value: String(interviewing), delta: interviewing > 0 ? `待准备 ${interviewing} 项` : "当前暂无", tone: interviewing > 0 ? "warning" : "default" },
    { id: "offers", label: "Offer", value: String(offers), delta: offers > 0 ? "已有结果可比较" : "继续推进", tone: offers > 0 ? "success" : "default" },
    { id: "drafts", label: "复盘草稿", value: String(drafts), delta: drafts > 0 ? "可继续完善" : "暂无草稿", tone: drafts > 0 ? "warning" : "default" },
  ];
}

export function selectDashboardTasks(snapshot: AppStoreSnapshot): DashboardTask[] {
  const upcoming = selectUpcomingInterviews(snapshot).map((interview) => {
    const job = selectJobById(snapshot, interview.jobId);
    return {
      id: `prep-${interview.id}`,
      title: `准备 ${job?.company ?? "面试"}${interview.stage}`,
      context: interview.questionsAsked[0] ?? "回看上一次记录，先把回答结构整理清楚。",
      dueLabel: "优先处理",
      type: "prep" as const,
      jobId: interview.jobId,
    };
  });

  const followUps = snapshot.jobs
    .filter((job) => job.status === "applied" || job.status === "wishlist")
    .sort((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt))
    .slice(0, 2)
    .map((job) => ({
      id: `follow-up-${job.id}`,
      title: `${job.company} · ${job.nextAction}`,
      context: job.summary,
      dueLabel: job.priority === "high" ? "高优先级" : "本周处理",
      type: job.status === "wishlist" ? ("prep" as const) : ("follow-up" as const),
      jobId: job.id,
    }));

  const reviewTasks = snapshot.reviewDrafts.slice(0, 1).map((draft) => {
    const job = selectJobById(snapshot, draft.jobId);
    return {
      id: `draft-${draft.id}`,
      title: `继续完善${job ? `${job.company} 的` : ""}面试复盘`,
      context: "草稿已经保存，下次打开会接着当前内容继续。",
      dueLabel: "随时继续",
      type: "review" as const,
      jobId: draft.jobId,
    };
  });

  return [...upcoming, ...followUps, ...reviewTasks].slice(0, 5);
}

export function selectInsightsData(snapshot: AppStoreSnapshot): InsightsData {
  const applied = snapshot.jobs.filter((job) => job.status !== "wishlist").length;
  const interviewing = snapshot.jobs.filter((job) => job.status === "interviewing" || job.status === "offer").length;
  const offers = snapshot.jobs.filter((job) => job.status === "offer").length;
  const rejected = snapshot.jobs.filter((job) => job.status === "rejected").length;

  const weakSignals = scoreWeakSignals(snapshot.interviews);
  const weeklyBuckets = bucketWeeklyJobs(snapshot.jobs);

  const summaries: InsightSummary[] = [
    {
      id: "summary-stage",
      title: interviewing > offers ? "已经能拿到面试，后段转化还可以再稳一点" : "当前漏斗相对健康，重点是保持节奏",
      summary:
        interviewing > offers
          ? "你已经能稳定推进到面试阶段，说明简历与投递方向基本有效。接下来更值得投入的是技术表达、结构化回答和复盘沉淀。"
          : "当前的岗位节奏和转化都还不错，下一步重点是持续维护高质量投递，不要让高优先级岗位掉出节奏。",
      action: interviewing > offers ? "优先复盘最近 2 次面试，把薄弱点收束成固定回答模板。" : "继续维持每周稳定投递，并把 Offer 相关比较标准整理清楚。",
    },
    {
      id: "summary-focus",
      title: `当前最需要补强的是${weakSignals[0]?.subject ?? "系统表达"}`,
      summary: "把练习范围缩小到一个最薄弱的能力维度，通常比盲目多投更容易带来下一轮结果。",
      action: `建议下一轮优先围绕“${weakSignals[0]?.subject ?? "系统表达"}”做针对性练习，再带着新框架去下一场面试。`,
    },
  ];

  return {
    pipeline: [
      { label: "意向岗位", value: snapshot.jobs.filter((job) => job.status === "wishlist").length },
      { label: "已投递", value: applied },
      { label: "面试中", value: interviewing },
      { label: "Offer", value: offers },
      { label: "未通过", value: rejected },
    ],
    weeklyPace: weeklyBuckets,
    radar: weakSignals,
    summaries,
  };
}

export function selectSearchResults(snapshot: AppStoreSnapshot, query: string) {
  const keyword = query.trim().toLowerCase();
  if (!keyword) return { jobs: [], interviews: [] };

  const jobs = snapshot.jobs.filter(
    (job) =>
      job.company.toLowerCase().includes(keyword) ||
      job.role.toLowerCase().includes(keyword) ||
      job.notes.toLowerCase().includes(keyword),
  );

  const interviews = snapshot.interviews.filter(
    (interview) =>
      interview.title.toLowerCase().includes(keyword) ||
      interview.stage.toLowerCase().includes(keyword) ||
      interview.summary.toLowerCase().includes(keyword) ||
      interview.questionsAsked.join(" ").toLowerCase().includes(keyword),
  );

  return { jobs: jobs.slice(0, 5), interviews: interviews.slice(0, 5) };
}

export function selectNotifications(snapshot: AppStoreSnapshot) {
  const reminders: NotificationItem[] = [];

  snapshot.interviews.slice(0, 3).forEach((interview) => {
    const job = selectJobById(snapshot, interview.jobId);
    reminders.push({
      id: `reminder-interview-${interview.id}`,
      title: `${job?.company ?? "面试"} · ${interview.title}`,
      body: `最近一次${interview.stage}已记录，记得把收获沉淀到下一步练习里。`,
      createdAt: interview.scheduledAt,
      href: `/reviews?jobId=${interview.jobId}`,
      kind: "interview",
      read: snapshot.dismissedReminderIds.includes(`reminder-interview-${interview.id}`),
    });
  });

  snapshot.reviewDrafts.slice(0, 2).forEach((draft) => {
    const job = selectJobById(snapshot, draft.jobId);
    reminders.push({
      id: `reminder-draft-${draft.id}`,
      title: `${job?.company ?? "面试"}草稿待完善`,
      body: "你的复盘草稿已保存在本地，下次可以直接继续补全。",
      createdAt: draft.updatedAt,
      href: draft.jobId ? `/reviews?jobId=${draft.jobId}` : "/reviews",
      kind: "draft",
      read: snapshot.dismissedReminderIds.includes(`reminder-draft-${draft.id}`),
    });
  });

  return [...reminders, ...snapshot.notifications]
    .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt))
    .slice(0, 8);
}

function scoreWeakSignals(interviews: Interview[]) {
  const confidenceAverage = interviews.length
    ? interviews.reduce((sum, interview) => sum + interview.confidence, 0) / interviews.length
    : 0;
  const stumbleCount = interviews.reduce((sum, interview) => sum + interview.stumbledOn.length, 0);

  return [
    { subject: "系统设计", score: Math.max(42, 76 - stumbleCount * 4), benchmark: 75 },
    { subject: "行为表达", score: Math.min(92, Math.round(confidenceAverage * 10) + 8), benchmark: 76 },
    { subject: "技术实现", score: Math.max(48, Math.round(confidenceAverage * 9)), benchmark: 74 },
    { subject: "产品判断", score: 82, benchmark: 72 },
    { subject: "沟通结构", score: Math.max(46, 80 - stumbleCount * 3), benchmark: 74 },
  ];
}

function bucketWeeklyJobs(jobs: Job[]) {
  const sorted = [...jobs].sort((a, b) => Date.parse(a.appliedDate) - Date.parse(b.appliedDate));
  const groups = sorted.reduce<Record<string, number>>((acc, job) => {
    const date = new Date(job.appliedDate);
    const key = `${date.getUTCFullYear()}-${date.getUTCMonth() + 1}-${Math.ceil(date.getUTCDate() / 7)}`;
    acc[key] = (acc[key] ?? 0) + 1;
    return acc;
  }, {});

  const entries = Object.entries(groups).slice(-4);
  return entries.map(([, applications], index) => ({
    week: `第 ${index + 1} 周`,
    applications,
  }));
}
