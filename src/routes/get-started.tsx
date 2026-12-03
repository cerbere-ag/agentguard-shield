import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";

const SIGNUP_ENDPOINT = "https://ghzfvicumewhvptotwxm.supabase.co/functions/v1/cerbere-signup";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_GcuuxJ-I61_xg3Lk5TW4zw_9CMyT4_D";

export const Route = createFileRoute("/get-started")({
  head: () => ({
    meta: [
      { title: "Get started with Cerbere AG" },
      { name: "description", content: "Get the free self-hosted deployment guide for Cerbere AG." },
    ],
  }),
  component: GetStarted,
});

function GetStarted() {
  const [status, setStatus] = useState<"idle" | "submitting" | "error">("idle");
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;
    const form = new FormData(event.currentTarget);
    setStatus("submitting");
    setError("");

    try {
      const response = await fetch(SIGNUP_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: SUPABASE_PUBLISHABLE_KEY,
        },
        body: JSON.stringify({
          full_name: form.get("full_name"),
          email: form.get("email"),
          organization: form.get("organization"),
          role: form.get("role"),
          use_case: form.get("use_case"),
          website: form.get("website"),
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "We couldn't submit your request.");
      window.location.assign("/welcome");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setStatus("error");
    }
  }

  const fieldClass = "mt-2 w-full rounded-sm border border-line-black bg-black/30 px-4 py-3 text-paper outline-none transition placeholder:text-paper/30 focus:border-brand";
  const labelClass = "block font-mono text-xs uppercase tracking-wider text-paper/65";

  return (
    <main className="min-h-screen bg-ink px-5 py-16 text-paper md:py-24">
      <div className="mx-auto max-w-xl">
        <a href="/" className="font-mono text-sm text-paper/60 transition hover:text-brand">← Cerbere AG</a>
        <p className="mt-12 font-mono text-xs uppercase tracking-[0.2em] text-brand">Free · Open source · Self-hosted</p>
        <h1 className="mt-4 text-4xl leading-tight md:text-5xl">Get started with Cerbere AG.</h1>
        <p className="mt-5 text-base leading-7 text-paper/65">Tell us where you plan to use Cerbere. We'll take you straight to the self-hosted deployment instructions. No account, password or credit card required.</p>

        <form onSubmit={handleSubmit} className="mt-10 space-y-6">
          <div>
            <label className={labelClass} htmlFor="full_name">Full name *</label>
            <input className={fieldClass} id="full_name" name="full_name" autoComplete="name" minLength={2} maxLength={120} required placeholder="Your name" />
          </div>
          <div>
            <label className={labelClass} htmlFor="email">Work email *</label>
            <input className={fieldClass} id="email" name="email" type="email" autoComplete="email" maxLength={254} required placeholder="you@company.com" />
          </div>
          <div>
            <label className={labelClass} htmlFor="organization">Company or organization *</label>
            <input className={fieldClass} id="organization" name="organization" autoComplete="organization" minLength={2} maxLength={160} required placeholder="Your organization" />
          </div>
          <div>
            <label className={labelClass} htmlFor="role">Your role <span className="normal-case tracking-normal text-paper/35">(optional)</span></label>
            <input className={fieldClass} id="role" name="role" maxLength={80} placeholder="e.g. Engineer, Founder, Security lead" />
          </div>
          <div>
            <label className={labelClass} htmlFor="use_case">What are you planning to secure? <span className="normal-case tracking-normal text-paper/35">(optional)</span></label>
            <textarea className={fieldClass} id="use_case" name="use_case" rows={3} maxLength={1000} placeholder="Tell us briefly about your agents or deployment." />
          </div>
          <div className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
            <label htmlFor="website">Leave this field empty</label>
            <input id="website" name="website" tabIndex={-1} autoComplete="off" />
          </div>
          {error && <p role="alert" className="text-sm text-red-300">{error}</p>}
          <button type="submit" disabled={status === "submitting"} className="inline-flex w-full items-center justify-center rounded-sm bg-brand px-6 py-4 font-mono text-sm font-semibold text-ink transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60">
            {status === "submitting" ? "Submitting..." : "Get the free deployment guide"}
          </button>
          <p className="text-xs leading-5 text-paper/40">We'll use these details to understand interest in Cerbere AG and respond if needed. This does not create a user account or subscribe you to marketing emails.</p>
        </form>
      </div>
    </main>
  );
}
