"use client";

import { motion, useReducedMotion } from "motion/react";

/**
 * 특허 도면처럼 그린 전구 그림.
 * 선이 한 번 그려지고 나서 부호(10, 12, 14, 16)와 지시선이 나타난다.
 */

const legend = [
  { no: "10", label: "아이디어" },
  { no: "12", label: "기술적 구성" },
  { no: "14", label: "구체적인 실시 방법" },
  { no: "16", label: "출원서" },
];

// 전구 본체(로컬 좌표, translate(50 6)으로 배치)
const outline =
  "M100 22c-34 0-60 26-60 58 0 22 11 36 22 48 7 8 11 15 11 24h54c0-9 4-16 11-24 11-12 22-26 22-48 0-32-26-58-60-58z";
const highlight = "M66 52c-8 10-11 22-9 36";
const hatch = "M146 66l8 -6 M149 80l9 -7 M148 94l9 -7 M143 108l9 -7 M136 121l8 -6";
const filament = "M86 104l5 -9 5 9 5 -9 5 9 5 -9 5 9";
const supports = "M86 104l-2 48 M116 104l2 48 M100 152v-34";
const base = [
  "M72 152h56v12h-56z",
  "M75 164h50v12h-50z",
  "M78 170h44",
  "M84 176h32v10a5 5 0 0 1-5 5h-22a5 5 0 0 1-5-5z",
];
const leaders = [
  { d: "M204 52q22 -22 46 -24", x: 254, y: 32, no: "10", anchor: "start" as const },
  { d: "M162 101q40 -4 88 4", x: 254, y: 110, no: "12", anchor: "start" as const },
  { d: "M134 134q-40 2 -86 18", x: 44, y: 157, no: "14", anchor: "end" as const },
  { d: "M124 177q-38 6 -76 30", x: 44, y: 212, no: "16", anchor: "end" as const },
];

export default function PatentFigure() {
  const reduce = useReducedMotion();

  const draw = (delay: number, duration = 1.1) =>
    reduce
      ? {}
      : {
          initial: { pathLength: 0 },
          animate: { pathLength: 1 },
          transition: { delay, duration, ease: [0.65, 0, 0.35, 1] as const },
        };

  const appear = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          transition: { delay, duration: 0.5 },
        };

  return (
    <figure className="relative mx-auto w-full max-w-[460px]">
      {/* 아래에 깔린 종이 한 장 */}
      <div
        aria-hidden
        className="absolute inset-0 translate-x-3 translate-y-3 rotate-[2.5deg] rounded-sm border border-rule bg-sheet"
      />
      <div className="relative rounded-sm border border-rule bg-sheet px-5 pb-6 pt-5 sm:px-8 sm:pb-8 sm:pt-7">
        <p className="font-serif text-sm font-semibold text-ink-2">【도 1】</p>

        <svg
          viewBox="0 0 300 230"
          className="mt-2 w-full text-ink"
          role="img"
          aria-label="전구를 특허 도면처럼 그린 그림. 유리구는 아이디어, 필라멘트는 기술적 구성, 지지선은 구체적인 실시 방법, 소켓은 출원서를 뜻합니다."
        >
          <g
            transform="translate(50 6)"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <motion.path d={outline} strokeWidth={1.8} {...draw(0.2, 1.4)} />
            <motion.path d={highlight} strokeWidth={1.2} {...draw(1.2, 0.5)} />
            <motion.path d={hatch} strokeWidth={0.9} opacity={0.7} {...draw(1.3, 0.6)} />
            <motion.path d={supports} strokeWidth={1.3} {...draw(1.0, 0.7)} />
            <motion.path
              d={filament}
              strokeWidth={1.6}
              className="text-pen"
              stroke="currentColor"
              {...draw(1.4, 0.8)}
            />
            {base.map((d, i) => (
              <motion.path key={d} d={d} strokeWidth={1.5} {...draw(0.9 + i * 0.12, 0.6)} />
            ))}
          </g>

          {/* 지시선과 부호 */}
          {leaders.map((l, i) => (
            <motion.g key={l.no} {...appear(2.0 + i * 0.12)}>
              <path d={l.d} fill="none" stroke="currentColor" strokeWidth={0.9} />
              <text
                x={l.x}
                y={l.y}
                textAnchor={l.anchor}
                className="fill-current font-serif"
                fontSize={13}
                fontWeight={600}
              >
                {l.no}
              </text>
            </motion.g>
          ))}
        </svg>

        <motion.figcaption {...appear(2.4)} className="mt-4 border-t border-dashed border-rule pt-4">
          <p className="font-serif text-sm font-semibold text-ink-2">부호의 설명</p>
          <dl className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1.5 text-sm text-ink-2">
            {legend.map((l) => (
              <div key={l.no} className="flex gap-2">
                <dt className="w-5 shrink-0 font-semibold tabular-nums text-ink">{l.no}</dt>
                <dd>{l.label}</dd>
              </div>
            ))}
          </dl>
        </motion.figcaption>
      </div>
    </figure>
  );
}
