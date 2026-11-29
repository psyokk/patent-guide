"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  type Action,
  type Level,
  type ProtectionType,
  TOTAL_STEPS,
  collectActions,
  levelLabel,
  otherRightsResult,
  overallLevel,
  patentQuestions,
  resultCopy,
  typeLabel,
  typeQuestion,
} from "@/lib/guide-data";

type Phase = "type" | "question" | "result";
type Status = Level | "info" | "current" | "todo" | "done";

const ease = [0.22, 1, 0.36, 1] as const;
const marks = ["①", "②", "③", "④", "⑤"];

const tone: Record<Level | "info", { text: string; bg: string; dot: string }> = {
  ok: { text: "text-ok", bg: "bg-ok-soft", dot: "bg-ok" },
  check: { text: "text-check", bg: "bg-check-soft", dot: "bg-check" },
  risk: { text: "text-risk", bg: "bg-risk-soft", dot: "bg-risk" },
  info: { text: "text-ink-2", bg: "bg-paper", dot: "bg-ink-3" },
};

const otherStamp: Record<Exclude<ProtectionType, "invention">, string> = {
  design: "디자인권",
  trademark: "상표권",
  mixed: "복합 출원",
};

export default function Diagnosis() {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("type");
  const [type, setType] = useState<ProtectionType | null>(null);
  /** 특허 요건 질문을 거치는 중인지 (기술을 골랐거나, 다른 권리 결과에서 이어서 진단) */
  const [patentMode, setPatentMode] = useState(false);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<(number | undefined)[]>([]);
  /** 결과 화면에서 답을 고치러 온 경우: 고르고 나면 결과로 돌아감 */
  const [editing, setEditing] = useState(false);
  const [direction, setDirection] = useState<1 | -1>(1);

  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const interacted = useRef(false);
  const inView = useRef(false);

  const step = phase === "type" ? 0 : phase === "question" ? index + 1 : TOTAL_STEPS;
  const cardKey = phase === "question" ? `q-${index}` : `${phase}-${patentMode}`;

  // 카드가 바뀌면 제목으로 초점을 옮기고, 카드 윗부분이 화면 밖이면 끌어올림
  useEffect(() => {
    if (!interacted.current) return;
    const id = window.setTimeout(
      () => {
        headingRef.current?.focus({ preventScroll: true });
        const top = cardRef.current?.getBoundingClientRect().top ?? 0;
        if (top < 64) {
          window.scrollTo({
            top: window.scrollY + top - 80,
            behavior: reduce ? "auto" : "smooth",
          });
        }
      },
      reduce ? 0 : 380,
    );
    return () => window.clearTimeout(id);
  }, [cardKey, reduce]);

  function go(next: () => void, dir: 1 | -1) {
    interacted.current = true;
    setDirection(dir);
    next();
  }

  function chooseType(value: ProtectionType) {
    go(() => {
      if (value !== type) setAnswers([]);
      setType(value);
      setIndex(0);
      setEditing(false);
      if (value === "invention") {
        setPatentMode(true);
        setPhase("question");
      } else {
        setPatentMode(false);
        setPhase("result");
      }
    }, 1);
  }

  function continueToPatent() {
    go(() => {
      setPatentMode(true);
      setIndex(0);
      setPhase("question");
    }, 1);
  }

  function chooseOption(optionIndex: number) {
    go(() => {
      const next = [...answers];
      next[index] = optionIndex;
      setAnswers(next);
      const complete = patentQuestions.every((_, i) => next[i] !== undefined);
      if (editing && complete) {
        setEditing(false);
        setPhase("result");
      } else if (index + 1 < patentQuestions.length) {
        setIndex(index + 1);
      } else {
        setEditing(false);
        setPhase("result");
      }
    }, 1);
  }

  function jumpTo(target: number) {
    // target 0 = 보호 수단, 1..n = 특허 질문, TOTAL_STEPS = 결과
    go(
      () => {
        if (target === 0) {
          setPhase("type");
          setEditing(false);
        } else if (target === TOTAL_STEPS) {
          setEditing(false);
          setPhase("result");
        } else {
          setEditing(phase === "result" || editing);
          setIndex(target - 1);
          setPhase("question");
        }
      },
      target < step ? -1 : 1,
    );
  }

  function goBack() {
    go(() => {
      if (phase === "result") {
        if (patentMode) {
          setPhase("question");
          setIndex(patentQuestions.length - 1);
        } else setPhase("type");
      } else if (phase === "question") {
        if (index === 0) {
          setPhase(type === "invention" ? "type" : "result");
          if (type !== "invention") setPatentMode(false);
        } else setIndex(index - 1);
      }
    }, -1);
  }

  function restart() {
    go(() => {
      setPhase("type");
      setType(null);
      setPatentMode(false);
      setAnswers([]);
      setIndex(0);
      setEditing(false);
    }, -1);
  }

  // 숫자 키(1–5)로 보기 선택: 진단 영역이 화면에 보일 때만
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => (inView.current = e.isIntersecting), {
      threshold: 0.35,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (!inView.current || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.target instanceof HTMLElement && e.target.closest("input, textarea, select")) return;
      const n = Number(e.key);
      if (!Number.isInteger(n) || n < 1) return;
      if (phase === "type" && n <= typeQuestion.options.length) {
        chooseType(typeQuestion.options[n - 1].value);
      } else if (phase === "question" && n <= patentQuestions[index].options.length) {
        chooseOption(n - 1);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  // 진행 목록에 쓸 단계별 상태
  const steps: { label: string; status: Status; reachable: boolean }[] = [
    {
      label: typeQuestion.concept,
      status: step === 0 && phase !== "result" ? "current" : type ? "done" : "todo",
      reachable: true,
    },
    ...patentQuestions.map((q, i) => {
      const a = answers[i];
      const answered = patentMode && a !== undefined;
      const isCurrent = phase === "question" && index === i;
      const level: Status = q.informational ? "info" : answered ? q.options[a].level : "todo";
      return {
        label: q.concept,
        status: isCurrent ? ("current" as const) : answered ? level : ("todo" as const),
        reachable: patentMode && (answered || i <= index || i === 0 || answers[i - 1] !== undefined),
      };
    }),
    {
      label: "결과 통지서",
      status: phase === "result" ? ("current" as const) : ("todo" as const),
      reachable:
        !!type &&
        (!patentMode || patentQuestions.every((_, i) => answers[i] !== undefined)),
    },
  ];

  const slide = reduce ? 0 : 28;
  const variants = {
    enter: (d: number) => ({ opacity: 0, x: d * slide }),
    center: { opacity: 1, x: 0 },
    exit: (d: number) => ({ opacity: 0, x: d * -slide }),
  };

  return (
    <section
      id="diagnosis"
      ref={sectionRef}
      className="px-5 py-20 sm:px-6 sm:py-28"
      aria-labelledby="diagnosis-title"
    >
      <div className="mx-auto max-w-5xl">
        <div className="max-w-2xl">
          <h2 id="diagnosis-title" className="font-serif text-3xl font-bold leading-snug sm:text-[2.5rem]">
            자가진단
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink-2">
            답을 고르면 바로 다음 질문으로 넘어가요. 이미 답한 질문은 언제든 다시
            열어 고칠 수 있어요.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[14rem_1fr] lg:gap-12">
          <StepRail steps={steps} current={step} onJump={jumpTo} />

          <div ref={cardRef} className="min-w-0">
            <MobileProgress steps={steps} current={step} />

            <div className="relative">
              <AnimatePresence mode="wait" custom={direction} initial={false}>
                <motion.div
                  key={cardKey}
                  custom={direction}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.3, ease }}
                >
                  {phase === "type" && (
                    <Sheet>
                      <TypeCard headingRef={headingRef} onChoose={chooseType} selected={type} />
                    </Sheet>
                  )}

                  {phase === "question" && (
                    <Sheet>
                      <QuestionCard
                        headingRef={headingRef}
                        index={index}
                        selected={answers[index]}
                        onChoose={chooseOption}
                      />
                      <CardFooter onBack={goBack} backLabel="이전 질문" />
                    </Sheet>
                  )}

                  {phase === "result" && type && (
                    <ResultNotice
                      headingRef={headingRef}
                      type={type}
                      patentMode={patentMode}
                      answers={answers}
                      onEdit={(i) => jumpTo(i + 1)}
                      onContinue={continueToPatent}
                      onRestart={restart}
                      onBack={goBack}
                    />
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------
 * 진행 표시
 * ------------------------------------------- */

function StatusMark({ status, n }: { status: Status; n: number }) {
  if (status === "current") {
    return (
      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 border-pen bg-sheet text-[11px] font-bold text-pen">
        {n}
      </span>
    );
  }
  if (status === "todo") {
    return (
      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-rule text-[11px] font-semibold text-ink-3">
        {n}
      </span>
    );
  }
  const dot = status === "done" ? "bg-ink" : tone[status].dot;
  return (
    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-rule bg-sheet">
      <span className={`h-2.5 w-2.5 rounded-full ${dot}`} />
    </span>
  );
}

function StepRail({
  steps,
  current,
  onJump,
}: {
  steps: { label: string; status: Status; reachable: boolean }[];
  current: number;
  onJump: (i: number) => void;
}) {
  return (
    <nav aria-label="진단 단계" className="hidden lg:block">
      <ol className="sticky top-24 space-y-0.5">
        {steps.map((s, i) => {
          const isCurrent = i === current;
          const statusText =
            s.status === "current"
              ? "지금 보는 단계"
              : s.status === "todo"
                ? "아직 답하지 않음"
                : s.status === "done"
                  ? "선택함"
                  : s.status === "info"
                    ? "참고"
                    : levelLabel[s.status];
          return (
            <li key={s.label}>
              <button
                type="button"
                disabled={!s.reachable || isCurrent}
                onClick={() => onJump(i)}
                aria-current={isCurrent ? "step" : undefined}
                className={`flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-left text-[15px] transition-colors enabled:hover:bg-sheet disabled:cursor-default ${
                  isCurrent
                    ? "bg-sheet font-semibold text-ink"
                    : s.status === "todo"
                      ? "text-ink-3"
                      : "text-ink-2"
                }`}
              >
                <StatusMark status={s.status} n={i + 1} />
                <span className="min-w-0 flex-1">{s.label}</span>
                <span className="sr-only">, {statusText}</span>
              </button>
            </li>
          );
        })}
      </ol>
      <Legend className="mt-6 px-2.5" />
    </nav>
  );
}

function Legend({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-ink-2 ${className}`} aria-hidden>
      {(["ok", "check", "risk"] as const).map((l) => (
        <li key={l} className="flex items-center gap-1.5">
          <span className={`h-2 w-2 rounded-full ${tone[l].dot}`} />
          {levelLabel[l]}
        </li>
      ))}
    </ul>
  );
}

function MobileProgress({
  steps,
  current,
}: {
  steps: { label: string; status: Status }[];
  current: number;
}) {
  const label = steps[Math.min(current, steps.length - 1)].label;
  return (
    <div className="mb-5 lg:hidden">
      <div className="flex items-baseline justify-between text-sm">
        <span className="font-semibold">{label}</span>
        <span className="tabular-nums text-ink-3">
          {Math.min(current + 1, steps.length)} / {steps.length}
        </span>
      </div>
      <div className="mt-2.5 flex gap-1" aria-hidden>
        {steps.map((s, i) => {
          const color =
            s.status === "current"
              ? "bg-pen"
              : s.status === "todo"
                ? "bg-rule"
                : s.status === "done"
                  ? "bg-ink"
                  : tone[s.status].dot;
          return <span key={i} className={`h-1.5 flex-1 rounded-full ${color}`} />;
        })}
      </div>
    </div>
  );
}

/* ---------------------------------------------
 * 질문 카드
 * ------------------------------------------- */

function Sheet({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-rule bg-sheet p-6 sm:p-10">{children}</div>
  );
}

function CardFooter({ onBack, backLabel }: { onBack: () => void; backLabel: string }) {
  return (
    <div className="mt-8 flex items-center justify-between gap-4 border-t border-rule pt-5">
      <button
        type="button"
        onClick={onBack}
        className="rounded-md text-[15px] font-medium text-ink-2 transition-colors hover:text-ink"
      >
        ← {backLabel}
      </button>
      <KeyHint />
    </div>
  );
}

function KeyHint() {
  return (
    <p className="hidden text-xs text-ink-3 lg:block">
      숫자 키로도 고를 수 있어요
    </p>
  );
}

function OptionButton({
  n,
  selected,
  onClick,
  children,
}: {
  n: number;
  selected: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`group flex w-full items-start gap-4 rounded-xl border px-4 py-4 text-left transition-colors sm:px-5 ${
        selected
          ? "border-pen bg-pen-soft"
          : "border-rule bg-sheet hover:border-pen/50 hover:bg-pen-soft/40"
      }`}
    >
      <span
        aria-hidden
        className={`mt-px font-serif text-xl leading-none transition-colors ${
          selected ? "text-pen" : "text-ink-3 group-hover:text-pen"
        }`}
      >
        {marks[n]}
      </span>
      <span className="min-w-0 flex-1">{children}</span>
    </button>
  );
}

function TypeCard({
  headingRef,
  onChoose,
  selected,
}: {
  headingRef: React.Ref<HTMLHeadingElement>;
  onChoose: (v: ProtectionType) => void;
  selected: ProtectionType | null;
}) {
  return (
    <div>
      <h3 ref={headingRef} tabIndex={-1} className="font-serif text-2xl font-bold leading-snug sm:text-[1.75rem]">
        {typeQuestion.title}
      </h3>
      <p className="mt-3 max-w-xl leading-relaxed text-ink-2">{typeQuestion.description}</p>
      <div className="mt-8 grid gap-3">
        {typeQuestion.options.map((o, i) => (
          <OptionButton key={o.value} n={i} selected={selected === o.value} onClick={() => onChoose(o.value)}>
            <span className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <span className="font-semibold">{o.label}</span>
              <span className="text-sm text-ink-3">{o.right}</span>
            </span>
            <span className="mt-1 block text-sm leading-relaxed text-ink-2">{o.example}</span>
          </OptionButton>
        ))}
      </div>
      <div className="mt-8 flex justify-end border-t border-rule pt-5">
        <KeyHint />
      </div>
    </div>
  );
}

function QuestionCard({
  headingRef,
  index,
  selected,
  onChoose,
}: {
  headingRef: React.Ref<HTMLHeadingElement>;
  index: number;
  selected: number | undefined;
  onChoose: (i: number) => void;
}) {
  const q = patentQuestions[index];
  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-sm">
        <span className="font-semibold text-pen">{q.concept}</span>
        <span className="text-ink-3">{q.law}</span>
      </div>
      <h3
        ref={headingRef}
        tabIndex={-1}
        className="mt-3 font-serif text-2xl font-bold leading-snug sm:text-[1.75rem]"
      >
        {q.title}
      </h3>
      <p className="mt-3 max-w-xl leading-relaxed text-ink-2">{q.description}</p>
      <div className="mt-8 grid gap-3">
        {q.options.map((o, i) => (
          <OptionButton key={o.label} n={i} selected={selected === i} onClick={() => onChoose(i)}>
            <span className="block font-medium">{o.label}</span>
            {o.hint && <span className="mt-1 block text-sm text-ink-2">{o.hint}</span>}
          </OptionButton>
        ))}
      </div>
    </div>
  );
}

/* ---------------------------------------------
 * 결과 통지서
 * ------------------------------------------- */

function today() {
  const d = new Date();
  return `${d.getFullYear()}. ${d.getMonth() + 1}. ${d.getDate()}.`;
}

function Stamp({ text }: { text: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      aria-hidden
      initial={reduce ? false : { scale: 1.5, opacity: 0, rotate: -4 }}
      animate={{ scale: 1, opacity: 0.88, rotate: -9 }}
      transition={{ delay: 0.35, type: "spring", stiffness: 420, damping: 22 }}
      className="pointer-events-none shrink-0 text-seal mix-blend-multiply"
    >
      <svg viewBox="0 0 100 100" className="h-[88px] w-[88px] sm:h-24 sm:w-24">
        <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeWidth="3.2" />
        <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="1.1" />
        <text x="50" y="37" textAnchor="middle" fontSize="9.5" fill="currentColor" className="font-serif" fontWeight={600}>
          자가진단
        </text>
        <line x1="22" y1="43" x2="78" y2="43" stroke="currentColor" strokeWidth="1" />
        <text
          x="50"
          y="63"
          textAnchor="middle"
          fontSize={text.length > 3 ? 15 : 17}
          fill="currentColor"
          className="font-serif"
          fontWeight={900}
        >
          {text}
        </text>
      </svg>
    </motion.div>
  );
}

function NoticeBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-9">
      <h4 className="font-serif text-[17px] font-bold">【{title}】</h4>
      <div className="mt-3">{children}</div>
    </section>
  );
}

function ActionList({ actions }: { actions: Action[] }) {
  return (
    <ol className="space-y-4">
      {actions.map((a, i) => (
        <li key={a.title} className="flex gap-4">
          <span className="w-5 shrink-0 pt-px font-serif font-bold tabular-nums text-ink-3">
            {i + 1}.
          </span>
          <div className="min-w-0">
            <p className="flex flex-wrap items-center gap-2 font-semibold">
              {a.href ? (
                <a
                  href={a.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-pen underline decoration-pen/30 decoration-2 underline-offset-4 hover:decoration-pen"
                >
                  {a.title}
                  <span className="sr-only"> (새 창)</span>
                </a>
              ) : (
                a.title
              )}
              {a.urgent && (
                <span className="rounded bg-risk-soft px-1.5 py-0.5 text-xs font-semibold text-risk">
                  기한 있음
                </span>
              )}
            </p>
            <p className="mt-1 text-[15px] leading-relaxed text-ink-2">{a.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

function ResultNotice({
  headingRef,
  type,
  patentMode,
  answers,
  onEdit,
  onContinue,
  onRestart,
  onBack,
}: {
  headingRef: React.Ref<HTMLHeadingElement>;
  type: ProtectionType;
  patentMode: boolean;
  answers: (number | undefined)[];
  onEdit: (questionIndex: number) => void;
  onContinue: () => void;
  onRestart: () => void;
  onBack: () => void;
}) {
  const other = type !== "invention" ? otherRightsResult[type] : null;
  const showPatent = patentMode && patentQuestions.every((_, i) => answers[i] !== undefined);

  const picked = showPatent
    ? patentQuestions.map((q, i) => ({ q, i, o: q.options[answers[i]!] }))
    : [];
  const level = overallLevel(picked.filter((p) => !p.q.informational).map((p) => p.o.level));
  const copy = resultCopy[level];
  const utilityModel = picked.find((p) => p.q.id === "form")?.o === patentQuestions.at(-1)?.options[0];

  const stamp = showPatent ? copy.stamp : other ? otherStamp[type as Exclude<ProtectionType, "invention">] : "";
  const rightName = showPatent
    ? `특허${utilityModel ? " (실용신안도 검토 가능)" : ""}${other ? `, ${other.right}` : ""}`
    : other?.right;

  return (
    <div>
      <article className="print-area relative rounded-2xl border border-rule bg-sheet p-6 sm:p-10">
        <header className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-sm text-ink-3">특허 출원 가이드</p>
            <h3
              ref={headingRef}
              tabIndex={-1}
              className="mt-1 font-serif text-[1.65rem] font-black leading-tight sm:text-3xl"
            >
              자가진단 결과 통지서
            </h3>
          </div>
          <Stamp text={stamp} />
        </header>

        <dl className="mt-6 grid grid-cols-[4.5rem_1fr] gap-x-4 gap-y-2 border-y border-ink/80 py-4 text-[15px]">
          <dt className="text-ink-3">진단일</dt>
          <dd className="tabular-nums">{today()}</dd>
          <dt className="text-ink-3">대상</dt>
          <dd>{typeLabel[type]}</dd>
          <dt className="text-ink-3">권리</dt>
          <dd>{rightName}</dd>
        </dl>

        {showPatent ? (
          <>
            <NoticeBlock title="종합 의견">
              <p className={`text-lg font-bold ${tone[level].text}`}>{copy.title}</p>
              <p className="mt-2 leading-relaxed text-ink-2">{copy.body}</p>
            </NoticeBlock>

            <NoticeBlock title="항목별 의견">
              <ul className="divide-y divide-dashed divide-rule border-y border-dashed border-rule">
                {picked.map(({ q, i, o }, n) => {
                  const t = q.informational ? tone.info : tone[o.level];
                  return (
                    <motion.li
                      key={q.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.1 + n * 0.05 }}
                    >
                      <button
                        type="button"
                        onClick={() => onEdit(i)}
                        className="group block w-full py-4 text-left"
                        aria-label={`${q.concept}: ${o.label}. 답 고치기`}
                      >
                        <span className="flex items-start justify-between gap-3">
                          <span className="min-w-0">
                            <span className="block font-semibold">{q.concept}</span>
                            <span className="mt-0.5 block text-sm text-ink-3">
                              답: {o.label}
                              <span className="no-print ml-2 text-pen opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                                고치기
                              </span>
                            </span>
                          </span>
                          <span
                            className={`shrink-0 rounded px-2 py-0.5 text-xs font-semibold ${t.bg} ${t.text}`}
                          >
                            {q.informational ? "참고" : levelLabel[o.level]}
                          </span>
                        </span>
                        {o.note && (
                          <span className="mt-2 block text-[15px] leading-relaxed text-ink-2">
                            {o.note}
                          </span>
                        )}
                      </button>
                    </motion.li>
                  );
                })}
              </ul>
            </NoticeBlock>

            {other && (
              <NoticeBlock title={`함께 챙길 권리: ${other.right}`}>
                <p className="leading-relaxed text-ink-2">{other.body}</p>
              </NoticeBlock>
            )}

            <NoticeBlock title="다음에 할 일">
              <ActionList actions={collectActions(picked.map((p) => p.o))} />
            </NoticeBlock>
          </>
        ) : (
          other && (
            <>
              <NoticeBlock title="종합 의견">
                <p className="text-lg font-bold">{other.title}</p>
                <p className="mt-2 leading-relaxed text-ink-2">{other.body}</p>
              </NoticeBlock>
              <NoticeBlock title="확인할 점">
                <ul className="space-y-2.5">
                  {other.points.map((p) => (
                    <li key={p} className="flex gap-3 leading-relaxed text-ink-2">
                      <span aria-hidden className="mt-[11px] h-1 w-2.5 shrink-0 bg-ink-3" />
                      {p}
                    </li>
                  ))}
                </ul>
              </NoticeBlock>
              <NoticeBlock title="다음에 할 일">
                <ActionList actions={other.actions} />
              </NoticeBlock>
              <div className="no-print mt-9 rounded-xl bg-pen-soft p-5">
                <p className="leading-relaxed text-ink">{other.patentPrompt}</p>
                <button
                  type="button"
                  onClick={onContinue}
                  className="mt-3 rounded-lg bg-pen px-4 py-2.5 text-[15px] font-semibold text-white transition-colors hover:bg-ink"
                >
                  특허 요건 진단하기
                </button>
              </div>
            </>
          )
        )}

        <p className="mt-10 border-t border-rule pt-4 text-xs leading-relaxed text-ink-3">
          이 통지서는 입력한 답을 바탕으로 만든 참고 자료이며 법적 효력이 없어요. 실제
          출원 여부와 전략은 전문가와 상담해 정하세요.
        </p>
      </article>

      <div className="no-print mt-6 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => window.print()}
          className="rounded-lg bg-ink px-5 py-3 font-semibold text-paper transition-colors hover:bg-pen"
        >
          인쇄 또는 PDF로 저장
        </button>
        <a
          href="#timeline"
          className="rounded-lg border border-rule bg-sheet px-5 py-3 font-medium transition-colors hover:border-ink/40"
        >
          출원 절차 보기
        </a>
        <button
          type="button"
          onClick={onRestart}
          className="rounded-lg px-4 py-3 font-medium text-ink-2 transition-colors hover:text-ink"
        >
          처음부터 다시
        </button>
        <button
          type="button"
          onClick={onBack}
          className="ml-auto rounded-md text-[15px] font-medium text-ink-2 transition-colors hover:text-ink"
        >
          ← 이전
        </button>
      </div>
    </div>
  );
}
