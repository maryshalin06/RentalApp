import type { ReactNode } from "react";

type Pillar = {
  title: string;
  body: string;
  card: string;
  bodyColor: string;
  art: ReactNode;
};

const pillars: Pillar[] = [
  {
    title: "Zero fees on rent",
    body: "Tenants pay and landlords collect by bank transfer at no cost to either side. No convenience fee, no premium tier required.",
    card: "bg-lime text-ink",
    bodyColor: "text-moss",
    art: (
      <>
        <rect x="40" y="62" width="120" height="62" rx="14" fill="#0B1411" />
        <rect x="120" y="82" width="40" height="22" rx="8" fill="#D4FF3F" />
        <circle cx="132" cy="93" r="4" fill="#0B1411" />
        <g className="drop">
          <circle cx="100" cy="40" r="22" fill="#FF6B4A" />
          <text
            x="100"
            y="48"
            textAnchor="middle"
            fontFamily="var(--font-bricolage), sans-serif"
            fontWeight="800"
            fontSize="22"
            fill="#0B1411"
          >
            $0
          </text>
        </g>
      </>
    ),
  },
  {
    title: "Screening built in",
    body: "Credit, eviction and background checks in the app. Renters keep one portable report and choose who sees it.",
    card: "bg-ink text-paper",
    bodyColor: "text-mist",
    art: (
      <>
        <path
          d="M100 12l46 16v34c0 26-20 46-46 54-26-8-46-28-46-54V28z"
          fill="#13221D"
          stroke="#D4FF3F"
          strokeWidth="3"
        />
        <path
          d="M82 66l12 12 24-26"
          fill="none"
          stroke="#D4FF3F"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect className="scan" x="58" y="64" width="84" height="3" rx="1.5" fill="#FF6B4A" />
      </>
    ),
  },
  {
    title: "Ratings both ways",
    body: "Landlords rate tenants and tenants rate landlords, only after a verified lease, revealed at the same time.",
    card: "bg-coral text-ink",
    bodyColor: "text-moss",
    art: (
      <>
        <g className="bob">
          <rect x="18" y="20" width="96" height="54" rx="16" fill="#0B1411" />
          <path d="M40 74l-8 16 22-16z" fill="#0B1411" />
          <text x="66" y="54" textAnchor="middle" fontSize="20" fill="#D4FF3F" letterSpacing="2">
            ★★★★
          </text>
        </g>
        <g className="bob2">
          <rect x="88" y="60" width="96" height="54" rx="16" fill="#F3F5F0" />
          <path d="M162 114l8 14-22-14z" fill="#F3F5F0" />
          <text x="136" y="94" textAnchor="middle" fontSize="20" fill="#0B1411" letterSpacing="2">
            ★★★★★
          </text>
        </g>
      </>
    ),
  },
];

export function Pillars() {
  return (
    <section aria-labelledby="pillars-h" className="rounded-t-[48px] bg-paper text-ink">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-14 px-6 py-28">
        <div className="sr flex flex-wrap items-end justify-between gap-6">
          <h2
            id="pillars-h"
            className="m-0 max-w-[760px] font-display text-[clamp(40px,5.5vw,72px)] leading-[0.98] font-extrabold tracking-[-0.045em]"
          >
            Three things nobody else <span className="font-serif font-normal italic">puts together.</span>
          </h2>
          <p className="m-0 max-w-[340px] text-lg leading-[1.6] text-slate">
            Plenty of tools do one of these. RHRentalApp is built around all three from day one.
          </p>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(290px,1fr))] gap-[22px]">
          {pillars.map((p) => (
            <div key={p.title} className="sr">
              <div className={`lift flex h-full flex-col gap-[18px] rounded-[28px] p-8 ${p.card}`}>
                <svg viewBox="0 0 200 130" className="h-auto w-full max-w-[220px]" aria-hidden="true">
                  {p.art}
                </svg>
                <h3 className="m-0 font-display text-[30px] font-extrabold tracking-[-0.03em]">{p.title}</h3>
                <p className={`m-0 text-base leading-[1.6] ${p.bodyColor}`}>{p.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
