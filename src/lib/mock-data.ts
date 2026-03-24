import {
  type DashboardTask,
  type Interview,
  type Job,
  type JobPriority,
  type NotificationItem,
  type ReviewDraft,
  type RoleCategory,
  type UserProfile,
} from "@/lib/types";

export const ROLE_CATEGORIES: RoleCategory[] = ["Frontend", "Product", "Full Stack", "Design Systems"];
export const JOB_PRIORITIES: JobPriority[] = ["high", "medium", "low"];

export const seedJobs: Job[] = [
  {
    id: "job-stripe-frontend",
    company: "Stripe",
    role: "前端工程师实习生",
    roleCategory: "Frontend",
    location: "San Francisco, CA",
    employmentType: "Internship",
    status: "interviewing",
    priority: "high",
    salaryRange: "$52/hr - $58/hr",
    appliedDate: "2026-03-03",
    updatedAt: "2026-03-22T10:00:00Z",
    source: "官网投递",
    nextAction: "在本周四前补齐 onsite 会聊到的产品实验案例。",
    summary: "产品判断和设计系统经验较匹配，但实验与迭代案例还可以更具体。",
    description:
      "加入 Stripe 产品工程团队，负责注册引导与支付体验的前端实现。团队非常看重 React 基础、跨职能协作能力，以及你是否能把复杂流程整理成清晰、可维护的用户体验。",
    notes:
      "招聘方特别强调产品判断和协作节奏。需要准备一段从问题发现到方案落地的完整案例，最好能顺带讲清楚性能取舍。",
    contact: "Maya Chen（招聘）",
    interviewsCount: 2,
    activity: [
      {
        id: "act-1",
        title: "招聘初筛完成",
        detail: "确认了实习时间、岗位范围，以及为什么想加入 Stripe。",
        timestamp: "2026-03-12T18:30:00Z",
        type: "interview",
      },
      {
        id: "act-2",
        title: "技术面完成",
        detail: "重点聊了 React 状态建模与复杂交互的性能取舍。",
        timestamp: "2026-03-20T17:00:00Z",
        type: "interview",
      },
      {
        id: "act-3",
        title: "Onsite 已安排",
        detail: "3 月 26 日的面试轮次已经排期完成。",
        timestamp: "2026-03-22T10:00:00Z",
        type: "status",
      },
    ],
  },
  {
    id: "job-notion-product",
    company: "Notion",
    role: "产品工程实习生",
    roleCategory: "Product",
    location: "Remote",
    employmentType: "Internship",
    status: "applied",
    priority: "medium",
    salaryRange: "$48/hr - $55/hr",
    appliedDate: "2026-03-10",
    updatedAt: "2026-03-21T08:15:00Z",
    source: "内推",
    nextAction: "周三给招聘同学发一封简短跟进邮件。",
    summary: "内推材料已经提交，申请质量不错，目前在等招聘方回复。",
    description:
      "负责编辑器协作、AI 工作流和工作区基础能力相关功能。岗位强调快速交付，同时要求在工程质量和产品细节之间保持平衡。",
    notes:
      "后续沟通时可以重点强调你在低阻力流程、协作体验和完成度上的经验，尤其是跨设计和产品同步的部分。",
    contact: "Avery Park（招聘协调）",
    interviewsCount: 0,
    activity: [
      {
        id: "act-4",
        title: "已提交申请",
        detail: "通过内推渠道递交了简历和定制化项目经历。",
        timestamp: "2026-03-10T06:00:00Z",
        type: "status",
      },
      {
        id: "act-5",
        title: "内推已确认",
        detail: "前同事补充了你在设计系统协作上的背景。",
        timestamp: "2026-03-11T09:30:00Z",
        type: "note",
      },
    ],
  },
  {
    id: "job-figma-ui",
    company: "Figma",
    role: "UI 工程师",
    roleCategory: "Design Systems",
    location: "New York, NY",
    employmentType: "Full-time",
    status: "offer",
    priority: "high",
    salaryRange: "$165k - $185k",
    appliedDate: "2026-02-14",
    updatedAt: "2026-03-18T14:20:00Z",
    source: "LinkedIn",
    nextAction: "确认 Offer 截止时间，并和其他流程做比较判断。",
    summary: "已经拿到 Offer，在设计协作、原型能力和实现质量上匹配度很高。",
    description:
      "负责编辑器与多人协作场景中复杂界面的工程实现，兼顾设计语言一致性、性能和跨平台体验。",
    notes:
      "Offer 截止到下周一，需要进一步确认搬迁政策、导师机制和团队结构。",
    contact: "Riley Gomez（招聘）",
    interviewsCount: 4,
    activity: [
      {
        id: "act-6",
        title: "Onsite 完成",
        detail: "技术与协作轮反馈整体较好。",
        timestamp: "2026-03-05T20:00:00Z",
        type: "interview",
      },
      {
        id: "act-7",
        title: "收到 Offer",
        detail: "已收到薪酬方案，需要在一周内完成决定。",
        timestamp: "2026-03-18T14:20:00Z",
        type: "status",
      },
    ],
  },
  {
    id: "job-ramp-platform",
    company: "Ramp",
    role: "软件工程师实习生",
    roleCategory: "Full Stack",
    location: "New York, NY",
    employmentType: "Internship",
    status: "wishlist",
    priority: "high",
    salaryRange: "$50/hr - $56/hr",
    appliedDate: "2026-03-23",
    updatedAt: "2026-03-23T03:00:00Z",
    source: "目标清单",
    nextAction: "投递前先补一条更贴近数据工作流的项目经历。",
    summary: "高优先级目标岗位，但简历还缺一条更强的数据分析类项目描述。",
    description:
      "负责面向业务的产品工程工作，覆盖财务自动化界面与内部工具。更适合偏业务理解和数据驱动的工程角色。",
    notes:
      "这周要尽快完成高质量版本的投递。可以先从过往看板或自动化项目里挑一个补强。",
    interviewsCount: 0,
    activity: [
      {
        id: "act-8",
        title: "加入意向岗位",
        detail: "在公司调研阶段加入了目标清单。",
        timestamp: "2026-03-23T03:00:00Z",
        type: "note",
      },
    ],
  },
  {
    id: "job-openai-product",
    company: "OpenAI",
    role: "产品工程师",
    roleCategory: "Product",
    location: "San Francisco, CA",
    employmentType: "Full-time",
    status: "rejected",
    priority: "low",
    salaryRange: "$180k - $210k",
    appliedDate: "2026-01-20",
    updatedAt: "2026-03-02T11:45:00Z",
    source: "官网投递",
    nextAction: "下次遇到系统设计流程题前，先复盘技术表达相关笔记。",
    summary: "虽然进入终面，但在架构表达与结构化沟通上表现不够稳定。",
    description:
      "负责面向用户的 AI 产品，需要兼具产品判断、工程严谨度和快速迭代能力，尤其重视跨团队推进效率。",
    notes:
      "反馈主要集中在表达结构不够清晰，优先级判断和案例说服力还可以更强。",
    interviewsCount: 3,
    activity: [
      {
        id: "act-9",
        title: "终面完成",
        detail: "产品判断不错，但系统设计表达结构还不够完整。",
        timestamp: "2026-02-27T19:00:00Z",
        type: "interview",
      },
      {
        id: "act-10",
        title: "流程结束",
        detail: "终面后团队选择继续推进其他候选人。",
        timestamp: "2026-03-02T11:45:00Z",
        type: "status",
      },
    ],
  },
];

export const seedInterviews: Interview[] = [
  {
    id: "int-1",
    jobId: "job-stripe-frontend",
    title: "技术面",
    stage: "技术轮",
    scheduledAt: "2026-03-20T17:00:00Z",
    interviewer: "Daniel Wu",
    confidence: 7,
    questionsAsked: [
      "如果一个表格需要同时支持筛选和行内编辑，你会怎么做状态建模？",
      "什么情况下 React 渲染会真的成为性能问题？",
      "讲一个你把复杂界面做简单的例子。",
    ],
    myAnswers: [
      "我会拆分本地交互态和服务端数据态，避免一个大对象带来过多联动更新。",
      "我提到会先找真实瓶颈，再判断是否需要 memoization 和更细粒度拆分。",
      "我分享了一个把支付流程拆成渐进式引导的案例。",
    ],
    stumbledOn: ["在谈性能阈值和何时引入缓存策略时，回答还不够明确。"],
    summary: "整体表达扎实，但在性能取舍部分还可以更结构化。",
    strengths: ["设计系统经验贴题。", "能从用户体验角度解释技术决策。"],
    weaknesses: ["性能优化部分缺少更明确的判断框架。"],
    nextSteps: ["补一版性能优化案例。", "用结果导向重写项目经历中的实验案例。"],
  },
  {
    id: "int-2",
    jobId: "job-figma-ui",
    title: "协作面",
    stage: "Onsite",
    scheduledAt: "2026-03-05T20:00:00Z",
    interviewer: "Nina Patel",
    confidence: 8,
    questionsAsked: [
      "需求还在变化时，你通常怎么和设计同学协作？",
      "讲一个高压下排查复杂 UI Bug 的经历。",
    ],
    myAnswers: [
      "我会先对齐目标和约束，再尽快做可讨论的低保真方案。",
      "我讲了通过埋点和复现实验定位渲染异常的过程。",
    ],
    stumbledOn: ["结果数据部分举得还不够具体。"],
    summary: "协作表达成熟，案例可信度高。",
    strengths: ["协作案例完整。", "排查路径清晰。"],
    weaknesses: ["结果指标可以更量化。"],
    nextSteps: ["补两段带结果数据的协作案例。"],
  },
  {
    id: "int-3",
    jobId: "job-openai-product",
    title: "系统设计复盘",
    stage: "终面",
    scheduledAt: "2026-02-27T19:00:00Z",
    interviewer: "Priya Rao",
    confidence: 5,
    questionsAsked: [
      "如果给 AI 写作助手设计用户反馈闭环，你会怎么做？",
      "一个新功能上线时，你如何权衡速度、质量和信任感？",
    ],
    myAnswers: [
      "我先从目标和风险入手，再讨论埋点、灰度、反馈渠道和人工回退。",
      "我提到了速度和质量的平衡，但没有把优先级讲得足够清楚。",
    ],
    stumbledOn: ["系统设计回答的结构不够稳定，风险与约束没有先讲清楚。"],
    summary: "产品直觉不错，但系统设计表达结构偏弱。",
    strengths: ["用户同理心强。"],
    weaknesses: ["约束条件和取舍表达不够有层次。"],
    nextSteps: ["练熟一套固定的系统设计回答框架。"],
  },
];

export const seedReviewDrafts: ReviewDraft[] = [
  {
    id: "draft-ramp-followup",
    jobId: "job-ramp-platform",
    questionsAsked: "准备写一版投递前的自问清单：为什么是 Ramp、为什么是我。",
    myAnswers: "先从业务理解、数据工具经验和执行速度三个角度整理。",
    whereIStumbled: "",
    confidence: 6,
    updatedAt: "2026-03-23T09:30:00Z",
  },
];

export const seedProfile: UserProfile = {
  name: "Alex Xu",
  role: "产品导向前端 / 产品工程候选人",
  location: "Shanghai, China",
  focusArea: "前端、产品工程、设计系统",
  bio: "希望用更清晰的流程管理求职节奏，把每次面试都沉淀成可复用的反馈。",
};

export const seedNotifications: NotificationItem[] = [
  {
    id: "notif-welcome",
    title: "本地演示模式已开启",
    body: "你做的改动会自动保存在浏览器本地，下次刷新后仍会保留。",
    createdAt: "2026-03-24T08:00:00Z",
    kind: "system",
    href: "/dashboard",
    read: false,
  },
];

export const seedDashboardTasks: DashboardTask[] = [
  {
    id: "task-1",
    title: "准备 Stripe onsite 案例",
    context: "重点梳理产品判断、实验思路与性能取舍相关表达。",
    dueLabel: "2 天内完成",
    type: "prep",
    jobId: "job-stripe-frontend",
  },
  {
    id: "task-2",
    title: "跟进 Notion 招聘同学",
    context: "内推材料提交后已经过了 5 天，适合发一封简短跟进邮件。",
    dueLabel: "周三发送",
    type: "follow-up",
    jobId: "job-notion-product",
  },
  {
    id: "task-3",
    title: "复盘 OpenAI 终面记录",
    context: "在下一次系统设计面试前，先把可复用的经验教训整理出来。",
    dueLabel: "今天处理",
    type: "review",
    jobId: "job-openai-product",
  },
];
