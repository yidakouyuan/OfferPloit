import { type InterviewFeedback, type Job, type ReviewDraft } from "@/lib/types";

export function generateInterviewFeedback(draft: ReviewDraft, job?: Job): InterviewFeedback {
  const stumbled = toSentences(draft.whereIStumbled);
  const answers = toSentences(draft.myAnswers);
  const questions = toSentences(draft.questionsAsked);
  const roleHint = job ? `${job.company} 的 ${job.role}` : "这场面试";
  const confidenceTone =
    draft.confidence >= 8 ? "整体发挥比较稳" : draft.confidence >= 6 ? "整体还算稳定" : "当前还需要更明确的练习重点";

  const summary =
    stumbled.length > 0
      ? `基于你对 ${roleHint} 的记录，这次最需要加强的是回答结构和关键取舍表达。${confidenceTone}，但卡住的点已经足够明确，适合直接拿来做针对性练习。`
      : `基于你对 ${roleHint} 的记录，这次整体节奏不错。${confidenceTone}，下一步更值得把亮点案例收束成更短、更有结果感的表达。`;

  const strengths = [
    questions.length > 0
      ? `你已经记下了 ${questions.length} 个核心问题，说明面后捕捉信息的能力不错。`
      : "你愿意在面后立即整理记录，这本身就是很强的复盘习惯。",
    answers.length > 0
      ? "回答草稿里已经有可复用的案例素材，接下来重点是压缩表达。"
      : "你已经开始回忆自己的回答路径，后续很容易补成完整复盘。",
  ];

  const weaknesses = [
    stumbled.length > 0
      ? `最明显的薄弱点是：${truncate(stumbled[0], 72)}`
      : "当前记录里对“哪里讲得不够好”还不够具体，建议补一个真实卡住场景。",
    draft.confidence <= 5
      ? "自评信心偏低，建议优先修正最影响稳定性的那一个问题，不要一次修太多点。"
      : "回答里仍然需要更明确地交代背景、取舍和结果，避免停留在泛泛描述。",
  ];

  const nextSteps = [
    stumbled.length > 0
      ? `把“${truncate(stumbled[0], 36)}”改写成一段 60 秒内能讲清楚的标准答案。`
      : "先补一段你最想重答一次的问题，把背景、做法、结果写完整。",
    job
      ? `下次再准备 ${job.company} 相关面试时，优先复用这次的案例，再补一个更量化的结果。`
      : "下次面试前，先练一遍固定回答结构：背景、目标、方案、取舍、结果。",
  ];

  return { summary, strengths, weaknesses, nextSteps };
}

function toSentences(value: string) {
  return value
    .split(/\n+/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function truncate(value: string, max: number) {
  if (value.length <= max) return value;
  return `${value.slice(0, max).trim()}...`;
}
