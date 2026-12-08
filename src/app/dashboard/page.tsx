"use client";

import { useBusiness } from "@/lib/business-context";
import { useLeads } from "@/lib/leads-context";
import { calendarNote, ownerText } from "@/lib/data";

export default function DashboardPage() {
  const { business } = useBusiness();
  const { leads } = useLeads();
  const onCalendar = leads.filter((l) => calendarNote(l.time).startsWith("Added")).length;
  const latest = leads[0];

  return (
    <main className="page-shell flex-1 px-4 py-8 text-[var(--cc-text)]">
      <div className="mx-auto max-w-6xl">
        <div className="cc-panel mb-8 rounded-[28px] p-6">
          <p className="cc-section-label">Owner view · sample data</p>
          <h1 className="mt-2 font-display text-4xl uppercase text-[var(--cc-navy)]">{business.name}</h1>
          <p className="mt-2 max-w-2xl text-sm text-[var(--cc-text-muted)]">
            Every booking request in one place. Watch a missed call or use the website chat and it shows up here.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { label: "Booking requests", value: leads.length },
            { label: "Added to calendar", value: onCalendar },
            { label: "Need a time from you", value: leads.length - onCalendar },
          ].map((card) => (
            <article key={card.label} className="cc-metric-card rounded-[22px] p-5">
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-[var(--cc-text-muted)]">{card.label}</p>
              <p className="mt-3 font-display text-4xl text-[var(--cc-navy)]">{card.value}</p>
            </article>
          ))}
        </div>

        {latest && (
          <section className="cc-panel mt-8 rounded-[28px] p-5">
            <p className="text-xs uppercase tracking-[0.2em] text-[var(--cc-orange)]">Latest alert to your phone</p>
            <p className="mt-2 text-sm leading-6 text-[var(--cc-navy)]">{ownerText(business, latest)}</p>
          </section>
        )}

        <section className="cc-panel mt-8 overflow-hidden rounded-[28px]">
          <div className="border-b border-[var(--cc-border)] bg-[rgba(236,243,251,0.7)] px-5 py-4">
            <h2 className="font-display text-lg uppercase text-[var(--cc-navy)]">Booking requests</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="bg-white/50 text-[var(--cc-text-muted)]">
                <tr>
                  {["Name", "Phone", "Requested time", "Job", "Source", "Logged"].map((heading) => (
                    <th key={heading} className="px-5 py-3 font-medium">{heading}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {leads.map((lead) => (
                  <tr key={lead.id} className={`border-t border-[var(--cc-border)] ${lead.id.startsWith("live-") ? "lead-row--highlight" : "bg-white/35"}`}>
                    <td className="px-5 py-3 font-medium text-[var(--cc-navy)]">
                      {lead.id.startsWith("live-") && <span className="lead-badge mr-2">New</span>}
                      {lead.name}
                    </td>
                    <td className="px-5 py-3 text-[var(--cc-text-muted)]">{lead.phone}</td>
                    <td className="px-5 py-3">{lead.time}</td>
                    <td className="px-5 py-3">
                      {lead.job}
                      <span className="block text-xs text-[var(--cc-text-muted)]">{lead.address}</span>
                    </td>
                    <td className="px-5 py-3">{lead.source}</td>
                    <td className="px-5 py-3 text-[var(--cc-text-muted)]">{lead.createdAt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="mt-8 flex justify-center">
          <a href="https://closecove.com/#inquire" className="rounded-full bg-[var(--cc-orange)] px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5">
            Get this for my business
          </a>
        </div>
      </div>
    </main>
  );
}
