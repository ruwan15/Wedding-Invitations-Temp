"use client";

import { Volume2, CalendarDays, Clock3, MapPin } from "lucide-react";

function DetailCard({
  icon,
  label,
  title,
  subtitle,
  footer,
}: {
  icon: React.ReactNode;
  label: string;
  title: React.ReactNode;
  subtitle?: string;
  footer?: string;
}) {
  return (
    <div className="flex min-h-[320px] flex-col items-center justify-center border border-[rgba(169,134,74,0.18)] px-8 py-12 text-center md:min-h-[420px]">
      <div className="text-[var(--gold)]">{icon}</div>

      <p className="mt-8 text-[11px] uppercase tracking-[0.28em] text-[rgba(244,238,226,0.42)] md:text-[12px]">
        {label}
      </p>

      <div className="mt-8 font-serif text-[42px] leading-[1.12] text-[#efe5d7] md:text-[64px]">
        {title}
      </div>

      {subtitle ? (
        <p className="mt-5 font-serif text-[22px] italic text-[rgba(239,229,215,0.42)] md:text-[28px]">
          {subtitle}
        </p>
      ) : null}

      {footer ? (
        <p className="mt-5 font-serif text-[20px] italic text-[rgba(239,229,215,0.35)] md:text-[24px]">
          {footer}
        </p>
      ) : null}
    </div>
  );
}

export default function EventDetailsSection() {
  return (
    <section className="relative bg-[#171008] px-6 py-16 text-[#efe5d7] md:px-10 md:py-24 xl:px-24">
      <button
        type="button"
        className="absolute right-6 top-6 z-10 flex h-14 w-14 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[var(--gold)] backdrop-blur-sm md:right-10 md:top-8"
      >
        <Volume2 className="h-5 w-5" strokeWidth={1.8} />
      </button>

      <div className="mx-auto max-w-[1400px]">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.42em] text-[var(--gold)] md:text-[13px]">
              The Itinerary
            </p>

            <h2 className="mt-5 font-serif text-[56px] leading-[0.95] text-[#efe5d7] md:text-[92px]">
              Event Details
            </h2>
          </div>

          <div className="pb-4 text-left md:text-right">
            <p className="font-serif text-[24px] italic text-[rgba(239,229,215,0.65)] md:text-[34px]">
              Monarch Imperial
            </p>
          </div>
        </div>

        <div className="mt-8 h-px w-full bg-[rgba(169,134,74,0.22)]" />

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3">
          <DetailCard
            icon={<CalendarDays className="h-7 w-7 md:h-8 md:w-8" strokeWidth={1.8} />}
            label="The Date"
            title={
              <>
                Thursday, May
                <br />
                28
              </>
            }
            footer="2026"
          />

          <DetailCard
            icon={<Clock3 className="h-7 w-7 md:h-8 md:w-8" strokeWidth={1.8} />}
            label="The Time"
            title="06:30 PM"
            subtitle="Arrival & Cocktails"
          />

          <DetailCard
            icon={<MapPin className="h-7 w-7 md:h-8 md:w-8" strokeWidth={1.8} />}
            label="The Venue"
            title={
              <>
                Monarch
                <br />
                Imperial
              </>
            }
            subtitle="Sri Jayawardenepura Kotte"
          />
        </div>
      </div>
    </section>
  );
}