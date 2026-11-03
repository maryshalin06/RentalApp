"use client";

import { useState } from "react";
import { LockIcon } from "./icons";

const yourReview = [
  { label: "Repair speed", value: 80 },
  { label: "Communication", value: 90 },
  { label: "Lease fairness", value: 70 },
  { label: "Deposit return", value: 100 },
];

const theirReview = [
  { label: "On-time rent", value: 100 },
  { label: "Care of home", value: 85 },
  { label: "Communication", value: 90 },
  { label: "Move-out", value: 75 },
];

const barDelays = ["", "b2", "b3", "b4"];

const perks = ["Verified leases only", "Simultaneous reveal", "Category scores", "AI-moderated, appealable"];

export function RatingsDemo() {
  const [revealed, setRevealed] = useState(false);

  return (
    <section id="ratings" aria-labelledby="ratings-h" className="dots bg-ink">
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center gap-14 px-6 py-[120px]">
        <div className="sr flex min-w-0 flex-[1_1_420px] flex-col gap-[22px]">
          <span className="text-sm font-bold tracking-[0.08em] text-lime uppercase">Try it · Two-way ratings</span>
          <h2
            id="ratings-h"
            className="m-0 font-display text-[clamp(40px,5.5vw,72px)] leading-[0.98] font-extrabold tracking-[-0.045em]"
          >
            Sealed until you <span className="font-serif font-normal text-lime italic">both</span> submit.
          </h2>
          <p className="m-0 text-lg leading-[1.6] text-mist">
            Nobody writes in reaction to the other. Hit submit on the demo and watch both reviews unlock together.
          </p>
          <ul className="m-0 grid list-none grid-cols-2 gap-x-6 gap-y-3.5 p-0 text-[15px] text-mist">
            {perks.map((p) => (
              <li key={p} className="flex gap-2.5">
                <span aria-hidden="true" className="font-extrabold text-lime">
                  ✓
                </span>
                {p}
              </li>
            ))}
          </ul>
        </div>

        <div className="sr flex min-w-0 flex-[1_1_440px] justify-center">
          <div className="flex w-full max-w-[480px] flex-col gap-[18px] rounded-[32px] bg-paper p-7 text-ink shadow-[0_40px_80px_-30px_rgba(212,255,63,.35)]">
            <div className="flex items-center justify-between gap-3">
              <span className="font-display text-[22px] font-extrabold tracking-[-0.02em]">Lease ended · Unit 2B</span>
              <span
                aria-live="polite"
                className="rounded-full bg-ink px-3 py-1.5 text-xs font-bold tracking-[0.05em] text-lime uppercase"
              >
                {revealed ? "Both submitted" : "Window open"}
              </span>
            </div>

            <div className="flex flex-col gap-3 rounded-[20px] border border-line bg-white p-[18px]">
              <span className="text-sm font-bold">Your review of the landlord</span>
              <ScoreGrid items={yourReview} track="bg-track" fill="bg-ink" text="text-slate" />
            </div>

            {revealed ? (
              <div className="unseal flex flex-col gap-3 rounded-[20px] bg-ink p-[18px] text-paper">
                <div className="flex justify-between text-sm font-bold">
                  <span>Landlord&apos;s review of you</span>
                  <span className="text-lime">Unlocked together</span>
                </div>
                <ScoreGrid items={theirReview} track="bg-forest" fill="bg-lime" text="text-mist" animate />
              </div>
            ) : (
              <div className="flex items-center gap-3.5 rounded-[20px] border-2 border-dashed border-sage p-[18px]">
                <div className="pulse-ring flex size-12 shrink-0 items-center justify-center rounded-[14px] bg-ink">
                  <LockIcon size={22} color="#D4FF3F" />
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="text-[15px] font-bold">Landlord&apos;s review of you is sealed</span>
                  <span className="text-[13px] text-slate">It unlocks the moment you submit yours.</span>
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={() => setRevealed((r) => !r)}
              className="min-h-[52px] cursor-pointer rounded-full border-none bg-ink text-base font-bold text-paper transition-opacity hover:opacity-90"
            >
              {revealed ? "Replay the demo" : "Submit my review"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function ScoreGrid({
  items,
  track,
  fill,
  text,
  animate = false,
}: {
  items: { label: string; value: number }[];
  track: string;
  fill: string;
  text: string;
  animate?: boolean;
}) {
  return (
    <div className={`grid grid-cols-2 gap-x-[18px] gap-y-2.5 text-[13px] ${text}`}>
      {items.map((item, i) => (
        <div key={item.label} className="flex flex-col gap-1.5">
          {item.label}
          <div
            className={`h-[7px] rounded ${track}`}
            role="meter"
            aria-label={item.label}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={item.value}
          >
            <div
              className={`h-[7px] rounded ${fill} ${animate ? `bar ${barDelays[i]}` : ""}`}
              style={{ width: `${item.value}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
