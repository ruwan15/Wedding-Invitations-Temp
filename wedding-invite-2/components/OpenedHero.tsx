"use client";

import EnvelopeSection from "./EnvelopeSection";
import FlipCardsSection from "./FlipCardsSection";
import { host } from "@/app/fonts";

export default function OpenedHero() {
  return (
    <section className="relative isolate min-h-screen overflow-hidden bg-[#f6efe7] px-3 py-2 sm:px-4 md:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.75),_rgba(246,239,231,0.96)_55%,_rgba(239,229,217,1)_100%)]" />

      <div className="relative mx-auto flex min-h-[96vh] w-full max-w-[1850px] flex-col items-center justify-start pt-2 sm:pt-4 md:min-h-screen md:pt-0">
        {" "}
        <div className="w-full text-center">
          <p className="mb-2 text-[9px] tracking-[0.42em] text-[#d2a489] sm:mb-3 sm:text-[10px] md:mt-10 md:text-xs">
            WITH JOY IN OUR HEARTS
          </p>

          <h1
            className={`${host.className} text-[2rem] leading-none text-[#ca7750] sm:text-[3rem] md:text-[4.3rem] lg:text-[5rem]`}
          >
            You&apos;re Invited!
          </h1>

          <p className="mt-3 text-[10px] tracking-[0.28em] text-[#dec6b7] sm:text-xs md:mt-4 md:text-base">
            TO THE WEDDING OF
          </p>
        </div>
        <div className="mt-3 flex w-full items-center justify-center gap-2 sm:mt-4 sm:gap-3 md:mt-5 md:gap-6">
          <h2 className="text-[2.2rem] leading-none text-[#ca7750] sm:text-[3.2rem] md:text-[4.8rem] lg:text-[5.8rem]">
            Hashimi
          </h2>

          <div className="flex items-center gap-2 sm:gap-3 md:gap-4">
            <span className="h-px w-4 bg-[#ead8cb] sm:w-6 md:w-10" />
            <span className="text-sm text-[#e2bbad] sm:text-base md:text-2xl">
              ♡
            </span>
            <span className="h-px w-4 bg-[#ead8cb] sm:w-6 md:w-10" />
          </div>

          <h2 className="text-[2.2rem] leading-none text-[#ca7750] sm:text-[3.2rem] md:text-[4.8rem] lg:text-[5.8rem]">
            Zerlin
          </h2>
        </div>
        <EnvelopeSection />
      </div>
    </section>
  );
}
