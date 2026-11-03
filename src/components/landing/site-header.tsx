import { Logo } from "./logo";

const links = [
  { href: "#journey", label: "How it works" },
  { href: "#ratings", label: "Two-way ratings" },
  { href: "#sides", label: "Renters & landlords" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-paper/8 bg-ink/82 backdrop-blur-[14px]">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4 px-6 py-3.5"
      >
        <Logo />
        <div className="hidden gap-[30px] text-[15px] font-medium md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-mist no-underline hover:text-white">
              {l.label}
            </a>
          ))}
        </div>
        <a
          href="#waitlist"
          className="inline-flex min-h-11 items-center rounded-full bg-lime px-[22px] text-[15px] font-bold text-ink no-underline hover:text-ink"
        >
          Get early access
        </a>
      </nav>
    </header>
  );
}
