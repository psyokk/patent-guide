"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { timeline } from "@/lib/guide-data";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Timeline() {
  const container = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // 스크롤 진행에 맞춰 세로선이 채워지고, 단계 카드가 차례로 등장
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".tl-fill",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".tl-list",
              start: "top 60%",
              end: "bottom 60%",
              scrub: 0.6,
            },
          },
        );

        gsap.utils.toArray<HTMLElement>(".tl-step").forEach((el) => {
          gsap.from(el.querySelector(".tl-card"), {
            opacity: 0,
            x: 40,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 85%" },
          });
        });

        gsap.from(".tl-heading > *", {
          opacity: 0,
          y: 30,
          stagger: 0.12,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: ".tl-heading", start: "top 80%" },
        });
      });

      // 현재 위치까지 온 단계는 점이 켜짐 (모션 줄이기 설정과 무관하게 동작)
      gsap.utils.toArray<HTMLElement>(".tl-step").forEach((el) => {
        ScrollTrigger.create({
          trigger: el,
          start: "top 60%",
          toggleClass: { targets: el, className: "is-active" },
          end: "max",
        });
      });

      // 위쪽 진단 카드 높이가 바뀌면 트리거 위치를 다시 계산
      let timer: ReturnType<typeof setTimeout> | undefined;
      const observer = new ResizeObserver(() => {
        clearTimeout(timer);
        timer = setTimeout(() => ScrollTrigger.refresh(), 150);
      });
      observer.observe(document.body);
      return () => {
        observer.disconnect();
        clearTimeout(timer);
      };
    },
    { scope: container },
  );

  return (
    <section
      id="timeline"
      ref={container}
      className="scroll-mt-0 overflow-x-clip bg-navy-950 px-6 py-24 text-white sm:py-32"
    >
      <div className="mx-auto max-w-3xl">
        <div className="tl-heading mb-16 text-center">
          <p className="text-sm font-semibold tracking-widest text-accent">STEP 2 · 출원 절차</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            출원부터 등록까지, 한눈에
          </h2>
          <p className="mt-4 text-white/60">
            특허는 출원한다고 바로 생기지 않아요. 스크롤하며 각 단계를 따라가 보세요.
          </p>
        </div>

        <ol className="tl-list relative">
          {/* 세로선 */}
          <div aria-hidden className="absolute left-[15px] top-2 bottom-2 w-0.5 bg-white/10">
            <div className="tl-fill h-full w-full origin-top bg-accent" />
          </div>

          {timeline.map((t, i) => (
            <li key={t.step} className="tl-step relative pb-10 pl-14 last:pb-0">
              <span
                aria-hidden
                className="tl-dot absolute left-0 top-1 grid h-8 w-8 place-items-center rounded-full border-4 border-navy-950 bg-navy-700 text-xs font-bold text-navy-950"
              >
                {i + 1}
              </span>
              <div className="tl-card rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-xl font-bold">{t.step}</h3>
                  <span className="text-sm text-accent">{t.when}</span>
                </div>
                <p className="mt-2 leading-relaxed text-white/65">{t.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
