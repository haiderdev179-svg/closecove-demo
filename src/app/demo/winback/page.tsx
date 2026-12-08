"use client";

import { useBusiness } from "@/lib/business-context";

const statusLabel = { replied: "Replied", sent: "Reminder sent", "not-due": "Not due yet" } as const;

export default function WinbackPage() {
  const { business } = useBusiness();
  const { customers, trigger, message, reply, dueAfterMonths } = business.reminders;
  const replied = customers.find((c) => c.status === "replied");

  return (
    <main className="page-shell flex-1 px-4 py-8 text-[var(--cc-text)]">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 rounded-[28px] border border-[var(--cc-border)] bg-white/80 p-5 shadow-[0_18px_36px_rgba(15,23,42,0.05)]">
          <p className="cc-section-label">Growth plan · {business.label} example</p>
          <h1 className="mt-1 font-display text-4xl uppercase text-[var(--cc-navy)]">Reminders and win-back</h1>
          <p className="mt-2 max-w-2xl text-sm text-[var(--cc-text-muted)]">
            Past customers who are due again get a short text, so the next job can come from people who already know you.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <section className="cc-panel rounded-[28px] p-5">
            <h2 className="font-display text-lg uppercase text-[var(--cc-navy)]">Past customers</h2>
            <p className="mb-4 text-xs text-[var(--cc-text-muted)]">Reminder rule: {trigger}</p>
            <ul className="space-y-2">
              {customers.map((c) => (
                <li
                  key={c.id}
                  className={`flex flex-wrap items-center justify-between gap-2 rounded-[18px] border px-4 py-3 ${
                    c.monthsAgo >= dueAfterMonths ? "border-[#f4c98f] bg-[#fffaf1]" : "border-[var(--cc-border)] bg-white/80"
                  }`}
                >
                  <div>
                    <p className="font-medium text-[var(--cc-navy)]">{c.name}</p>
                    <p className="text-xs text-[var(--cc-text-muted)]">{c.lastJob} · {c.monthsAgo} months ago</p>
                  </div>
                  <span className={`text-xs font-semibold ${c.status === "replied" ? "text-[#1d7a52]" : "text-[var(--cc-text-muted)]"}`}>
                    {statusLabel[c.status]}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <aside className="cc-panel h-fit rounded-[26px] p-5">
            <p className="text-xs uppercase tracking-[0.2em] text-[var(--cc-orange)]">Example text</p>
            <h3 className="mt-1 font-display text-2xl uppercase text-[var(--cc-navy)]">{replied?.name}</h3>
            <p className="mt-4 rounded-2xl rounded-bl-sm border border-[var(--cc-border)] bg-[rgba(237,243,250,0.75)] px-3 py-2 text-sm leading-relaxed">{message}</p>
            <p className="mt-3 ml-8 rounded-2xl rounded-br-sm border border-[#a7f3d0] bg-[#e8f8f0] px-3 py-2 text-sm text-[#1d7a52]">{reply}</p>
          </aside>
        </div>
      </div>
    </main>
  );
}
