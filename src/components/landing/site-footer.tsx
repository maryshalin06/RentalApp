const links = [
  { href: "#journey", label: "How it works" },
  { href: "#ratings", label: "Ratings policy" },
  { href: "#waitlist", label: "Contact" },
];

export function SiteFooter() {
  return (
    <footer className="overflow-hidden bg-ink">
      <div className="mx-auto flex max-w-[1280px] flex-wrap justify-between gap-4 px-6 pt-14 text-sm text-mist">
        <div className="flex flex-wrap gap-6">
          {links.map((l) => (
            <a key={l.label} href={l.href} className="text-mist hover:text-white">
              {l.label}
            </a>
          ))}
        </div>
        <span>© 2026 RHRentalApp</span>
      </div>
      <div
        aria-hidden="true"
        className="sr pt-6 pb-2 text-center font-display text-[clamp(64px,15.5vw,230px)] leading-[0.85] font-extrabold tracking-[-0.06em] whitespace-nowrap text-transparent [-webkit-text-stroke:1.5px_var(--color-lime)]"
      >
        RHRentalApp
      </div>
    </footer>
  );
}
