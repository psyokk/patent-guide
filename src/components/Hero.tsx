"use client";

import { motion } from "motion/react";
import HeroVisual from "./HeroVisual";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy-950 text-white">
      {/* 배경 빛 */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 right-[-10%] h-[36rem] w-[36rem] rounded-full bg-accent/20 blur-[120px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-[-30%] left-[-10%] h-[30rem] w-[30rem] rounded-full bg-navy-700/60 blur-[120px]"
      />

      <div className="relative mx-auto grid min-h-[92svh] max-w-6xl items-center gap-12 px-6 py-24 md:grid-cols-[1.1fr_1fr]">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm text-white/80"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            3분 특허 자가진단
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease }}
            className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl"
          >
            당신의 아이디어,
            <br />
            <span className="text-accent">지킬 수 있을까요?</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease }}
            className="mt-6 max-w-md text-lg leading-relaxed text-white/70"
          >
            몇 가지 질문에 답하면 내 아이디어에 맞는 보호 수단과
            지금 해야 할 일을 알려드려요.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease }}
            className="mt-10 flex flex-wrap gap-3"
          >
            <a
              href="#diagnosis"
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-7 py-4 font-semibold text-navy-950 transition hover:shadow-[0_0_40px_rgb(255_181_71/0.45)]"
            >
              진단 시작하기
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </a>
            <a
              href="#timeline"
              className="inline-flex items-center rounded-full border border-white/20 px-7 py-4 font-medium text-white/90 transition hover:bg-white/10"
            >
              출원 절차 보기
            </a>
          </motion.div>
        </div>

        {/* Spline 3D (scene URL이 없거나 모바일이면 SVG 전구) */}
        <HeroVisual />
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute inset-x-0 bottom-8 flex justify-center text-xs tracking-widest text-white/40"
        aria-hidden
      >
        SCROLL
      </motion.div>
    </section>
  );
}
