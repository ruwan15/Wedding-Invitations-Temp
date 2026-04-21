"use client";

import { Volume2, MapPin } from "lucide-react";

export default function VenueSection() {
  return (
    <section className="relative bg-[var(--bg-main)] px-6 py-16 md:px-10 md:py-24 xl:px-24">
      <button
        type="button"
        className="absolute right-6 top-6 z-10 flex h-14 w-14 items-center justify-center rounded-full border border-white/35 bg-white/10 text-[var(--gold)] backdrop-blur-sm md:right-10 md:top-8"
      >
        <Volume2 className="h-5 w-5" strokeWidth={1.8} />
      </button>

      <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
        <div className="mx-auto w-full max-w-[760px]">
          <div className="overflow-hidden rounded-[28px] shadow-[0_25px_55px_rgba(64,46,18,0.14)]">
            <img
              src="/images/couple.jpg"
              alt="Monarch Imperial"
              className="h-[320px] w-full object-cover md:h-[520px]"
            />
          </div>
        </div>

        <div className="mx-auto w-full max-w-[620px]">
          <div className="rounded-[30px] bg-[#f7f7f7] px-8 py-10 shadow-[0_25px_50px_rgba(60,45,22,0.08)] md:px-12 md:py-14">
            <p className="text-[12px] font-semibold uppercase tracking-[0.42em] text-[#6e5938] md:text-[13px]">
              Venue Location
            </p>

            <h2 className="mt-6 font-serif text-[46px] leading-[1] text-[var(--text-main)] md:text-[66px]">
              Monarch Imperial
            </h2>

            <p className="mt-8 font-serif text-[22px] italic leading-[1.8] text-[var(--text-muted)] md:text-[30px]">
              Sri Jayawardenepura Kotte, Sri Lanka
            </p>

            <div className="mt-10 space-y-4">
              <p className="text-[16px] uppercase tracking-[0.28em] text-[rgba(43,34,28,0.58)] md:text-[18px]">
                Thursday, May 28, 2026
              </p>
              <p className="text-[16px] uppercase tracking-[0.28em] text-[rgba(43,34,28,0.58)] md:text-[18px]">
                06:30 PM Onwards
              </p>
            </div>

            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noreferrer"
              className="mt-10 inline-flex min-h-[58px] items-center gap-3 rounded-full bg-[#1e160b] px-8 text-[13px] font-semibold uppercase tracking-[0.28em] text-white transition hover:opacity-90 md:min-h-[64px] md:px-10"
            >
              <MapPin className="h-4 w-4" strokeWidth={2} />
              Connect Live Location
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}