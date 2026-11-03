const topRun =
  "ZERO FEES ✦ TWO-WAY RATINGS ✦ VERIFIED LEASES ✦ PORTABLE SCREENING ✦ AI REPAIR TRIAGE ✦ ".repeat(2);
const bottomRun =
  "one login for the whole lease — no more six apps — fair to renters — fair to landlords — ".repeat(2);

export function Marquee() {
  return (
    <section aria-label="Highlights" className="relative h-[230px] overflow-hidden bg-ink">
      <div className="absolute top-[46px] -left-[5%] w-[110%] -rotate-3 overflow-hidden bg-lime py-[18px] text-ink">
        <div className="marq-l flex w-max font-display text-[34px] font-extrabold tracking-[-0.02em] whitespace-nowrap">
          <span className="pr-10">{topRun}</span>
          <span className="pr-10" aria-hidden="true">
            {topRun}
          </span>
        </div>
      </div>
      <div
        aria-hidden="true"
        className="absolute top-[120px] -left-[5%] w-[110%] rotate-[2.5deg] overflow-hidden bg-coral py-4 text-ink"
      >
        <div className="marq-r flex w-max font-serif text-[34px] whitespace-nowrap italic">
          <span className="pr-10">{bottomRun}</span>
          <span className="pr-10">{bottomRun}</span>
        </div>
      </div>
    </section>
  );
}
