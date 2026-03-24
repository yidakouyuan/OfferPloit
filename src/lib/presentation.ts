import { type EmploymentType, type JobPriority, type JobStatus, type RoleCategory } from "@/lib/types";

export function formatJobStatus(status: JobStatus) {
  if (status === "wishlist") return "意向岗位";
  if (status === "applied") return "已投递";
  if (status === "interviewing") return "面试中";
  if (status === "offer") return "Offer";
  return "未通过";
}

export function formatRoleCategory(value: RoleCategory) {
  if (value === "Frontend") return "前端";
  if (value === "Product") return "产品工程";
  if (value === "Full Stack") return "全栈";
  return "设计系统";
}

export function formatPriority(value: JobPriority) {
  if (value === "high") return "高";
  if (value === "medium") return "中";
  return "低";
}

export function formatEmploymentType(value: EmploymentType) {
  if (value === "Internship") return "实习";
  if (value === "Full-time") return "全职";
  return "合同";
}

export function formatDate(value: string) {
  return new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date(value));
}

export function formatDateTime(value: string) {
  return new Intl.DateTimeFormat("zh-CN", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}

export function formatLongDate(value: string) {
  return new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(value));
}

export function formatRelativeDate(value: string, now = Date.now()) {
  const diffDays = Math.max(0, Math.floor((now - new Date(value).getTime()) / (1000 * 60 * 60 * 24)));
  if (diffDays === 0) return "今天";
  if (diffDays === 1) return "1 天前";
  return `${diffDays} 天前`;
}
