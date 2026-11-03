import { ArrowRightIcon, CheckIcon, ShieldCheckIcon, SwapIcon } from "./icons";

const chipShadow = "shadow-[0_20px_40px_-16px_rgba(0,0,0,.6)]";

export function Hero() {
  return (
    <section id="top" className="dots relative px-6 pt-[72px] pb-28">
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center gap-12">
        <div className="away relative flex min-w-0 flex-[1_1_520px] flex-col gap-7">
          <span className="rise inline-flex items-center gap-2.5 self-start rounded-full border border-lime/40 px-4 py-[7px] text-sm font-semibold tracking-[0.04em] text-lime uppercase">
            <span aria-hidden="true" className="pulse-ring size-2 rounded-full bg-lime" />
            Early access opening soon
          </span>

          <h1 className="m-0 font-display text-[clamp(60px,9vw,136px)] leading-[0.92] font-extrabold tracking-[-0.05em]">
            <span className="line">
              <span className="mu">Rent fair.</span>
            </span>
            <span className="line">
              <span className="mu m2">
                Both{" "}
                <span className="font-serif font-normal tracking-[-0.02em] text-lime italic">ways.</span>
              </span>
            </span>
            <span className="line">
              <span className="mu m3 text-transparent [-webkit-text-stroke:2px_var(--color-paper)]">
                Zero fees.
              </span>
            </span>
          </h1>

          <p className="rise d1 m-0 max-w-[520px] text-[19px] leading-[1.6] text-mist">
            Pay and collect rent with no transaction fees. Screen once with a report you control. Rate each
            other honestly when the lease ends. The whole rental, in one place.
          </p>

          <div className="rise d2 flex flex-wrap gap-3">
            <a
              href="#waitlist"
              className="inline-flex min-h-14 items-center gap-2.5 rounded-full bg-lime px-7 text-base font-bold text-ink no-underline hover:text-ink"
            >
              I&apos;m a renter
              <ArrowRightIcon size={18} />
            </a>
            <a
              href="#waitlist"
              className="inline-flex min-h-14 items-center gap-2.5 rounded-full border-[1.5px] border-paper px-7 text-base font-bold text-paper no-underline hover:text-white"
            >
              I&apos;m a landlord
            </a>
          </div>

          <div className="rise d3 absolute right-0 -bottom-10 hidden size-[150px] md:block">
            <svg className="spin" width="150" height="150" viewBox="0 0 150 150" aria-hidden="true">
              <defs>
                <path id="badge-ring" d="M75 75 m-58 0 a58 58 0 1 1 116 0 a58 58 0 1 1 -116 0" />
              </defs>
              <text fill="#D4FF3F" fontFamily="Inter, sans-serif" fontSize="12.5" fontWeight="700" letterSpacing="3">
                <textPath href="#badge-ring">NO FEES • TWO-WAY RATINGS • VERIFIED •</textPath>
              </text>
            </svg>
            <div className="absolute inset-[47px] flex items-center justify-center rounded-full bg-coral text-ink">
              <SwapIcon size={26} />
            </div>
          </div>
        </div>

        <div className="flex min-w-0 flex-[1_1_460px] justify-center">
          <div className="scene relative w-full max-w-[540px]">
            <NeighborhoodIllustration />

            <div className={`chip-in c1 absolute top-[54px] -left-7`}>
              <div className={`bob flex items-center gap-3 rounded-[18px] bg-paper px-[18px] py-3.5 text-ink ${chipShadow}`}>
                <span className="flex size-[38px] items-center justify-center rounded-xl bg-lime">
                  <CheckIcon size={20} />
                </span>
                <span className="flex flex-col gap-0.5">
                  <span className="text-sm font-bold">Rent sent</span>
                  <span className="text-[13px] text-slate">Fee: $0.00</span>
                </span>
              </div>
            </div>

            <div className="chip-in c2 absolute top-[210px] -right-[22px]">
              <div className={`bob2 flex flex-col gap-1.5 rounded-[18px] bg-coral px-[18px] py-3.5 text-ink ${chipShadow}`}>
                <span className="text-[13px] font-bold tracking-[0.05em] uppercase">Landlord · Repairs</span>
                <span className="text-xl tracking-[3px]" role="img" aria-label="Four out of five stars">
                  ★★★★☆
                </span>
              </div>
            </div>

            <div className="chip-in c3 absolute -bottom-[26px] left-9">
              <div
                className={`bob3 flex items-center gap-3 rounded-full border border-lime/50 bg-ink px-[18px] py-3 ${chipShadow}`}
              >
                <ShieldCheckIcon size={20} color="#D4FF3F" />
                <span className="text-sm font-semibold">Screening report shared</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function NeighborhoodIllustration() {
  return (
    <svg
      viewBox="0 0 540 500"
      className="block h-auto w-full"
      role="img"
      aria-label="Illustrated neighborhood of rental homes at dusk"
    >
      <rect x="0" y="0" width="540" height="500" rx="36" fill="#13221D" />
      <circle cx="410" cy="110" r="54" fill="#FF6B4A" />
      <circle cx="410" cy="110" r="78" fill="none" stroke="#FF6B4A" strokeOpacity=".25" strokeWidth="2" />
      <path d="M0 360 Q140 320 270 352 T540 340 V500 H0Z" fill="#1A3029" />
      <rect x="60" y="150" width="130" height="250" rx="6" fill="#24473C" />
      <rect className="tw" x="80" y="172" width="26" height="30" rx="3" fill="#D4FF3F" />
      <rect className="tw t3" x="144" y="172" width="26" height="30" rx="3" fill="#D4FF3F" />
      <rect className="tw t2" x="80" y="222" width="26" height="30" rx="3" fill="#D4FF3F" />
      <rect x="144" y="222" width="26" height="30" rx="3" fill="#0F1C18" />
      <rect className="tw t5" x="80" y="272" width="26" height="30" rx="3" fill="#D4FF3F" />
      <rect className="tw t4" x="144" y="272" width="26" height="30" rx="3" fill="#D4FF3F" />
      <rect x="104" y="340" width="42" height="60" rx="4" fill="#0F1C18" />
      <path d="M215 270 L300 200 L385 270 Z" fill="#F3F5F0" />
      <rect x="228" y="268" width="144" height="132" rx="4" fill="#E6EBE4" />
      <rect className="tw t6" x="248" y="292" width="34" height="34" rx="4" fill="#D4FF3F" />
      <rect x="318" y="292" width="34" height="34" rx="4" fill="#24473C" />
      <rect x="280" y="344" width="40" height="56" rx="4" fill="#FF6B4A" />
      <circle cx="312" cy="374" r="3" fill="#0B1411" />
      <rect x="408" y="230" width="92" height="170" rx="6" fill="#1E3A31" />
      <rect className="tw t2" x="424" y="250" width="22" height="24" rx="3" fill="#D4FF3F" />
      <rect x="462" y="250" width="22" height="24" rx="3" fill="#0F1C18" />
      <rect className="tw t4" x="424" y="290" width="22" height="24" rx="3" fill="#D4FF3F" />
      <rect className="tw" x="462" y="290" width="22" height="24" rx="3" fill="#D4FF3F" />
      <g className="sway">
        <rect x="196" y="360" width="6" height="40" fill="#0F1C18" />
        <circle cx="199" cy="346" r="22" fill="#2F5A4C" />
      </g>
      <g className="sway [animation-delay:1s]">
        <rect x="390" y="366" width="5" height="34" fill="#0F1C18" />
        <circle cx="392" cy="354" r="17" fill="#2F5A4C" />
      </g>
      <rect x="0" y="400" width="540" height="100" fill="#0F1C18" />
      <path d="M0 400 H540" stroke="#D4FF3F" strokeOpacity=".3" strokeWidth="2" strokeDasharray="14 12" />
    </svg>
  );
}
