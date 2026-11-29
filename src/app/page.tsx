import SiteHeader from "@/components/SiteHeader";
import Hero from "@/components/Hero";
import Diagnosis from "@/components/Diagnosis";
import Timeline from "@/components/Timeline";
import Faq from "@/components/Faq";
import { links } from "@/lib/guide-data";

const footerLinks = [
  { href: links.kipris, label: "KIPRIS 특허정보검색" },
  { href: links.patentRo, label: "특허로 전자출원" },
  { href: links.pcc, label: "공익변리사 특허상담센터" },
];

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="top" className="flex-1">
        <Hero />
        <Diagnosis />
        <Timeline />
        <Faq />
      </main>
      <footer className="no-print border-t border-rule px-5 py-12 sm:px-6">
        <div className="mx-auto flex max-w-5xl flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <p className="max-w-md text-sm leading-relaxed text-ink-2">
            이 사이트는 일반적인 정보 제공을 위한 것이며 법률 자문이 아닙니다. 실제
            출원 여부와 전략은 전문가와 상담해 결정하세요.
          </p>
          <ul className="flex flex-col gap-2 text-sm">
            {footerLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-ink-2 underline decoration-rule underline-offset-4 transition-colors hover:text-ink hover:decoration-ink"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </footer>
    </>
  );
}
