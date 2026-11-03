import type { ReactNode } from "react";

type Step = {
  n: string;
  title: string;
  body: string;
  card: string;
  numColor: string;
  bodyColor: string;
  art: ReactNode;
};

const steps: Step[] = [
  {
    n: "01",
    title: "Apply and screen",
    body: "Share your screening report and past ratings with one tap. Landlords compare applicants side by side.",
    card: "bg-ink text-paper",
    numColor: "text-lime",
    bodyColor: "text-mist",
    art: (
      <svg width="120" height="96" viewBox="0 0 120 96" aria-hidden="true">
        <rect x="22" y="6" width="70" height="84" rx="8" fill="#F3F5F0" />
        <rect x="34" y="22" width="40" height="5" rx="2.5" fill="#0B1411" />
        <rect x="34" y="34" width="46" height="5" rx="2.5" fill="#9AA8A2" />
        <rect x="34" y="46" width="30" height="5" rx="2.5" fill="#9AA8A2" />
        <g className="bob">
          <circle cx="88" cy="70" r="20" fill="#D4FF3F" />
          <path
            d="M79 70l6 6 12-12"
            fill="none"
            stroke="#0B1411"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </svg>
    ),
  },
  {
    n: "02",
    title: "Sign the lease",
    body: "Sign digitally in the app, with a plain-language summary of each clause before you commit.",
    card: "bg-lime text-ink",
    numColor: "",
    bodyColor: "text-moss",
    art: (
      <svg width="130" height="96" viewBox="0 0 130 96" aria-hidden="true">
        <path
          className="draw"
          d="M8 70 C22 30, 36 30, 40 58 S60 80, 70 46 S92 30, 100 60 S118 66, 124 50"
          fill="none"
          stroke="#0B1411"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path d="M8 84 H124" stroke="#0B1411" strokeWidth="2" strokeDasharray="6 6" />
      </svg>
    ),
  },
  {
    n: "03",
    title: "Live there",
    body: "Pay rent fee-free, message on the lease thread, and send repair requests with photos that get triaged automatically.",
    card: "bg-coral text-ink",
    numColor: "",
    bodyColor: "text-moss",
    art: (
      <svg width="120" height="96" viewBox="0 0 120 96" aria-hidden="true">
        <path d="M14 46 L60 10 L106 46 Z" fill="#0B1411" />
        <rect x="24" y="44" width="72" height="46" rx="4" fill="#F3F5F0" />
        <rect x="52" y="60" width="18" height="30" rx="3" fill="#0B1411" />
        <g className="sway">
          <path
            d="M92 30 l14 -14 a6 6 0 0 1 8 8 l-14 14"
            fill="none"
            stroke="#F3F5F0"
            strokeWidth="5"
            strokeLinecap="round"
          />
        </g>
      </svg>
    ),
  },
  {
    n: "04",
    title: "Rate each other",
    body: "When the lease ends, both sides review. Your verified history follows you to the next place.",
    card: "border-2 border-ink bg-white text-ink",
    numColor: "text-coral",
    bodyColor: "text-slate",
    art: (
      <svg width="120" height="96" viewBox="0 0 120 96" aria-hidden="true">
        <g className="bob">
          <path
            d="M36 14l7 15 16 2-12 11 3 16-14-8-14 8 3-16-12-11 16-2z"
            fill="#D4FF3F"
            stroke="#0B1411"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </g>
        <g className="bob2">
          <path
            d="M84 38l7 15 16 2-12 11 3 16-14-8-14 8 3-16-12-11 16-2z"
            fill="#FF6B4A"
            stroke="#0B1411"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </g>
      </svg>
    ),
  },
];

export function Journey() {
  return (
    <section id="journey" aria-labelledby="journey-h" className="hs-wrap bg-paper text-ink">
      <div className="hs-sticky py-10">
        <div className="mx-auto mb-9 box-border w-full max-w-[1280px] px-6">
          <h2
            id="journey-h"
            className="m-0 font-display text-[clamp(36px,5vw,64px)] leading-none font-extrabold tracking-[-0.045em]"
          >
            From application to move-out.{" "}
            <span className="font-serif font-normal text-coral italic">Keep scrolling →</span>
          </h2>
        </div>
        <div className="hs-track">
          {steps.map((s) => (
            <article
              key={s.n}
              className={`flex w-[min(78vw,540px)] shrink-0 flex-col gap-5 rounded-[32px] p-9 ${s.card}`}
            >
              <div className="flex items-start justify-between">
                <span className={`font-display text-[88px] leading-[.8] font-extrabold ${s.numColor}`}>{s.n}</span>
                {s.art}
              </div>
              <h3 className="m-0 font-display text-[34px] font-extrabold tracking-[-0.03em]">{s.title}</h3>
              <p className={`m-0 text-[17px] leading-[1.6] ${s.bodyColor}`}>{s.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
