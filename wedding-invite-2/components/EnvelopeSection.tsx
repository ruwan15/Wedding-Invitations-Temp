"use client";

import InvitationLetter from "./InvitationLetter";

export default function EnvelopeSection() {
  return (
    <div className="relative mt-4 w-full max-w-[360px] sm:mt-5 sm:max-w-[470px] md:mt-6 md:max-w-[860px] lg:max-w-[1040px]">
      <InvitationLetter />

      <div className="absolute bottom-0 left-1/2 z-20 h-[180px] w-full -translate-x-1/2 sm:h-[240px] md:h-[300px] lg:h-[340px]">
        <div className="absolute -bottom-7 left-1/2 h-10 w-[74%] -translate-x-1/2 rounded-full bg-[rgba(84,54,39,0.32)] blur-[22px] md:h-12 md:w-[60%]" />

        <div className="absolute inset-x-[6%] bottom-0 h-[72%] rounded-[24px] bg-[linear-gradient(180deg,#c57a57_0%,#bf714d_100%)] shadow-[0_14px_28px_rgba(128,84,60,0.14)] md:inset-x-[7%] md:h-[68%] md:rounded-[28px]" />

        <div className="absolute inset-x-[6%] bottom-0 h-[72%] rounded-[24px] bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.02))] md:inset-x-[7%] md:h-[68%] md:rounded-[28px]" />

        <div
          className="absolute left-[6%] top-[8%] h-[48%] w-[50%] md:left-[7%] md:h-[50%] md:w-[47%]"
          style={{
            background:
              "linear-gradient(140deg, rgba(108,64,46,0.94) 0%, rgba(138,82,58,0.90) 30%, rgba(176,106,75,0.84) 68%, rgba(206,129,92,0.78) 100%)",
            clipPath: "polygon(0 0, 100% 58%, 0 100%)",
          }}
        />

        <div
          className="absolute right-[6%] top-[8%] h-[48%] w-[50%] md:right-[7%] md:h-[50%] md:w-[47%]"
          style={{
            background:
              "linear-gradient(220deg, rgba(108,64,46,0.94) 0%, rgba(138,82,58,0.90) 30%, rgba(176,106,75,0.84) 68%, rgba(206,129,92,0.78) 100%)",
            clipPath: "polygon(100% 0, 0 58%, 100% 100%)",
          }}
        />

        <div
          className="absolute left-[6%] top-[8%] h-[64%] w-[50%] md:left-[7%] md:h-[62%] md:w-[47%]"
          style={{
            background:
              "linear-gradient(180deg, rgba(83,49,35,0.18) 0%, rgba(120,72,52,0.12) 28%, rgba(181,111,79,0.08) 55%, rgba(205,126,89,0.00) 100%)",
            clipPath: "polygon(0 0, 100% 58%, 42% 100%, 0 100%)",
          }}
        />

        <div
          className="absolute right-[6%] top-[8%] h-[64%] w-[50%] md:right-[7%] md:h-[62%] md:w-[47%]"
          style={{
            background:
              "linear-gradient(180deg, rgba(83,49,35,0.18) 0%, rgba(120,72,52,0.12) 28%, rgba(181,111,79,0.08) 55%, rgba(205,126,89,0.00) 100%)",
            clipPath: "polygon(0 58%, 100% 0, 100% 100%, 58% 100%)",
          }}
        />

        <div className="absolute left-1/2 top-[28%] h-[2px] w-[46%] -translate-x-1/2 bg-[rgba(92,60,43,0.16)] blur-sm" />

        <div
          className="absolute bottom-0 left-1/2 h-[58%] w-[72%] -translate-x-1/2"
          style={{
            background:
              "linear-gradient(180deg, rgba(236,205,184,0.76), rgba(223,186,161,0.84))",
            clipPath: "polygon(50% 0, 100% 100%, 0 100%)",
          }}
        />

        <div
          className="absolute bottom-[34%] left-1/2 h-[10%] w-[10%] -translate-x-1/2"
          style={{
            background:
              "linear-gradient(180deg, rgba(150,103,79,0.18), transparent)",
            clipPath: "polygon(50% 0, 100% 100%, 0 100%)",
          }}
        />
      </div>
    </div>
  );
}