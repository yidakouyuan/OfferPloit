export type JobStatus = "wishlist" | "applied" | "interviewing" | "offer" | "rejected";
export type JobPriority = "high" | "medium" | "low";
export type EmploymentType = "Internship" | "Full-time" | "Contract";
export type RoleCategory = "Frontend" | "Product" | "Full Stack" | "Design Systems";

export interface JobActivity {
  id: string;
  title: string;
  detail: string;
  timestamp: string;
  type: "status" | "interview" | "note";
}

export interface Job {
  id: string;
  company: string;
  role: string;
  roleCategory: RoleCategory;
  location: string;
  employmentType: EmploymentType;
  status: JobStatus;
  priority: JobPriority;
  salaryRange: string;
  appliedDate: string;
  updatedAt: string;
  source: string;
  nextAction: string;
  summary: string;
  description: string;
  notes: string;
  contact?: string;
  interviewsCount: number;
  activity: JobActivity[];
}

export interface InterviewFeedback {
  summary: string;
  strengths: string[];
  weaknesses: string[];
  nextSteps: string[];
}

export interface Interview {
  id: string;
  jobId: string;
  title: string;
  stage: string;
  scheduledAt: string;
  interviewer: string;
  confidence: number;
  questionsAsked: string[];
  myAnswers: string[];
  stumbledOn: string[];
  summary: string;
  strengths: string[];
  weaknesses: string[];
  nextSteps: string[];
}

export interface ReviewDraft {
  id: string;
  jobId?: string;
  questionsAsked: string;
  myAnswers: string;
  whereIStumbled: string;
  confidence: number;
  updatedAt: string;
}

export interface UserProfile {
  name: string;
  role: string;
  location: string;
  focusArea: string;
  bio: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  createdAt: string;
  href?: string;
  kind: "interview" | "follow-up" | "draft" | "system";
  read: boolean;
}

export interface DashboardStat {
  id: string;
  label: string;
  value: string;
  delta: string;
  tone: "default" | "success" | "warning";
}

export interface DashboardTask {
  id: string;
  title: string;
  context: string;
  dueLabel: string;
  type: "follow-up" | "prep" | "review";
  jobId?: string;
}

export interface PipelinePoint {
  label: string;
  value: number;
}

export interface WeeklyPacePoint {
  week: string;
  applications: number;
}

export interface SkillRadarPoint {
  subject: string;
  score: number;
  benchmark: number;
}

export interface InsightSummary {
  id: string;
  title: string;
  summary: string;
  action: string;
}

export interface InsightsData {
  pipeline: PipelinePoint[];
  weeklyPace: WeeklyPacePoint[];
  radar: SkillRadarPoint[];
  summaries: InsightSummary[];
}
