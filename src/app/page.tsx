import Hero from "@/components/Hero";
import Diagnosis from "@/components/Diagnosis";
import Timeline from "@/components/Timeline";
import Faq from "@/components/Faq";

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <Diagnosis />
      <Timeline />
      <Faq />
      <footer className="border-t border-navy-900/10 px-6 py-10 text-center text-sm leading-relaxed text-navy-900/50">
        이 사이트는 일반적인 정보 제공을 위한 것이며 법률 자문이 아닙니다.
        <br />
        실제 출원 여부와 전략은 전문가와 상담해 결정하세요.
      </footer>
    </main>
  );
}
