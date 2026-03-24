"use client";

import { useMemo, useState, useTransition } from "react";
import Link from "next/link";
import { AlertTriangle, ArrowLeft, RefreshCcw, Sparkles } from "lucide-react";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Slider } from "@/components/ui/slider";
import { Textarea } from "@/components/ui/textarea";
import { generateInterviewFeedback } from "@/lib/review-feedback";
import { useAppStore } from "@/lib/store";
import { selectDraftForJob, selectJobById } from "@/lib/store-selectors";

type ReviewState = "empty" | "loading" | "generated" | "error";

export function InterviewReviewFlow({ initialJobId }: { initialJobId?: string }) {
  const jobs = useAppStore((state) => state.jobs);
  const interviews = useAppStore((state) => state.interviews);
  const reviewDrafts = useAppStore((state) => state.reviewDrafts);
  const notifications = useAppStore((state) => state.notifications);
  const dismissedReminderIds = useAppStore((state) => state.dismissedReminderIds);
  const profile = useAppStore((state) => state.profile);
  const saveReviewDraft = useAppStore((state) => state.saveReviewDraft);
  const completeReview = useAppStore((state) => state.completeReview);
  const selectedJobId = initialJobId ?? jobs[0]?.id;
  const snapshot = { jobs, interviews, reviewDrafts, notifications, dismissedReminderIds, profile, selectedJobId };
  const job = selectJobById(snapshot, selectedJobId);
  const draft = selectDraftForJob(snapshot, selectedJobId);
  const [questionsAsked, setQuestionsAsked] = useState(draft?.questionsAsked ?? "");
  const [myAnswers, setMyAnswers] = useState(draft?.myAnswers ?? "");
  const [whereIStumbled, setWhereIStumbled] = useState(draft?.whereIStumbled ?? "");
  const [confidence, setConfidence] = useState([draft?.confidence ?? 7]);
  const [interviewer, setInterviewer] = useState("面试官待补充");
  const [stage, setStage] = useState("面试轮次");
  const [reviewState, setReviewState] = useState<ReviewState>("empty");
  const [isPending, startTransition] = useTransition();

  const currentDraft = useMemo(
    () => ({
      id: draft?.id ?? "draft-preview",
      jobId: selectedJobId,
      questionsAsked,
      myAnswers,
      whereIStumbled,
      confidence: confidence[0],
      updatedAt: new Date().toISOString(),
    }),
    [confidence, draft?.id, myAnswers, questionsAsked, selectedJobId, whereIStumbled],
  );

  const generatedFeedback = useMemo(() => generateInterviewFeedback(currentDraft, job), [currentDraft, job]);
  const canGenerate = questionsAsked.trim().length > 0 || myAnswers.trim().length > 0 || whereIStumbled.trim().length > 0;

  function handleSaveDraft() {
    saveReviewDraft({
      jobId: selectedJobId,
      questionsAsked,
      myAnswers,
      whereIStumbled,
      confidence: confidence[0],
    });
  }

  function handleGenerate() {
    if (!selectedJobId || !canGenerate) return;
    setReviewState("loading");

    startTransition(() => {
      window.setTimeout(() => {
        if (whereIStumbled.trim().length < 4 && myAnswers.trim().length < 4) {
          handleSaveDraft();
          setReviewState("error");
          return;
        }

        handleSaveDraft();
        completeReview({
          jobId: selectedJobId,
          title: `${job?.company ?? "岗位"}面试复盘`,
          stage,
          interviewer,
          scheduledAt: new Date().toISOString(),
          draft: currentDraft,
        });
        setReviewState("generated");
      }, 900);
    });
  }

  return (
    <main className="mx-auto max-w-6xl space-y-8 px-4 py-6 sm:px-6">
      <div className="space-y-3">
        <Button variant="ghost" asChild className="w-fit px-0 text-[var(--muted-foreground)]">
          <Link href={job ? `/jobs/${job.id}` : "/jobs"}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            返回岗位详情
          </Link>
        </Button>
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted-foreground)]">专注模式</p>
          <h1 className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">面试复盘：{job ? `${job.company} · ${job.role}` : "本次面试"}</h1>
          <p className="max-w-2xl text-sm text-[var(--muted-foreground)]">趁记忆还清晰时快速记录，再把内容整理成明确的下一步准备动作。</p>
        </div>
      </div>

      <div className={reviewState === "generated" || reviewState === "loading" || reviewState === "error" ? "grid gap-6 xl:grid-cols-[minmax(0,1.05fr)_minmax(320px,0.95fr)]" : "mx-auto max-w-3xl"}>
        <section className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>快速回忆</CardTitle>
              <CardDescription>先把关键内容记下来，重点是保留信息，不是写成正式复盘稿。</CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-sm font-medium">面试轮次</label>
                  <Input value={stage} onChange={(event) => setStage(event.target.value)} placeholder="例如：技术面 / HR 面" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">面试官</label>
                  <Input value={interviewer} onChange={(event) => setInterviewer(event.target.value)} placeholder="例如：Daniel Wu" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">面试官问了什么</label>
                <Textarea value={questionsAsked} onChange={(event) => setQuestionsAsked(event.target.value)} placeholder="例如：对方问了我 React Hooks、状态归属，以及如何排查一个变慢的数据面板。" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">我是怎么回答的</label>
                <Textarea value={myAnswers} onChange={(event) => setMyAnswers(event.target.value)} placeholder="例如：我说明了如何拆分状态、减少重复渲染，以及如何权衡开发效率和可维护性。" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">我卡住的地方</label>
                <Textarea value={whereIStumbled} onChange={(event) => setWhereIStumbled(event.target.value)} placeholder="例如：当对方追问性能阈值和优化优先级时，我的回答开始变得不够具体。" />
                <p className="text-xs text-[var(--muted-foreground)]">尽量写具体一点。一个真实的卡点，往往比一段漂亮但空泛的描述更有帮助。</p>
              </div>
              <div className="space-y-3 rounded-lg border border-[var(--border)] bg-slate-50 p-4">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium">自评信心</label>
                  <span className="text-sm text-[var(--muted-foreground)]">{confidence[0]} / 10</span>
                </div>
                <Slider min={1} max={10} step={1} value={confidence} onValueChange={setConfidence} />
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Button onClick={handleGenerate} disabled={!canGenerate || isPending}>生成洞察</Button>
                <Button variant="outline" onClick={handleSaveDraft}>保存草稿</Button>
                <Button variant="ghost" asChild>
                  <Link href={job ? `/jobs/${job.id}` : "/jobs"}>返回岗位详情</Link>
                </Button>
              </div>
            </CardContent>
          </Card>

          {(reviewState === "generated" || reviewState === "loading" || reviewState === "error" || draft) ? (
            <Accordion type="single" collapsible className="rounded-xl border border-[var(--border)] bg-white px-5">
              <AccordionItem value="raw-notes">
                <AccordionTrigger>原始记录</AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-4 text-sm text-slate-700">
                    <div>
                      <p className="font-medium text-[var(--foreground)]">面试官问了什么</p>
                      <p className="mt-1">{questionsAsked || "暂未记录问题。"}</p>
                    </div>
                    <div>
                      <p className="font-medium text-[var(--foreground)]">我是怎么回答的</p>
                      <p className="mt-1">{myAnswers || "暂未记录回答。"}</p>
                    </div>
                    <div>
                      <p className="font-medium text-[var(--foreground)]">我卡住的地方</p>
                      <p className="mt-1">{whereIStumbled || "暂未记录薄弱点。"}</p>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          ) : null}
        </section>

        {(reviewState === "generated" || reviewState === "loading" || reviewState === "error") && (
          <section className="space-y-6">
            {reviewState === "loading" ? (
              <Card className="bg-indigo-50/50">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-[var(--primary)]" />
                    正在分析面试记录...
                  </CardTitle>
                  <CardDescription>正在把你的记录整理成更聚焦的练习建议。</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Skeleton className="h-4 w-2/3" />
                  <Skeleton className="h-24 w-full" />
                  <Skeleton className="h-24 w-full" />
                  <Skeleton className="h-24 w-full" />
                </CardContent>
              </Card>
            ) : null}

            {reviewState === "error" ? (
              <Card className="border-amber-200 bg-amber-50/70">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 text-amber-700" />
                    洞察生成暂时中断
                  </CardTitle>
                  <CardDescription>你的原始记录已经保存。补充更多细节后，可以随时重新生成。</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm leading-6 text-amber-900">当前记录还不足以给出稳定结论。建议补一段你真正卡住的追问，再点一次“生成洞察”。</p>
                  <div className="flex items-center gap-3">
                    <Button onClick={handleGenerate}>
                      <RefreshCcw className="mr-2 h-4 w-4" />
                      重试生成
                    </Button>
                    <Button variant="outline" onClick={handleSaveDraft}>仅保存草稿</Button>
                  </div>
                </CardContent>
              </Card>
            ) : null}

            {reviewState === "generated" ? (
              <Card className="bg-indigo-50/60">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-[var(--primary)]" />
                    AI 反馈
                  </CardTitle>
                  <CardDescription>这份反馈会根据你当前输入动态生成，并且已经保存到本地共享数据里。</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 text-sm text-slate-700">
                  <div className="rounded-lg border border-indigo-100 bg-white/80 p-4">
                    <p className="font-medium text-[var(--foreground)]">总结</p>
                    <p className="mt-2 leading-6">{generatedFeedback.summary}</p>
                  </div>
                  <div className="rounded-lg border border-[var(--border)] bg-white/80 p-4">
                    <p className="font-medium text-[var(--foreground)]">做得好的地方</p>
                    <ul className="mt-2 space-y-2">
                      {generatedFeedback.strengths.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-lg border border-amber-200 bg-amber-50/80 p-4">
                    <p className="font-medium text-[var(--foreground)]">需要加强的地方</p>
                    <ul className="mt-2 space-y-2">
                      {generatedFeedback.weaknesses.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-lg border border-[var(--border)] bg-white/80 p-4">
                    <p className="font-medium text-[var(--foreground)]">下一步建议</p>
                    <ul className="mt-2 space-y-2">
                      {generatedFeedback.nextSteps.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex items-center gap-3">
                    <Button onClick={handleGenerate}>
                      <RefreshCcw className="mr-2 h-4 w-4" />
                      重新生成
                    </Button>
                    <Button variant="outline" onClick={handleSaveDraft}>更新草稿</Button>
                  </div>
                </CardContent>
              </Card>
            ) : null}
          </section>
        )}
      </div>
    </main>
  );
}
