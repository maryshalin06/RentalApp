"use client";

import { useActionState } from "react";
import { joinWaitlist, type WaitlistState } from "@/app/actions/waitlist";

const field =
  "min-h-[52px] rounded-[14px] border-none bg-paper text-base text-ink outline-offset-2 focus-visible:outline-2 focus-visible:outline-lime";

export function Waitlist() {
  const [state, formAction, pending] = useActionState<WaitlistState, FormData>(joinWaitlist, { status: "idle" });

  return (
    <section id="waitlist" aria-labelledby="wait-h" className="bg-paper px-6 pb-28">
      <div className="sr relative mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-10 overflow-hidden rounded-[40px] bg-lime p-[clamp(40px,6vw,80px)] text-ink">
        <svg
          className="spin absolute -top-[60px] -right-[60px] opacity-90"
          width="220"
          height="220"
          viewBox="0 0 220 220"
          aria-hidden="true"
        >
          <path d="M110 10 L128 92 L210 110 L128 128 L110 210 L92 128 L10 110 L92 92Z" fill="#FF6B4A" />
        </svg>
        <svg
          className="bob2 absolute bottom-6 left-[44%]"
          width="90"
          height="90"
          viewBox="0 0 90 90"
          aria-hidden="true"
        >
          <circle cx="45" cy="45" r="38" fill="none" stroke="#0B1411" strokeWidth="3" strokeDasharray="8 8" />
        </svg>

        <div className="relative flex min-w-0 flex-[1_1_400px] flex-col gap-4">
          <h2
            id="wait-h"
            className="m-0 font-display text-[clamp(48px,7vw,96px)] leading-[0.92] font-extrabold tracking-[-0.05em]"
          >
            Be first <span className="font-serif font-normal italic">in line.</span>
          </h2>
          <p className="m-0 max-w-[460px] text-[19px] leading-[1.6] text-moss">
            Early access opens in [LAUNCH CITY] first. Leave your email and we&apos;ll tell you when it&apos;s your
            turn.
          </p>
        </div>

        {state.status === "success" ? (
          <div
            role="status"
            className="unseal relative flex min-w-0 flex-[1_1_400px] flex-col gap-2 rounded-[28px] bg-ink p-9 text-paper"
          >
            <span className="font-display text-[34px] font-extrabold text-lime">You&apos;re on the list.</span>
            <span className="text-base text-mist">We&apos;ll email you when early access opens near you.</span>
          </div>
        ) : (
          <form
            action={formAction}
            className="relative flex min-w-0 flex-[1_1_400px] flex-col gap-3 rounded-[28px] bg-ink p-7 text-paper"
          >
            <label htmlFor="wl-email" className="text-sm font-semibold">
              Email address
            </label>
            <input
              id="wl-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@example.com"
              className={`${field} px-[18px]`}
            />
            <label htmlFor="wl-role" className="text-sm font-semibold">
              I am a
            </label>
            <select id="wl-role" name="role" className={`${field} px-3.5`}>
              <option>Renter</option>
              <option>Landlord (1–10 units)</option>
              <option>Landlord (10+ units)</option>
            </select>
            {state.status === "error" && (
              <p role="alert" className="m-0 text-sm font-semibold text-coral">
                {state.message}
              </p>
            )}
            <button
              type="submit"
              disabled={pending}
              className="mt-1.5 min-h-14 cursor-pointer rounded-full border-none bg-coral text-[17px] font-extrabold text-ink transition-opacity hover:opacity-90 disabled:cursor-wait disabled:opacity-70"
            >
              {pending ? "Joining…" : "Join the waitlist →"}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
