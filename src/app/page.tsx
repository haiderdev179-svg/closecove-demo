"use client";

import Link from "next/link";
import { ChatWidget } from "@/components/ChatWidget";
import { useBusiness } from "@/lib/business-context";
import { openingText, tradeList } from "@/lib/data";

const steps = [
  { title: "You miss a call", body: "You are on a roof, under a sink or driving. The call goes unanswered." },
  { title: "They get a text", body: "Within 60 seconds the caller gets a text from your business." },
  { title: "The details are taken", body: "Name, preferred time, the problem and the address, one question at a time." },
  { title: "You get the request", body: "It reaches your phone and email, and goes on your calendar. You confirm it." },
];

const plans = [
  {
    name: "Starter",
    setup: 300,
    monthly: 150,
    highlight: false,
    perks: ["Missed-call text-back within 60 seconds", "Website booking chat agent", "Google Calendar sync", "Up to 300 conversations per month", "Instant SMS and email alerts", "Owner dashboard"],
    note: "Your first month is free. No genuine booking request within 30 days of launch? We refund the setup fee you paid, up to $300. Conditions apply.",
  },
  {
    name: "Growth",
    setup: 650,
    monthly: 250,
    highlight: true,
    perks: ["Everything in Starter", "Automated win-back and reminder workflows", "Custom lead qualification and screening", "Unlimited conversations", "Monthly check-in call", "Lead audit of how you handle missed calls"],
    note: "",
  },
];

const card = "rounded-[22px] border border-slate-200 bg-white p-5 shadow-[0_10px_20px_rgba(15,23,42,0.03)]";

export default function HomePage() {
  const { business, selectTrade } = useBusiness();

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--ink)]">
      <main className="mx-auto max-w-[1200px] px-4 pb-24 pt-8 md:px-6 lg:px-8">
        <section className="grid items-start gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--text-muted)]">
              Missed-call text-back for contractors
            </p>
            <h1 className="mt-4 text-[2.7rem] font-black leading-[1] tracking-[-0.06em] text-[var(--foreground)] md:text-[3.8rem]">
              Don&apos;t lose the job because you couldn&apos;t pick up.
            </h1>
            <p className="mt-4 max-w-[520px] text-base leading-7 text-[var(--text-muted)] md:text-lg">
              See what your caller gets when you miss them, and what lands on your phone. Pick your trade.
            </p>

            <div className="mt-7 flex flex-wrap gap-2.5" role="group" aria-label="Your trade">
              {tradeList.map((trade) => {
                const active = trade.id === business.id;
                return (
                  <button
                    key={trade.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => selectTrade(trade.id)}
                    className={`rounded-full border px-5 py-2.5 text-sm font-medium transition-all duration-200 ${
                      active
                        ? "border-[#ff9a6d] bg-[#fff1ea] text-[var(--foreground)] shadow-[0_10px_24px_rgba(255,122,69,0.12)]"
                        : "border-[var(--line)] bg-white/50 text-[var(--ink)] hover:border-[#ff8a5b] hover:bg-white"
                    }`}
                  >
                    {trade.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/demo/missed-call" className="rounded-full bg-[var(--ember)] px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_24px_rgba(255,122,69,0.22)] transition hover:-translate-y-0.5">
                Watch a missed call →
              </Link>
              <button
                type="button"
                onClick={() => window.dispatchEvent(new Event("closecove-open-chat"))}
                className="rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#0f172a] transition hover:-translate-y-0.5"
              >
                Try the website chat
              </button>
            </div>
          </div>

          <div key={business.id} className="animate-fade-up rounded-[26px] border border-[var(--line)] bg-white p-5 shadow-[0_26px_70px_rgba(13,23,40,0.10)]">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--text-muted)]">Sample business</p>
            <p className="mt-1 text-xl font-semibold text-[var(--foreground)]">{business.name}</p>
            <p className="text-sm text-slate-500">{business.city}</p>

            <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--text-muted)]">The text your caller gets</p>
            <p className="mt-2 rounded-2xl rounded-bl-sm bg-[#dfeaf7] px-4 py-3 text-sm leading-6 text-slate-700">{openingText(business)}</p>

            <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--text-muted)]">Jobs it takes requests for</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {business.services.map((service) => (
                <span key={service} className="rounded-full border border-slate-200 bg-[#f8fafc] px-3 py-1.5 text-xs text-slate-700">{service}</span>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-16">
          <h2 className="text-3xl font-black tracking-[-0.06em] text-[#0f172a]">How it works</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <article key={step.title} className={card}>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#ff7a45]">Step {i + 1}</p>
                <h3 className="mt-3 text-lg font-semibold text-[#0f172a]">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{step.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="pricing" className="mt-16">
          <h2 className="text-3xl font-black tracking-[-0.06em] text-[#0f172a]">CloseCove pricing</h2>
          <p className="mt-2 text-sm text-slate-600">Save 20% on the monthly fee when you pay yearly.</p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {plans.map((plan) => (
              <article key={plan.name} className={`${card} ${plan.highlight ? "!border-[#ffd4bf] !bg-[#fffaf5]" : ""}`}>
                <h3 className="text-xl font-semibold text-[#0f172a]">{plan.name}</h3>
                <p className="mt-3 text-3xl font-black tracking-[-0.06em] text-[#0f172a]">${plan.setup}</p>
                <p className="text-xs text-slate-500">one-time setup + ${plan.monthly}/month</p>
                <ul className="mt-4 space-y-2 text-sm text-slate-600">
                  {plan.perks.map((perk) => (
                    <li key={perk}>• {perk}</li>
                  ))}
                </ul>
                {plan.note && <p className="mt-4 text-xs leading-5 text-slate-500">{plan.note}</p>}
              </article>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <a href="https://closecove.com/#inquire" className="rounded-full bg-[var(--ember)] px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5">
              Get this for my business
            </a>
            <a href="https://closecove.com/terms" className="text-sm text-slate-500 underline underline-offset-2">Terms</a>
          </div>
        </section>

        <footer className="mt-16 border-t border-slate-200 pt-8 text-center text-xs text-slate-500">
          Demo by CloseCove. {business.name} is a made-up business and all names and numbers are samples.
        </footer>
      </main>
      <ChatWidget />
    </div>
  );
}
