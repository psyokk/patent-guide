"use client";

import { motion, useReducedMotion } from "motion/react";
import HeroVisual from "./HeroVisual";
import { TOTAL_STEPS } from "@/lib/guide-data";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const reduce = useReducedMotion();
  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease },
        };

  return (
    <section className="graph-paper relative overflow-hidden border-b border-rule">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 pt-12 sm:px-6 sm:pb-24 sm:pt-16 md:min-h-[calc(92svh-4rem)] md:grid-cols-[1.05fr_1fr] md:gap-10 lg:gap-16">
        <div>
          <motion.h1
            {...rise(0)}
            className="font-serif text-[2.6rem] font-black leading-[1.18] text-ink sm:text-6xl lg:text-[4.25rem]"
          >
            내 아이디어,
            <br />
            특허 받을 수
            <br />
            있을까?
          </motion.h1>

          <motion.p
            {...rise(0.12)}
            className="mt-7 max-w-[30rem] text-lg leading-[1.75] text-ink-2"
          >
            특허, 디자인권, 상표권 중 무엇이 맞는지 고르고 특허 요건을 하나씩
            점검해요. 마지막에는 지금 해야 할 일을 정리한 결과 통지서를 받아요.
          </motion.p>

          <motion.div {...rise(0.24)} className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a
              href="#diagnosis"
              className="inline-flex items-center rounded-lg bg-ink px-6 py-3.5 font-semibold text-paper transition-colors hover:bg-pen"
            >
              자가진단 시작하기
            </a>
            <a
              href="#timeline"
              className="font-medium text-ink underline decoration-rule decoration-2 underline-offset-[6px] transition-colors hover:decoration-pen"
            >
              출원 절차 먼저 보기
            </a>
          </motion.div>

          <motion.p {...rise(0.32)} className="mt-5 text-sm text-ink-3">
            질문 {TOTAL_STEPS}개, 3분 정도 걸려요. 입력한 내용은 어디에도 저장되지 않아요.
          </motion.p>
        </div>

        <HeroVisual />
      </div>
    </section>
  );
}
