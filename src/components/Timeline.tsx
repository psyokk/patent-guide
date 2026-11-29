"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { deadlines, timeline } from "@/lib/guide-data";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Timeline() {
  const container = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // 스크롤 진행에 맞춰 세로선이 채워짐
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
      });

      // 현재 위치까지 온 단계는 번호가 켜짐 (모션 줄이기 설정과 무관하게 동작)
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
      aria-labelledby="timeline-title"
      className="bg-night px-5 py-20 text-paper sm:px-6 sm:py-28"
    >
      <div className="mx-auto max-w-5xl">
        <div className="max-w-2xl">
          <h2 id="timeline-title" className="font-serif text-3xl font-bold leading-snug sm:text-[2.5rem]">
            출원부터 등록까지
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-paper/70">
            특허는 출원한다고 바로 생기지 않아요. 출원일을 기준으로 정해진 순서와
            기한이 있어요.
          </p>
        </div>

        <ol className="tl-list relative mt-14 max-w-3xl">
          {/* 세로선 */}
          <div
            aria-hidden
            className="absolute bottom-3 left-[15px] top-3 w-0.5 bg-paper/15 md:left-[195px]"
          >
            <div className="tl-fill h-full w-full origin-top bg-paper" />
          </div>

          {timeline.map((t, i) => (
            <li
              key={t.step}
              className="tl-step relative grid grid-cols-[2rem_1fr] gap-x-5 pb-10 last:pb-0 md:grid-cols-[10rem_2rem_1fr]"
            >
              <p className="tl-when hidden pt-1 text-right text-sm leading-relaxed text-paper/55 md:block">
                {t.when}
              </p>
              <span
                aria-hidden
                className="tl-dot relative z-10 grid h-8 w-8 place-items-center rounded-full border-2 border-paper/25 bg-night text-xs font-bold tabular-nums text-paper/70"
              >
                {i + 1}
              </span>
              <div className="pt-0.5">
                <h3 className="font-serif text-xl font-bold">{t.step}</h3>
                <p className="mt-1 text-sm text-paper/60 md:hidden">{t.when}</p>
                <p className="mt-2 max-w-xl leading-relaxed text-paper/70">{t.body}</p>
              </div>
            </li>
          ))}
        </ol>

        <div id="deadlines" className="mt-24">
          <h3 className="font-serif text-2xl font-bold sm:text-[1.75rem]">
            놓치면 되돌리기 어려운 기한
          </h3>
          <ul className="mt-8 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {deadlines.map((d) => (
              <li key={d.title} className="border-t border-paper/25 pt-5">
                <p className="font-serif text-4xl font-black tabular-nums">{d.span}</p>
                <p className="mt-3 font-semibold">{d.title}</p>
                <p className="mt-1.5 text-[15px] leading-relaxed text-paper/65">{d.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
