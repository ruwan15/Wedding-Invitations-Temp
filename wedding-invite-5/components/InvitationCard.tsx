"use client";

import { useState } from "react";

type InvitationCardProps = {
  onOpen?: () => void;
};

export default function InvitationCard({ onOpen }: InvitationCardProps) {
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
    <div className="relative flex items-center justify-center [perspective:1200px]">
      {/* ✅ shadow moved outside (so not clipped) */}
      <div className="absolute bottom-[-36px] left-1/2 h-16 w-[76%] -translate-x-1/2 rounded-full bg-black/25 blur-2xl" />

      <div
        className={`relative h-[260px] w-[340px] overflow-hidden rounded-[28px] transition-all duration-1000 sm:h-[320px] sm:w-[440px] md:h-[380px] md:w-[520px] ${
          opening ? "scale-105 rotate-1" : "scale-100"
        }`}
        style={{
          background:
            "linear-gradient(145deg, #e7a07a 0%, #cf764d 45%, #a94f31 100%)",
          boxShadow:
            "0 35px 70px rgba(73,35,22,.42), inset 0 1px 0 rgba(255,255,255,.35), inset 0 -18px 45px rgba(87,35,20,.28)",
          transformStyle: "preserve-3d",
        }}
      >
        {/* paper grain */}
        <div
          className="absolute inset-0 opacity-[0.18]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,.55) 1px, transparent 1px), radial-gradient(rgba(80,34,18,.18) 1px, transparent 1px)",
            backgroundSize: "18px 18px, 26px 26px",
            backgroundPosition: "0 0, 10px 12px",
          }}
        />

        {/* inner border */}
        <div className="absolute inset-[10px] rounded-[24px] border border-white/20" />

        {/* back pocket */}
        <div
          className="absolute inset-x-[18px] bottom-[18px] top-[68px] rounded-b-[24px]"
          style={{
            background:
              "linear-gradient(180deg, rgba(255,222,192,.25), rgba(126,51,28,.12))",
            boxShadow: "inset 0 18px 30px rgba(255,255,255,.08)",
          }}
        />

        {/* left fold */}
        <div
          className="absolute left-0 top-0 h-full w-[52%]"
          style={{
            clipPath: "polygon(0 0, 100% 50%, 0 100%)",
            background:
              "linear-gradient(110deg, rgba(255,217,190,.28), rgba(175,78,45,.1) 60%, rgba(85,31,18,.22))",
          }}
        />

        {/* right fold */}
        <div
          className="absolute right-0 top-0 h-full w-[52%]"
          style={{
            clipPath: "polygon(100% 0, 0 50%, 100% 100%)",
            background:
              "linear-gradient(250deg, rgba(255,217,190,.25), rgba(175,78,45,.1) 60%, rgba(85,31,18,.2))",
          }}
        />

        {/* bottom flap */}
        <div
          className="absolute bottom-0 left-0 h-[58%] w-full"
          style={{
            clipPath: "polygon(0 100%, 50% 0, 100% 100%)",
            background:
              "linear-gradient(0deg, #b95b39 0%, #d9855d 70%, #efb08a 100%)",
            boxShadow:
              "inset 0 -18px 35px rgba(71,27,16,.25), inset 0 1px 0 rgba(255,255,255,.25)",
          }}
        />

        {/* ✅ FIXED top flap (no weird shape now) */}
        <div
          className={`absolute left-0 top-0 z-10 h-[56%] w-full origin-top transition-transform duration-[1600ms] ${
            opening
              ? "[-webkit-transform:rotateX(-165deg)] [transform:rotateX(-165deg)]"
              : ""
          }`}
          style={{
            clipPath: "polygon(0 0, 100% 0, 50% 100%)",
            background:
              "linear-gradient(180deg, #f0ad86 0%, #d37a51 62%, #9c472c 100%)",
            boxShadow:
              "0 18px 30px rgba(64,25,14,.25), inset 0 2px 0 rgba(255,255,255,.35), inset 0 -16px 28px rgba(70,26,15,.22)",
            transformStyle: "preserve-3d",
          }}
        />

        {/* glossy light */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(125deg, rgba(255,255,255,.28) 0%, transparent 28%, transparent 65%, rgba(70,22,12,.16) 100%)",
          }}
        />

        {/* text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white/85"></div>

        {/* wax seal */}
        <button
          onClick={handleOpen}
          className={`absolute left-1/2 top-1/2 z-30 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full transition-all duration-500 sm:h-24 sm:w-24 ${
            opening ? "scale-75 opacity-0" : "scale-100 opacity-100"
          }`}
        >
          <span
            className="animate-seal-heartbeat flex h-full w-full items-center justify-center rounded-full border border-white/20 text-4xl text-white"
            style={{
              background:
                "radial-gradient(circle at 35% 28%, #f09b70 0%, #c7663c 42%, #8f3823 100%)",
              boxShadow:
                "0 14px 26px rgba(74,25,14,.45), inset 0 4px 8px rgba(255,255,255,.25), inset 0 -8px 18px rgba(68,20,12,.35)",
            }}
          >
            <span className="drop-shadow-md">♡</span>
          </span>
          <span className="absolute inset-0 rounded-full border border-white/30 animate-ping" />
        </button>

        {/* 👆 finger pointer */}
        <div
          className={`pointer-events-none absolute left-[58%] top-[58%] z-40 ${
            opening ? "opacity-0" : "opacity-100"
          } animate-pointer`}
        >
          {" "}
          <span className="text-white text-2xl drop-shadow-lg">👆</span>
        </div>
      </div>
    </div>
  );
}
