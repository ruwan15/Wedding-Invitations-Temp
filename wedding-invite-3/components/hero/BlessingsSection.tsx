"use client";

import { Heart, Volume2 } from "lucide-react";

export default function BlessingsSection() {
  return (
    <section className="relative bg-[var(--bg-main)] px-6 py-16 md:px-10 md:py-24 xl:px-24">
      <button
        type="button"
        className="absolute right-6 top-6 z-10 flex h-14 w-14 items-center justify-center rounded-full border border-white/35 bg-white/10 text-[var(--gold)] backdrop-blur-sm md:right-10 md:top-8"
      >
        <Volume2 className="h-5 w-5" strokeWidth={1.8} />
      </button>

      <div className="mx-auto max-w-[980px] text-center">
        <div className="flex justify-center">
          <Heart className="h-8 w-8 text-[var(--gold)]" strokeWidth={1.8} />
        </div>

        <h2 className="mt-6 font-serif text-[48px] leading-[0.95] text-[var(--text-main)] md:text-[86px]">
          Blessings &amp; Wishes
        </h2>

        <p className="mt-5 font-serif text-[20px] italic text-[var(--text-muted)] md:text-[28px]">
          Share your love and warm words for our new journey.
        </p>

        <div className="mt-12 rounded-[28px] bg-[#f3ede3] px-6 py-6 shadow-[0_20px_45px_rgba(67,49,20,0.08)] md:px-10 md:py-10">
          <form className="space-y-6 text-left">
            <input
              type="text"
              placeholder="Your Name"
              className="h-[62px] w-full rounded-[18px] border border-[rgba(169,134,74,0.24)] bg-transparent px-5 text-[18px] text-[var(--text-main)] outline-none placeholder:text-[var(--text-muted)] md:h-[72px] md:px-6 md:text-[22px]"
            />

            <textarea
              placeholder="Write your blessing or wish..."
              rows={6}
              className="w-full rounded-[18px] border border-[rgba(169,134,74,0.24)] bg-transparent px-5 py-5 text-[18px] text-[var(--text-main)] outline-none placeholder:text-[var(--text-muted)] md:px-6 md:py-6 md:text-[22px]"
            />

            <button
              type="submit"
              className="inline-flex min-h-[58px] items-center justify-center rounded-full bg-[#a07b3f] px-10 text-[12px] font-semibold uppercase tracking-[0.32em] text-white transition hover:opacity-90 md:min-h-[64px] md:px-12 md:text-[13px]"
            >
              Send Blessing
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}