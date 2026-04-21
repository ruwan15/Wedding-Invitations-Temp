"use client";

export default function LoveQuoteSection() {
  return (
    <section className="relative mt-16 overflow-hidden rounded-[2rem] border border-white/40 bg-[#f8f1e7]/90 px-6 py-16 shadow-[0_18px_45px_rgba(126,92,68,0.08)] sm:px-10 md:mt-24 md:px-20 md:py-24">
      {/* soft center glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.58),_rgba(248,241,231,0.94)_55%,_rgba(242,232,220,1)_100%)]" />

      {/* left floral blur */}
      <div className="absolute left-0 top-0 h-full w-[30%] bg-[radial-gradient(circle_at_left,_rgba(228,200,180,0.18),_transparent_70%)]" />

      {/* right floral artwork */}
      <div className="absolute bottom-0 right-0 h-[90%] w-[38%] opacity-60">
        <div className="absolute bottom-0 right-0 h-full w-full bg-[radial-gradient(circle_at_bottom_right,_rgba(214,178,154,0.22),_transparent_65%)]" />

        {/* floral shapes */}
        <div className="absolute bottom-0 right-0 h-[220px] w-[220px] rounded-full bg-[#f2e1d4]/70 blur-[2px]" />
        <div className="absolute bottom-10 right-20 h-[160px] w-[160px] rounded-full bg-[#edd7c5]/60 blur-[2px]" />
        <div className="absolute bottom-20 right-36 h-[120px] w-[120px] rounded-full bg-[#e9cfbb]/55 blur-[2px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[800px] text-center">
        {/* top label */}
        <div className="flex items-center justify-center gap-4 md:gap-6">
          <span className="h-px w-12 bg-[#e2bfa9] md:w-20" />
          <p className="text-[10px] tracking-[0.45em] text-[#d4aa90] md:text-xs">
            EST. 2026
          </p>
          <span className="h-px w-12 bg-[#e2bfa9] md:w-20" />
        </div>

        {/* quote */}
        <p className="mx-auto mt-8 max-w-[720px] font-serif text-lg italic leading-relaxed text-[#7d6c63] sm:text-xl md:text-[2rem]">
          “Love is not just something you feel, it’s something you do.”
        </p>

        {/* bottom text */}
        <p className="mt-8 text-sm italic text-[#d4aa90] md:text-base">
          We can’t wait to celebrate with you
        </p>
      </div>
    </section>
  );
}