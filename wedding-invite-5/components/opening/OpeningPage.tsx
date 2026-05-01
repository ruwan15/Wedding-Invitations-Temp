"use client";

import { useState } from "react";

export default function OpeningPage() {
  const [opened, setOpened] = useState(false);

  return (
    <main className="h-[100dvh] w-full bg-[#071015] text-[#6f4b25] overflow-hidden">
      <section className="relative h-[100dvh] w-full overflow-hidden">
        <div className="relative h-full w-full overflow-hidden bg-[#efe3cf]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.95),transparent_38%),linear-gradient(180deg,#f7eddb_0%,#dfc59f_58%,#9b693f_100%)]" />
          <div className="absolute inset-0 bg-[url('/open-bg-1.jpg')] bg-cover bg-center opacity-65 blur-[0.5px]" />
          <div className="absolute inset-0 bg-black/10" />

          <div className="pointer-events-none absolute inset-0 z-[1] block md:hidden bg-[radial-gradient(circle_at_0%_0%,rgba(255,255,255,0.65),transparent_32%),radial-gradient(circle_at_100%_70%,rgba(180,130,70,0.22),transparent_34%),radial-gradient(circle_at_0%_100%,rgba(210,160,90,0.18),transparent_30%)]" />

          <div className="absolute left-1/2 top-0 h-[45vw] min-h-[260px] w-[45vw] min-w-[260px] -translate-x-1/2 rounded-full bg-white/60 blur-[90px]" />

          <div className="relative z-20 flex h-full w-full flex-col items-center justify-start px-4 sm:px-6 md:px-10 pt-6 md:pt-[1vh] pb-4">
            <div className="w-full max-w-[1200px] text-center">
              <div className="text-[30px] md:text-[34px] text-[#c28a3a] leading-none">✝</div>

              <p className="mt-3 md:mt-2 text-[9px] sm:text-[10px] md:text-[11px] tracking-[0.18em] uppercase text-[#5c4634]">
                “I have found the one
                <br />
                whom my soul loves.”
              </p>

              <p className="mt-2 text-[8px] tracking-[0.2em] uppercase text-[#8a6b4b]">
                Song of Solomon 3:4
              </p>

              <h1 className="mt-6 md:mt-5 font-serif text-[42px] leading-none sm:text-[58px] md:text-[74px] lg:text-[92px] text-[#7b5428]">
                Dilki <span className="text-[#b9853c]">&</span> Nimesh
              </h1>

              <div className="mt-6 md:mt-5 flex items-center justify-center gap-4 sm:gap-5 text-[10px] md:text-[13px] tracking-[0.28em] sm:tracking-[0.35em] uppercase">
                <span className="text-[#b9853c]">❧</span>
                <span>23 May 2026</span>
                <span className="text-[#b9853c]">❧</span>
              </div>

              <p className="mt-5 md:mt-4 text-[9px] md:text-[11px] tracking-[0.18em] uppercase text-[#5b4634]">
                We invite you to celebrate our wedding
              </p>
            </div>

            <div className="relative mt-7 md:mt-8 w-full max-w-[700px] px-2">
              <div className="relative w-full flex justify-center">
                <img
                  src="/envelope.png"
                  alt="Envelope"
                  className={`w-full max-w-[560px] md:max-w-[620px] transition-all duration-700 ${
                    opened ? "scale-95 opacity-80" : ""
                  }`}
                />

                <button
                  onClick={() => setOpened(true)}
                  className="absolute left-1/2 top-[58%] -translate-x-1/2 -translate-y-1/2 h-[76px] w-[76px] md:h-[92px] md:w-[92px] rounded-full"
                />

{!opened && (
  <div className="absolute left-[60%] top-[62%] animate-bounce">
<span
  className="text-[42px] md:text-[52px]"
  style={{
    opacity: 0.9,
    filter: "brightness(1.1)",
    textShadow: `
      0 0 6px rgba(255,200,120,0.6),
      0 0 14px rgba(255,170,80,0.5),
      0 0 24px rgba(255,140,60,0.4)
    `,
  }}
>
  👆
</span>
  </div>
)}

                {opened && (
                  <div className="absolute left-1/2 bottom-[20%] z-10 h-[190px] w-[70%] -translate-x-1/2 animate-letter rounded-t-[18px] bg-[#fff7e8] border border-[#d7b985] shadow-2xl p-6 text-center">
                    <p className="text-[9px] tracking-[0.25em] uppercase">
                      You are invited to
                    </p>
                    <h2 className="mt-4 font-serif text-[28px] md:text-[36px]">
                      Dilki & Nimesh
                    </h2>
                    <p className="mt-3 text-[10px] tracking-[0.2em] uppercase">
                      Wedding Celebration
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-5 md:mt-4 text-center">
                <p className="text-[10px] md:text-[11px] tracking-[0.25em] uppercase text-white">
                  {opened ? "Pull the letter to reveal" : "Break the seal"}
                </p>
                <p className="mt-2 text-[10px] md:text-[11px] tracking-[0.18em] uppercase text-white/80">
                  {opened ? "Your invitation is opening" : "To open our invitation"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        @keyframes letter {
          from {
            transform: translate(-50%, 70px);
            opacity: 0;
          }
          to {
            transform: translate(-50%, -110px);
            opacity: 1;
          }
        }

        .animate-letter {
          animation: letter 1s ease forwards;
        }
      `}</style>
    </main>
  );
}