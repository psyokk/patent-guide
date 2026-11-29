"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { faqs, links } from "@/lib/guide-data";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const reduce = useReducedMotion();
  const baseId = useId();

  return (
    <section id="faq" aria-labelledby="faq-title" className="px-5 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-[18rem_1fr] lg:gap-16">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <h2 id="faq-title" className="font-serif text-3xl font-bold leading-snug sm:text-[2.5rem]">
            자주 묻는 질문
          </h2>
          <p className="mt-4 leading-relaxed text-ink-2">
            더 궁금한 점은{" "}
            <a
              href={links.pcc}
              target="_blank"
              rel="noreferrer"
              className="font-medium text-pen underline decoration-pen/30 decoration-2 underline-offset-4 hover:decoration-pen"
            >
              공익변리사 특허상담센터
            </a>
            에 물어볼 수 있어요.
          </p>
        </div>

        <div className="border-t border-ink">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            const panelId = `${baseId}-panel-${i}`;
            const buttonId = `${baseId}-button-${i}`;
            return (
              <div key={f.q} className="border-b border-rule">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="group flex w-full items-start justify-between gap-6 py-5 text-left text-[17px] font-semibold leading-snug"
                  >
                    <span className="transition-colors group-hover:text-pen">{f.q}</span>
                    <span aria-hidden className="relative mt-1.5 h-3.5 w-3.5 shrink-0">
                      <span className="absolute left-0 top-1/2 h-0.5 w-full -translate-y-1/2 bg-current" />
                      <span
                        className={`absolute left-1/2 top-0 h-full w-0.5 -translate-x-1/2 bg-current transition-transform duration-300 ${
                          isOpen ? "scale-y-0" : "scale-y-100"
                        }`}
                      />
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={reduce ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-6 leading-[1.8] text-ink-2">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
