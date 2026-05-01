"use client";

export default function InvitationLetter() {
  return (
    <div className="relative z-10 mx-auto w-[84%] rounded-[26px] border border-[#ebdece] bg-[#faf4ea]/95 px-4 pb-24 pt-8 shadow-[0_18px_45px_rgba(123,91,65,0.16)] sm:w-[84%] sm:px-6 sm:pb-28 sm:pt-10 md:w-[78%] md:rounded-[34px] md:px-12 md:pb-32 md:pt-14 lg:w-[74%]">
      <div className="pointer-events-none absolute inset-x-3 top-3 h-[calc(100%-4.8rem)] rounded-[20px] border border-[#e4d5c5] sm:inset-x-4 sm:top-4 sm:h-[calc(100%-5.4rem)] sm:rounded-[22px] md:inset-x-5 md:top-5 md:h-[calc(100%-6rem)] md:rounded-[28px]" />

      <div className="relative z-10 text-center">
        <div className="mx-auto mb-5 flex h-10 w-10 items-center justify-center rounded-full border border-[#d9c5b1] text-[13px] text-[#b6977f] sm:h-11 sm:w-11 md:mb-7 md:h-14 md:w-14 md:text-base">
          H
        </div>

        <p className="text-[10px] font-semibold tracking-[0.22em] text-[#7c5c4c] sm:text-[11px] md:text-[13px]">
          MR. &amp; MRS. ZAKEER
        </p>
        <p className="mt-1 text-[9px] tracking-[0.24em] text-[#b89e8e] sm:text-[10px] md:text-[11px]">
          TOGETHER WITH
        </p>
        <p className="mt-2 text-[10px] font-semibold tracking-[0.22em] text-[#7c5c4c] sm:text-[11px] md:text-[13px]">
          MR. &amp; MRS. ZAFIR ISMAIL
        </p>

        <p className="mx-auto mt-4 max-w-[240px] text-[8px] leading-4 tracking-[0.16em] text-[#b7a08f] sm:max-w-[280px] sm:text-[9px] md:mt-5 md:max-w-[420px] md:text-[11px] md:leading-6">
          REQUEST THE PLEASURE OF YOUR COMPANY TO CELEBRATE THE MARRIAGE OF
          THEIR CHILDREN
        </p>

        <h3 className="mt-4 text-[1.8rem] leading-none text-[#ca7750] sm:text-[2.3rem] md:mt-5 md:text-[3.3rem] lg:text-[3.7rem]">
          Zerlin <span className="text-[#d8baab]">&amp;</span> Hashimi
        </h3>

        <div className="mt-4 md:mt-6">
          <p className="text-[9px] tracking-[0.30em] text-[#9f7e6b] sm:text-[10px] md:text-xs">
            MAY · SATURDAY
          </p>
          <p className="mt-2 text-[2rem] leading-none text-[#7b5b4a] sm:text-[2.3rem] md:text-[3.3rem]">
            23
          </p>
          <p className="mt-2 text-[9px] tracking-[0.18em] text-[#9f7e6b] sm:text-[10px] md:text-xs">
            7:15 PM · 2026
          </p>
          <p className="mt-2 text-[8px] tracking-[0.11em] text-[#b7a08f] sm:text-[9px] md:text-[11px]">
            GRAND BALLROOM, WATERS EDGE
          </p>
        </div>
      </div>
    </div>
  );
}