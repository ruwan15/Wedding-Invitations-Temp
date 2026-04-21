"use client";

import { Sparkles, Volume2 } from "lucide-react";

export default function RsvpSection() {
  return (
    <section className="relative bg-[#f4eee4] px-6 py-16 md:px-10 md:py-24 xl:px-24">
      <button
        type="button"
        className="absolute right-6 top-6 z-10 flex h-14 w-14 items-center justify-center rounded-full border border-white/35 bg-white/10 text-[var(--gold)] backdrop-blur-sm md:right-10 md:top-8"
      >
        <Volume2 className="h-5 w-5" strokeWidth={1.8} />
      </button>

      <div className="mx-auto max-w-[980px]">
        <div className="text-center">
          <div className="flex justify-center">
            <Sparkles className="h-8 w-8 text-[var(--gold)]" strokeWidth={1.8} />
          </div>

          <h2 className="mt-6 font-serif text-[52px] leading-[0.95] text-[var(--text-main)] md:text-[92px]">
            Will You Join Us?
          </h2>

          <p className="mt-5 font-serif text-[20px] italic text-[var(--text-muted)] md:text-[28px]">
            Kindly respond by the thirtieth of April
          </p>
        </div>

        <form className="mx-auto mt-14 max-w-[760px] space-y-8">
          <div>
            <label className="mb-3 block text-[11px] font-semibold uppercase tracking-[0.42em] text-[rgba(43,34,28,0.45)] md:text-[12px]">
              Full Name
            </label>
            <input
              type="text"
              placeholder="John & Jane Doe"
              className="h-[62px] w-full rounded-[18px] border border-[rgba(169,134,74,0.24)] bg-transparent px-5 font-serif text-[20px] italic text-[var(--text-main)] outline-none placeholder:text-[rgba(144,126,105,0.7)] md:h-[72px] md:px-6 md:text-[24px]"
            />
          </div>

          <div>
            <label className="mb-3 block text-[11px] font-semibold uppercase tracking-[0.42em] text-[rgba(43,34,28,0.45)] md:text-[12px]">
              Guests
            </label>
            <select className="h-[62px] w-full rounded-[18px] border border-[rgba(169,134,74,0.24)] bg-transparent px-5 text-[18px] text-[var(--text-main)] outline-none md:h-[72px] md:px-6 md:text-[22px]">
              <option>1 Guest (Just Me)</option>
              <option>2 Guests</option>
              <option>3 Guests</option>
              <option>Family</option>
            </select>
          </div>

          <div>
            <label className="mb-3 block text-[11px] font-semibold uppercase tracking-[0.42em] text-[rgba(43,34,28,0.45)] md:text-[12px]">
              Dietary Notes
            </label>
            <textarea
              placeholder="Allergies, Vegan, etc."
              rows={5}
              className="w-full rounded-[18px] border border-[rgba(169,134,74,0.24)] bg-transparent px-5 py-5 text-[18px] text-[var(--text-main)] outline-none placeholder:text-[rgba(144,126,105,0.55)] md:px-6 md:py-6 md:text-[22px]"
            />
          </div>

          <button
            type="submit"
            className="flex min-h-[60px] w-full items-center justify-center rounded-full bg-[#1b140a] text-[12px] font-semibold uppercase tracking-[0.35em] text-white transition hover:opacity-92 md:min-h-[68px] md:text-[13px]"
          >
            Send RSVP
          </button>
        </form>
      </div>
    </section>
  );
}