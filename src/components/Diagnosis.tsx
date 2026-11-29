"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  type Level,
  type ProtectionType,
  nextSteps,
  otherRightsResult,
  overallLevel,
  patentQuestions,
  resultCopy,
  typeQuestion,
} from "@/lib/guide-data";

type Phase = "type" | "question" | "result";

const TOTAL_STEPS = 1 + patentQuestions.length;
const ease = [0.22, 1, 0.36, 1] as const;

const levelStyle: Record<Level, { chip: string; dot: string }> = {
  ok: { chip: "bg-emerald-50 text-emerald-700", dot: "bg-emerald-500" },
  check: { chip: "bg-amber-50 text-amber-700", dot: "bg-amber-500" },
  risk: { chip: "bg-rose-50 text-rose-700", dot: "bg-rose-500" },
};

export default function Diagnosis() {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("type");
  const [type, setType] = useState<ProtectionType | null>(null);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [direction, setDirection] = useState<1 | -1>(1);

  const step =
    phase === "type" ? 0 : phase === "question" ? index + 1 : TOTAL_STEPS;
  const progress = phase === "result" ? 1 : step / TOTAL_STEPS;

  function chooseType(value: ProtectionType) {
    setDirection(1);
    setType(value);
    setAnswers([]);
    setIndex(0);
    setPhase(value === "invention" ? "question" : "result");
  }

  function chooseOption(optionIndex: number) {
    setDirection(1);
    const next = [...answers.slice(0, index), optionIndex];
    setAnswers(next);
    if (index + 1 < patentQuestions.length) setIndex(index + 1);
    else setPhase("result");
  }

  function goBack() {
    setDirection(-1);
    if (phase === "result") {
      if (type === "invention") {
        setPhase("question");
        setIndex(patentQuestions.length - 1);
      } else setPhase("type");
    } else if (phase === "question") {
      if (index === 0) setPhase("type");
      else setIndex(index - 1);
    }
  }

  function restart() {
    setDirection(-1);
    setPhase("type");
    setType(null);
    setAnswers([]);
    setIndex(0);
  }

  const slide = reduce ? 0 : 60;
  const variants = {
    enter: (d: number) => ({ opacity: 0, x: d * slide }),
    center: { opacity: 1, x: 0 },
    exit: (d: number) => ({ opacity: 0, x: d * -slide }),
  };

  const cardKey = phase === "question" ? `q-${index}` : phase;

  return (
    <section id="diagnosis" className="scroll-mt-8 px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-2xl">
        <div className="mb-10 text-center">
          <p className="text-sm font-semibold tracking-widest text-navy-700">
            STEP 1 · 자가진단
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            내 아이디어, 어떻게 보호할까?
          </h2>
        </div>

        {/* 진행률 */}
        <div className="mb-6 flex items-center gap-4">
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-navy-900/10">
            <motion.div
              className="h-full rounded-full bg-accent"
              initial={false}
              animate={{ width: `${Math.max(progress, 0.04) * 100}%` }}
              transition={{ duration: 0.5, ease }}
            />
          </div>
          <span className="w-14 text-right text-sm tabular-nums text-navy-900/50">
            {phase === "result" ? "완료" : `${step + 1} / ${TOTAL_STEPS}`}
          </span>
        </div>

        <div className="relative">
          <AnimatePresence mode="wait" custom={direction} initial={false}>
            <motion.div
              key={cardKey}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35, ease }}
              className="rounded-3xl border border-navy-900/5 bg-white p-7 shadow-[0_20px_60px_-20px_rgb(15_31_61/0.18)] sm:p-10"
            >
              {phase === "type" && <TypeCard onChoose={chooseType} selected={type} />}

              {phase === "question" && (
                <QuestionCard
                  index={index}
                  selected={answers[index]}
                  onChoose={chooseOption}
                />
              )}

              {phase === "result" && type && (
                <ResultCard type={type} answers={answers} onRestart={restart} />
              )}

              {phase !== "type" && (
                <button
                  onClick={goBack}
                  className="mt-8 text-sm text-navy-900/50 transition hover:text-navy-900"
                >
                  ← 이전으로
                </button>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function TypeCard({
  onChoose,
  selected,
}: {
  onChoose: (v: ProtectionType) => void;
  selected: ProtectionType | null;
}) {
  return (
    <div>
      <h3 className="text-2xl font-bold">{typeQuestion.title}</h3>
      <p className="mt-2 text-navy-900/60">{typeQuestion.description}</p>
      <div className="mt-8 grid gap-3">
        {typeQuestion.options.map((o) => (
          <motion.button
            key={o.value}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onChoose(o.value)}
            className={`flex items-center gap-4 rounded-2xl border p-5 text-left transition hover:border-accent hover:bg-accent-soft/50 ${
              selected === o.value ? "border-accent bg-accent-soft/50" : "border-navy-900/10"
            }`}
          >
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-navy-900/5 text-2xl">
              {o.emoji}
            </span>
            <span>
              <span className="block font-semibold">{o.label}</span>
              <span className="mt-0.5 block text-sm text-navy-900/55">{o.example}</span>
            </span>
          </motion.button>
        ))}
      </div>
    </div>
  );
}

function QuestionCard({
  index,
  selected,
  onChoose,
}: {
  index: number;
  selected: number | undefined;
  onChoose: (i: number) => void;
}) {
  const q = patentQuestions[index];
  return (
    <div>
      <span className="inline-block rounded-full bg-navy-900 px-3 py-1 text-xs font-semibold text-white">
        {q.concept}
      </span>
      <h3 className="mt-4 text-2xl font-bold leading-snug">{q.title}</h3>
      <p className="mt-3 leading-relaxed text-navy-900/60">{q.description}</p>
      <div className="mt-8 grid gap-3">
        {q.options.map((o, i) => (
          <motion.button
            key={o.label}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onChoose(i)}
            className={`rounded-2xl border p-5 text-left transition hover:border-accent hover:bg-accent-soft/50 ${
              selected === i ? "border-accent bg-accent-soft/50" : "border-navy-900/10"
            }`}
          >
            <span className="block font-medium">{o.label}</span>
            {o.hint && <span className="mt-1 block text-sm text-navy-900/50">{o.hint}</span>}
          </motion.button>
        ))}
      </div>
    </div>
  );
}

function ResultCard({
  type,
  answers,
  onRestart,
}: {
  type: ProtectionType;
  answers: number[];
  onRestart: () => void;
}) {
  if (type !== "invention") {
    const r = otherRightsResult[type];
    return (
      <div>
        <span className="inline-block rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-amber-800">
          추천: {r.right}
        </span>
        <h3 className="mt-4 text-2xl font-bold">{r.title}</h3>
        <p className="mt-3 leading-relaxed text-navy-900/65">{r.body}</p>
        <ul className="mt-6 space-y-3">
          {r.points.map((p) => (
            <li key={p} className="flex gap-3 text-navy-900/80">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              {p}
            </li>
          ))}
        </ul>
        <ResultActions onRestart={onRestart} />
      </div>
    );
  }

  const picked = answers.map((a, i) => ({
    question: patentQuestions[i],
    option: patentQuestions[i].options[a],
  }));
  const level = overallLevel(picked.map((p) => p.option.level));
  const copy = resultCopy[level];
  const notes = picked.filter((p) => p.option.note);

  return (
    <div>
      <span
        className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${levelStyle[level].chip}`}
      >
        <span className={`h-1.5 w-1.5 rounded-full ${levelStyle[level].dot}`} />
        {copy.badge}
      </span>
      <h3 className="mt-4 text-2xl font-bold">{copy.title}</h3>
      <p className="mt-3 leading-relaxed text-navy-900/65">{copy.body}</p>

      {notes.length > 0 && (
        <div className="mt-8 space-y-3">
          {notes.map(({ question, option }, i) => (
            <motion.div
              key={question.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 + i * 0.08, duration: 0.4, ease }}
              className="rounded-2xl bg-navy-900/[0.03] p-5"
            >
              <div className="flex items-center gap-2 text-sm font-semibold">
                <span className={`h-2 w-2 rounded-full ${levelStyle[option.level].dot}`} />
                {question.concept}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-navy-900/70">{option.note}</p>
            </motion.div>
          ))}
        </div>
      )}

      <h4 className="mt-10 font-semibold">다음에 할 일</h4>
      <ol className="mt-4 space-y-3">
        {nextSteps.map((s, i) => (
          <li key={s.title} className="flex gap-4">
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-navy-900 text-xs font-bold text-white">
              {i + 1}
            </span>
            <div>
              <p className="font-medium">
                {s.href ? (
                  <a href={s.href} target="_blank" rel="noreferrer" className="underline decoration-accent decoration-2 underline-offset-4">
                    {s.title}
                  </a>
                ) : (
                  s.title
                )}
              </p>
              <p className="text-sm text-navy-900/60">{s.body}</p>
            </div>
          </li>
        ))}
      </ol>

      <ResultActions onRestart={onRestart} />
    </div>
  );
}

function ResultActions({ onRestart }: { onRestart: () => void }) {
  return (
    <div className="mt-10 flex flex-wrap gap-3">
      <a
        href="#timeline"
        className="rounded-full bg-navy-900 px-6 py-3 font-semibold text-white transition hover:bg-navy-800"
      >
        출원 절차 보기 ↓
      </a>
      <button
        onClick={onRestart}
        className="rounded-full border border-navy-900/15 px-6 py-3 font-medium transition hover:bg-navy-900/5"
      >
        처음부터 다시
      </button>
    </div>
  );
}
