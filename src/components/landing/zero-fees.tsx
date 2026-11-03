const statement = "glow m-0 font-display text-[clamp(40px,7vw,96px)] leading-[1.02] font-extrabold tracking-[-0.045em]";

export function ZeroFees() {
  return (
    <section aria-label="What RHRentalApp removes" className="bg-ink">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-[26px] px-6 pt-[140px] pb-40">
        <div className="mb-10 flex flex-wrap items-end gap-6">
          <span className="zero inline-block font-display text-[clamp(140px,24vw,340px)] leading-[0.8] font-extrabold tracking-[-0.07em] text-lime">
            $0
          </span>
          <span className="max-w-[320px] pb-5 text-[22px] leading-[1.4] text-mist">
            in transaction fees to pay or collect rent by bank transfer. For both sides.
          </span>
        </div>
        <p className={statement}>No fees on rent.</p>
        <p className={statement}>No guessing who you&apos;re renting from.</p>
        <p className={statement}>No one-sided reviews.</p>
        <p className="glow m-0 font-serif text-[clamp(48px,8vw,112px)] leading-[1.02] font-normal tracking-[-0.02em] text-lime italic">
          Just a fair rental.
        </p>
      </div>
    </section>
  );
}
