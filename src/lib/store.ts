"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { seedInterviews, seedJobs, seedNotifications, seedProfile, seedReviewDrafts } from "@/lib/mock-data";
import { generateInterviewFeedback } from "@/lib/review-feedback";
import { formatJobStatus } from "@/lib/presentation";
import { type Interview, type Job, type JobPriority, type JobStatus, type NotificationItem, type ReviewDraft, type UserProfile } from "@/lib/types";

interface AddJobInput {
  company: string;
  role: string;
  roleCategory: Job["roleCategory"];
  status: JobStatus;
  priority: JobPriority;
}

interface CompleteReviewInput {
  jobId: string;
  title: string;
  stage: string;
  interviewer: string;
  scheduledAt: string;
  draft: ReviewDraft;
}

export interface PersistedAppData {
  jobs: Job[];
  interviews: Interview[];
  reviewDrafts: ReviewDraft[];
  profile: UserProfile;
  notifications: NotificationItem[];
  dismissedReminderIds: string[];
  selectedJobId?: string;
}

export interface AppBackupPayload {
  version: 1;
  exportedAt: string;
  data: PersistedAppData;
}

interface AppStoreState extends PersistedAppData {
  hasHydrated: boolean;
  addJobDrawerOpen: boolean;
  addJobPresetStatus?: JobStatus;
  profileDialogOpen: boolean;
  notificationsOpen: boolean;
  setHasHydrated: (value: boolean) => void;
  setSelectedJobId: (jobId?: string) => void;
  openAddJobDrawer: (status?: JobStatus) => void;
  closeAddJobDrawer: () => void;
  openProfileDialog: () => void;
  closeProfileDialog: () => void;
  openNotifications: () => void;
  closeNotifications: () => void;
  addJob: (input: AddJobInput) => string;
  updateJob: (jobId: string, patch: Partial<Job>) => void;
  updateJobStatus: (jobId: string, status: JobStatus) => void;
  saveReviewDraft: (draft: Omit<ReviewDraft, "id" | "updatedAt"> & { jobId?: string }) => string;
  clearReviewDraft: (jobId?: string) => void;
  completeReview: (input: CompleteReviewInput) => string;
  updateProfile: (patch: Partial<UserProfile>) => void;
  markNotificationRead: (id: string) => void;
  resetToDemoData: () => void;
  clearLocalData: () => void;
  importPersistedData: (payload: PersistedAppData) => void;
}

const EMPTY_PROFILE: UserProfile = {
  name: "本地用户",
  role: "本地优先模式",
  location: "当前浏览器",
  focusArea: "尚未设置",
  bio: "你的数据目前只保存在这个浏览器中。",
};

function createDemoData(): PersistedAppData {
  return {
    jobs: seedJobs,
    interviews: seedInterviews,
    reviewDrafts: seedReviewDrafts,
    profile: seedProfile,
    notifications: seedNotifications,
    dismissedReminderIds: [],
    selectedJobId: seedJobs[0]?.id,
  };
}

function createEmptyData(): PersistedAppData {
  return {
    jobs: [],
    interviews: [],
    reviewDrafts: [],
    profile: EMPTY_PROFILE,
    notifications: [],
    dismissedReminderIds: [],
    selectedJobId: undefined,
  };
}

function createUiState() {
  return {
    hasHydrated: false,
    addJobDrawerOpen: false,
    addJobPresetStatus: undefined as JobStatus | undefined,
    profileDialogOpen: false,
    notificationsOpen: false,
  };
}

export function createAppBackup(state: PersistedAppData): AppBackupPayload {
  return {
    version: 1,
    exportedAt: new Date().toISOString(),
    data: state,
  };
}

export function parseAppBackup(input: unknown): PersistedAppData | null {
  if (!input || typeof input !== "object") return null;

  const candidate = input as Partial<AppBackupPayload & PersistedAppData>;
  const payload = "data" in candidate && candidate.data ? candidate.data : candidate;

  if (!payload || typeof payload !== "object") return null;

  const data = payload as Partial<PersistedAppData>;
  if (!Array.isArray(data.jobs) || !Array.isArray(data.interviews) || !Array.isArray(data.reviewDrafts) || !Array.isArray(data.notifications) || !Array.isArray(data.dismissedReminderIds)) {
    return null;
  }

  if (!data.profile || typeof data.profile !== "object") return null;

  return {
    jobs: data.jobs as Job[],
    interviews: data.interviews as Interview[],
    reviewDrafts: data.reviewDrafts as ReviewDraft[],
    profile: data.profile as UserProfile,
    notifications: data.notifications as NotificationItem[],
    dismissedReminderIds: data.dismissedReminderIds as string[],
    selectedJobId: typeof data.selectedJobId === "string" ? data.selectedJobId : undefined,
  };
}

function withUiState(data: PersistedAppData) {
  return {
    ...data,
    ...createUiState(),
  };
}

export const useAppStore = create<AppStoreState>()(
  persist(
    (set, get) => ({
      ...withUiState(createDemoData()),
      setHasHydrated: (value) => set({ hasHydrated: value }),
      setSelectedJobId: (jobId) => set({ selectedJobId: jobId }),
      openAddJobDrawer: (status) => set({ addJobDrawerOpen: true, addJobPresetStatus: status }),
      closeAddJobDrawer: () => set({ addJobDrawerOpen: false, addJobPresetStatus: undefined }),
      openProfileDialog: () => set({ profileDialogOpen: true }),
      closeProfileDialog: () => set({ profileDialogOpen: false }),
      openNotifications: () => set({ notificationsOpen: true }),
      closeNotifications: () => set({ notificationsOpen: false }),
      addJob: (input) => {
        const slug = `${input.company}-${input.role}`.toLowerCase().replace(/[^a-z0-9]+/g, "-");
        const id = `job-${slug}-${Date.now().toString(36)}`;
        const timestamp = new Date().toISOString();

        const newJob: Job = {
          id,
          company: input.company.trim(),
          role: input.role.trim(),
          roleCategory: input.roleCategory,
          location: "Remote",
          employmentType: "Internship",
          status: input.status,
          priority: input.priority,
          salaryRange: "待补充",
          appliedDate: timestamp,
          updatedAt: timestamp,
          source: "快速添加",
          nextAction: "先补齐岗位亮点、投递材料和下一步动作。",
          summary: "这是通过本地演示模式新建的岗位记录。",
          description: "这里可以继续补充职位描述、岗位要求和你自己的准备重点。",
          notes: "建议先记录联系渠道、岗位判断和最值得跟进的动作。",
          interviewsCount: 0,
          activity: [
            {
              id: `activity-${id}`,
              title: "已添加岗位",
              detail: "通过全局添加岗位抽屉创建。",
              timestamp,
              type: "note",
            },
          ],
        };

        set((state) => ({
          jobs: [newJob, ...state.jobs],
          selectedJobId: id,
          addJobDrawerOpen: false,
          addJobPresetStatus: undefined,
        }));

        return id;
      },
      updateJob: (jobId, patch) =>
        set((state) => ({
          jobs: state.jobs.map((job) =>
            job.id === jobId
              ? {
                  ...job,
                  ...patch,
                  updatedAt: new Date().toISOString(),
                }
              : job,
          ),
        })),
      updateJobStatus: (jobId, status) =>
        set((state) => ({
          jobs: state.jobs.map((job) =>
            job.id === jobId
              ? {
                  ...job,
                  status,
                  updatedAt: new Date().toISOString(),
                  activity: [
                    {
                      id: `status-${jobId}-${Date.now().toString(36)}`,
                      title: `状态更新为${formatJobStatus(status)}`,
                      detail: "该变更会同步到看板、列表、详情和洞察页。",
                      timestamp: new Date().toISOString(),
                      type: "status",
                    },
                    ...job.activity,
                  ],
                }
              : job,
          ),
        })),
      saveReviewDraft: (draftInput) => {
        const existing = get().reviewDrafts.find((draft) => draft.jobId === draftInput.jobId);
        const nextDraft: ReviewDraft = {
          id: existing?.id ?? `draft-${Date.now().toString(36)}`,
          ...draftInput,
          updatedAt: new Date().toISOString(),
        };

        set((state) => ({
          reviewDrafts: existing
            ? state.reviewDrafts.map((draft) => (draft.id === existing.id ? nextDraft : draft))
            : [nextDraft, ...state.reviewDrafts],
        }));

        return nextDraft.id;
      },
      clearReviewDraft: (jobId) =>
        set((state) => ({
          reviewDrafts: jobId ? state.reviewDrafts.filter((draft) => draft.jobId !== jobId) : [],
        })),
      completeReview: ({ jobId, title, stage, interviewer, scheduledAt, draft }) => {
        const job = get().jobs.find((item) => item.id === jobId);
        const feedback = generateInterviewFeedback(draft, job);
        const interviewId = `int-${Date.now().toString(36)}`;

        set((state) => ({
          interviews: [
            {
              id: interviewId,
              jobId,
              title,
              stage,
              interviewer,
              scheduledAt,
              confidence: draft.confidence,
              questionsAsked: splitLines(draft.questionsAsked),
              myAnswers: splitLines(draft.myAnswers),
              stumbledOn: splitLines(draft.whereIStumbled),
              summary: feedback.summary,
              strengths: feedback.strengths,
              weaknesses: feedback.weaknesses,
              nextSteps: feedback.nextSteps,
            },
            ...state.interviews,
          ],
          reviewDrafts: state.reviewDrafts.filter((item) => item.jobId !== jobId),
          jobs: state.jobs.map((item) =>
            item.id === jobId
              ? {
                  ...item,
                  status: item.status === "wishlist" || item.status === "applied" ? "interviewing" : item.status,
                  interviewsCount: item.interviewsCount + 1,
                  updatedAt: new Date().toISOString(),
                  nextAction: feedback.nextSteps[0] ?? item.nextAction,
                  summary: feedback.summary,
                  activity: [
                    {
                      id: `interview-${interviewId}`,
                      title: `已记录${title}`,
                      detail: feedback.nextSteps[0] ?? "复盘已生成，可继续根据建议准备下一轮。",
                      timestamp: new Date().toISOString(),
                      type: "interview",
                    },
                    ...item.activity,
                  ],
                }
              : item,
          ),
          notifications: [
            {
              id: `notif-review-${interviewId}`,
              title: `${job?.company ?? "岗位"}复盘已生成`,
              body: "新的结构化反馈已经保存，本地刷新后仍会保留。",
              createdAt: new Date().toISOString(),
              href: `/reviews?jobId=${jobId}`,
              kind: "interview",
              read: false,
            },
            ...state.notifications,
          ],
        }));

        return interviewId;
      },
      updateProfile: (patch) => set((state) => ({ profile: { ...state.profile, ...patch }, profileDialogOpen: false })),
      markNotificationRead: (id) =>
        set((state) => ({
          notifications: state.notifications.map((item) => (item.id === id ? { ...item, read: true } : item)),
          dismissedReminderIds: state.dismissedReminderIds.includes(id) ? state.dismissedReminderIds : [...state.dismissedReminderIds, id],
        })),
      resetToDemoData: () => set(() => ({ ...withUiState(createDemoData()), hasHydrated: true })),
      clearLocalData: () => set(() => ({ ...withUiState(createEmptyData()), hasHydrated: true })),
      importPersistedData: (payload) => set(() => ({ ...withUiState(payload), hasHydrated: true })),
    }),
    {
      name: "offerpilot-app-store",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        jobs: state.jobs,
        interviews: state.interviews,
        reviewDrafts: state.reviewDrafts,
        profile: state.profile,
        notifications: state.notifications,
        dismissedReminderIds: state.dismissedReminderIds,
        selectedJobId: state.selectedJobId,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    },
  ),
);

function splitLines(value: string) {
  return value
    .split(/\n+/)
    .map((item) => item.trim())
    .filter(Boolean);
}
