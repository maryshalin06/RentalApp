"use client";

import { useState } from "react";

type Role = "renter" | "landlord";

const features: Record<Role, { glyph: string; title: string; body: string }[]> = {
  renter: [
    {
      glyph: "↻",
      title: "Screen once, apply anywhere",
      body: "One portable report you control, instead of a new fee with every application.",
    },
    {
      glyph: "◎",
      title: "See the landlord before you sign",
      body: "Read verified reviews from past tenants on repairs, communication and deposits.",
    },
    {
      glyph: "↗",
      title: "Build a rental reputation",
      body: "Good ratings and on-time payments follow you, so the next application is easier.",
    },
  ],
  landlord: [
    {
      glyph: "$0",
      title: "Collect rent without fees",
      body: "Bank-transfer rent lands in your account with nothing taken off the top.",
    },
    {
      glyph: "⇄",
      title: "Choose tenants with context",
      body: "Screening results and verified past-landlord ratings, compared side by side.",
    },
    {
      // Text-presentation selector keeps this a glyph rather than a color emoji.
      glyph: "⚡︎",
      title: "Repairs that sort themselves",
      body: "Requests arrive with photos, urgency and the likely trade already identified.",
    },
  ],
};

const tabs: { role: Role; label: string }[] = [
  { role: "renter", label: "For renters" },
  { role: "landlord", label: "For landlords" },
];

export function Sides() {
  const [role, setRole] = useState<Role>("renter");
  const isRenter = role === "renter";

  return (
    <section id="sides" aria-labelledby="sides-h" className="bg-paper text-ink">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-10 px-6 py-28">
        <div className="sr flex flex-wrap items-end justify-between gap-6">
          <h2
            id="sides-h"
            className="m-0 max-w-[680px] font-display text-[clamp(40px,5.5vw,72px)] leading-[0.98] font-extrabold tracking-[-0.045em]"
          >
            Built for <span className="font-serif font-normal text-coral italic">both sides</span> of the lease.
          </h2>
          <div role="group" aria-label="Show features for" className="inline-flex gap-1 rounded-full bg-ink p-1.5">
            {tabs.map((t) => {
              const active = role === t.role;
              return (
                <button
                  key={t.role}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setRole(t.role)}
                  className={`min-h-11 cursor-pointer rounded-full border-none px-[22px] text-[15px] font-bold transition-colors duration-300 ${
                    active ? "bg-lime text-ink" : "bg-transparent text-paper"
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>

        <div key={role} className="unseal grid grid-cols-[repeat(auto-fit,minmax(270px,1fr))] gap-5">
          {features[role].map((f) => (
            <div
              key={f.title}
              className={`lift flex flex-col gap-3 rounded-[28px] p-8 ${
                isRenter ? "border-2 border-ink bg-white" : "bg-ink text-paper"
              }`}
            >
              <span
                aria-hidden="true"
                className={`font-display text-[44px] leading-none font-extrabold ${isRenter ? "text-coral" : "text-lime"}`}
              >
                {f.glyph}
              </span>
              <h3 className="m-0 text-[22px] font-bold">{f.title}</h3>
              <p className={`m-0 text-base leading-[1.6] ${isRenter ? "text-slate" : "text-mist"}`}>{f.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
