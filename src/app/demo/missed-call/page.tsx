"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { useBusiness } from "@/lib/business-context";
import { useLeads } from "@/lib/leads-context";
import { missedCallThread, ownerText } from "@/lib/data";

const MISSED_AT = 2500;
const FIRST_TEXT_AT = 3800;
const GAP = 1300;

export default function MissedCallPage() {
  const { business } = useBusiness();
  const [runId, setRunId] = useState(0);

  // A new key restarts the whole sequence when replayed or when the trade changes
  return <Sequence key={`${business.id}-${runId}`} onReplay={() => setRunId((n) => n + 1)} />;
}

function Sequence({ onReplay }: { onReplay: () => void }) {
  const { business } = useBusiness();
  const { addLead } = useLeads();
  const thread = useMemo(() => missedCallThread(business), [business]);
  const [missed, setMissed] = useState(false);
  const [shown, setShown] = useState(0);
  const [done, setDone] = useState(false);
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const { name, phone, time, job, address } = business.call;
    const timers = [
      window.setTimeout(() => setMissed(true), MISSED_AT),
      ...thread.map((_, i) => window.setTimeout(() => setShown(i + 1), FIRST_TEXT_AT + i * GAP)),
      window.setTimeout(() => {
        setDone(true);
        addLead({ name, phone, time, job, address, source: "Missed call" });
      }, FIRST_TEXT_AT + thread.length * GAP),
    ];
    return () => timers.forEach(clearTimeout);
  }, [addLead, business, thread]);

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: "smooth" });
  }, [shown]);

  return (
    <main className="page-shell flex-1 px-4 py-8 text-[var(--cc-text)]">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 rounded-[28px] border border-[var(--cc-border)] bg-white/80 p-5 shadow-[0_18px_36px_rgba(15,23,42,0.05)]">
          <div>
            <p className="cc-section-label">{business.label} example</p>
            <h1 className="mt-1 font-display text-4xl uppercase text-[var(--cc-navy)]">Missed call → booking request</h1>
            <p className="mt-2 max-w-xl text-sm text-[var(--cc-text-muted)]">
              A customer calls {business.name} and nobody can pick up. Watch what happens next.
            </p>
          </div>
          <button
            type="button"
            onClick={onReplay}
            className="rounded-full bg-[var(--cc-orange)] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_12px_22px_rgba(255,116,69,0.18)] transition hover:-translate-y-0.5"
          >
            Replay
          </button>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <section className="cc-panel-dark flex flex-col items-center rounded-[30px] p-8">
            <p className="mb-6 text-xs uppercase tracking-[0.24em] text-slate-300">Incoming call</p>
            <div className={`relative ${missed ? "" : "animate-shake"}`}>
              {!missed && <span className="animate-ring absolute inset-[-18px] rounded-[42px] border-2 border-[var(--cc-orange)]" />}
              <div className="relative flex h-[220px] w-[240px] lg:h-[380px] flex-col items-center overflow-hidden rounded-[40px] border border-white/10 bg-[linear-gradient(180deg,#1a2333_0%,#0f1728_100%)] px-6 pt-12 text-center">
                <p className="font-display text-xl uppercase text-slate-100">{business.call.name}</p>
                <p className="mt-1 text-sm text-slate-300">{business.call.phone}</p>
                <p className="mt-10 text-lg font-medium text-slate-100">{missed ? "Missed call" : "Ringing…"}</p>
                {missed && <p className="mt-2 text-sm text-[#fca5a5]">Nobody could pick up</p>}
              </div>
            </div>
          </section>

          <section className="cc-panel-dark rounded-[30px] p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-slate-300">Text thread</p>
                <p className="mt-1 font-medium text-slate-100">{business.name}</p>
              </div>
              <span className="rounded-full border border-[rgba(255,116,69,0.25)] bg-[rgba(255,116,69,0.12)] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--cc-orange)]">
                First text within 60 seconds
              </span>
            </div>
            <div ref={scroller} className="flex h-[560px] flex-col gap-3 overflow-y-auto rounded-[24px] border border-white/8 bg-[rgba(16,26,38,0.72)] p-4">
              {shown === 0 && <p className="m-auto text-sm text-slate-300">Waiting for the call to go unanswered…</p>}
              {thread.slice(0, shown).map((b) => (
                <div key={b.id} className={`animate-fade-up flex ${b.from === "business" ? "justify-start" : "justify-end"}`}>
                  <div
                    className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm ${
                      b.from === "business" ? "rounded-bl-sm bg-[#1d2433] text-slate-100" : "rounded-br-sm bg-[var(--cc-orange)] text-[#0f172a]"
                    }`}
                  >
                    {b.text}
                  </div>
                </div>
              ))}
            </div>
            {done && (
              <div className="animate-fade-up mt-4 w-full rounded-2xl border border-[#2fd58d]/40 bg-[#1a7b4f]/20 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-[#a7f3d0]">Text on the owner&apos;s phone</p>
                <p className="mt-2 text-sm leading-6 text-slate-100">{ownerText(business, business.call)}</p>
                <Link href="/dashboard" className="mt-3 inline-block text-sm font-semibold text-[var(--cc-orange)]">
                  See it on the dashboard →
                </Link>
                <a href="https://closecove.com/#inquire" className="ml-4 inline-block text-sm font-semibold text-slate-100 underline underline-offset-2">
                  Get this for my business
                </a>
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
