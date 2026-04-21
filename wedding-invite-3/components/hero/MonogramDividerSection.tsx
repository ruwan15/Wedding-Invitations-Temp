"use client";

import { Volume2 } from "lucide-react";

export default function MonogramDividerSection() {
  return (
    <section className="relative bg-[var(--bg-main)] px-6 py-10 md:px-10 md:py-14 xl:px-24">
      <button
        type="button"
        className="absolute right-6 top-6 z-10 flex h-14 w-14 items-center justify-center rounded-full border border-white/35 bg-white/10 text-[var(--gold)] backdrop-blur-sm md:right-10 md:top-8"
      >
        <Volume2 className="h-5 w-5" strokeWidth={1.8} />
      </button>

      <div className="mx-auto max-w-[980px]">
        <div className="h-px w-full bg-[rgba(169,134,74,0.18)]" />

        <div className="flex flex-col items-center justify-center py-10 md:py-14">
          <div className="font-serif text-[46px] leading-none text-[var(--text-main)] md:text-[72px]">
            V<span className="mx-2 text-[var(--gold)]">&amp;</span>S
          </div>

          <p className="mt-6 text-[10px] uppercase tracking-[0.55em] text-[rgba(144,126,105,0.55)] md:text-[12px]">
            Viraj &amp; Sandu · 2026
          </p>
        </div>
      </div>
    </section>
  );
}