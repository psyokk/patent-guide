const nav = [
  { href: "#diagnosis", label: "자가진단" },
  { href: "#timeline", label: "절차" },
  { href: "#deadlines", label: "기한", wide: true },
  { href: "#faq", label: "질문" },
];

export default function SiteHeader() {
  return (
    <header className="no-print sticky top-0 z-40 border-b border-rule bg-paper">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-5 sm:h-16 sm:px-6">
        <a href="#top" className="flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-md">
          <span
            aria-hidden
            className="grid h-7 w-7 place-items-center rounded-full border-2 border-seal font-serif text-[13px] font-black text-seal"
          >
            特
          </span>
          <span className="font-serif text-base font-bold sm:text-[17px]">특허 출원 가이드</span>
        </a>
        <nav aria-label="페이지 안 바로가기">
          <ul className="flex items-center whitespace-nowrap text-sm sm:gap-1 sm:text-[15px]">
            {nav.map((n) => (
              <li key={n.href} className={n.wide ? "hidden sm:block" : undefined}>
                <a
                  href={n.href}
                  className="rounded-md px-2 py-1.5 text-ink-2 transition-colors hover:text-ink sm:px-2.5"
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
