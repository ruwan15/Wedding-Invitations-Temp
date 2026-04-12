"use client";

import { useState } from "react";

type InvitationCardProps = {
  onOpen?: () => void;
};

export default function InvitationCard({
  onOpen,
}: InvitationCardProps) {
  const [opening, setOpening] = useState(false);
  const [opened, setOpened] = useState(false);

  const handleOpen = () => {
    if (opening || opened) return;

    setOpening(true);

    setTimeout(() => {
      setOpened(true);
      setOpening(false);
      onOpen?.();
    }, 1800);
  };

  if (opened) return null;

  return (
    <div className="relative flex items-center justify-center">
      <div
        className={`relative h-[260px] w-[340px] sm:h-[320px] sm:w-[440px] md:h-[380px] md:w-[520px] rounded-[28px] shadow-2xl transition-all duration-1000 ${
          opening ? "scale-105 rotate-1" : "scale-100"
        }`}
        style={{
          background:
            "linear-gradient(180deg, #d98d65 0%, #c97046 55%, #a65534 100%)",
        }}
      >
        <div className="absolute inset-[10px] rounded-[24px] border border-white/15" />

        <div
          className={`absolute left-0 top-0 h-1/2 w-full origin-top transition-transform duration-[1600ms] ${
            opening ? "-rotate-x-[160deg]" : "rotate-x-0"
          }`}
          style={{
            clipPath: "polygon(0 0, 100% 0, 50% 100%)",
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.18), rgba(0,0,0,0.08))",
            transformStyle: "preserve-3d",
          }}
        />

        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(255,255,255,0.14), transparent 40%, rgba(0,0,0,0.08) 100%)",
          }}
        />

        <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white/80">
          <div className="mb-4 text-[18px] tracking-[0.45em] sm:text-[24px]">
            THE INVITATION
          </div>
          <div className="text-[11px] tracking-[0.35em] sm:text-[13px]">
            TAP TO BREAK SEAL
          </div>
        </div>

        <button
          onClick={handleOpen}
          className={`absolute left-1/2 top-1/2 z-20 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#c96d42] text-4xl text-white shadow-xl transition-all duration-500 sm:h-24 sm:w-24 ${
            opening ? "scale-90 opacity-0" : "scale-100 opacity-100"
          }`}
        >
          ♡
        </button>

        <div className="absolute bottom-[-30px] left-1/2 h-16 w-[70%] -translate-x-1/2 rounded-full bg-black/20 blur-2xl" />
      </div>
    </div>
  );
}