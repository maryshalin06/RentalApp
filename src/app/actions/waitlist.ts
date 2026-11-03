"use server";

import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";

export type WaitlistState = { status: "idle" | "success" | "error"; message?: string };

const ROLES = ["Renter", "Landlord (1–10 units)", "Landlord (10+ units)"] as const;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Stores sign-ups in data/waitlist.jsonl for local development.
// Swap this for a real database or email service before deploying.
export async function joinWaitlist(_prev: WaitlistState, formData: FormData): Promise<WaitlistState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const role = String(formData.get("role") ?? "");

  if (!EMAIL_RE.test(email) || email.length > 254) {
    return { status: "error", message: "Please enter a valid email address." };
  }
  if (!ROLES.includes(role as (typeof ROLES)[number])) {
    return { status: "error", message: "Please choose who you are." };
  }

  try {
    const dir = path.join(process.cwd(), "data");
    await mkdir(dir, { recursive: true });
    await appendFile(
      path.join(dir, "waitlist.jsonl"),
      JSON.stringify({ email, role, joinedAt: new Date().toISOString() }) + "\n",
    );
  } catch (err) {
    console.error("Failed to save waitlist entry", err);
    return { status: "error", message: "Something went wrong. Please try again." };
  }

  return { status: "success" };
}
