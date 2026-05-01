"use client";

import { useState } from "react";

export default function OpeningPage() {
  const [opened, setOpened] = useState(false);

  return (
    <main className="min-h-screen bg-[#071015] text-[#6f4b25] overflow-hidden">
      <section className="relative min-h-screen flex justify-center px-4 py-6">
        <div className="relative w-full max-w-[760px] overflow-hidden rounded-[18px] border border-white/25 bg-[#efe3cf] shadow-2xl">

          {/* Background */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.9),transparent_35%),linear-gradient(180deg,#f7eddb_0%,#dfc59f_55%,#9b693f_100%)]" />
          <div className="absolute inset-0 opacity-40 bg-[url('/hero-couple.jpg')] bg-cover bg-center blur-[1px]" />

          {/* Glow */}
          <div className="absolute left-1/2 top-0 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-white/60 blur-[80px]" />
          <div className="absolute inset-0 bg-black/10" />

          {/* Flowers */}
          <div className="absolute -left-10 -top-10 text-[120px] opacity-80">🌼</div>
          <div className="absolute -right-8 bottom-[38%] text-[100px] opacity-80">🌼</div>

          <div className="relative z-10 min-h-screen flex flex-col items-center px-5 pt-10 pb-0">
            <div className="text-center">
              <div className="text-[38px] text-[#c28a3a] leading-none">✝</div>

              <p className="mt-4 text-[12px] tracking-[0.18em] uppercase text-[#5c4634]">
                “I have found the one
                <br />
                whom my soul loves.”
              </p>

              <p className="mt-2 text-[9px] tracking-[0.2em] uppercase text-[#8a6b4b]">
                Song of Solomon 3:4
              </p>

              <h1 className="mt-8 font-serif text-[52px] leading-none md:text-[74px] text-[#7b5428]">
                Dilki <span className="text-[#b9853c]">&</span> Nimesh
              </h1>

              <div className="mt-7 flex items-center justify-center gap-5 text-[14px] tracking-[0.35em] uppercase">
                <span className="text-[#b9853c]">❧</span>
                <span>23 May 2026</span>
                <span className="text-[#b9853c]">❧</span>
              </div>

              <p className="mt-6 text-[12px] tracking-[0.18em] uppercase text-[#5b4634]">
                We invite you to celebrate our wedding
              </p>
            </div>

            {/* Envelope */}
            <div className="relative mt-12 w-full max-w-[560px]">
              <div
                className={`relative h-[250px] rounded-[8px] bg-[#f2dec0] shadow-[0_35px_70px_rgba(45,28,12,0.45)] transition-all duration-700 ${
                  opened ? "scale-95 opacity-70" : ""
                }`}
              >
                <div className="absolute inset-0 bg-[linear-gradient(135deg,transparent_49%,rgba(98,62,24,0.18)_50%,transparent_51%)]" />
                <div className="absolute inset-0 bg-[linear-gradient(225deg,transparent_49%,rgba(98,62,24,0.18)_50%,transparent_51%)]" />

                {/* top flap */}
                <div
                  className={`absolute left-0 top-0 h-[135px] w-full origin-top rounded-t-[8px] bg-[#f8e9cf] shadow-[0_10px_25px_rgba(75,42,17,0.25)] transition-transform duration-700 ${
                    opened ? "rotate-x-180" : ""
                  }`}
                  style={{
                    clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                  }}
                />

                {/* seal */}
                <button
                  onClick={() => setOpened(true)}
                  className="absolute left-1/2 top-[108px] z-20 grid h-[92px] w-[92px] -translate-x-1/2 place-items-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#e2a06a,#a84d26_70%)] shadow-[0_15px_35px_rgba(77,35,13,0.55),inset_0_4px_10px_rgba(255,255,255,0.35)] border border-[#d28a55]"
                >
                  <span className="text-[38px] text-[#f8dfba]">✝</span>
                </button>

                {!opened && (
                  <div className="absolute left-[62%] top-[150px] z-30 animate-bounce text-[48px] drop-shadow-[0_0_12px_rgba(255,190,80,0.9)]">
                    👆
                  </div>
                )}

                {/* opened letter preview */}
                {opened && (
                  <div className="absolute left-1/2 bottom-[42px] z-10 h-[250px] w-[72%] -translate-x-1/2 animate-letter rounded-t-[18px] bg-[#fff7e8] border border-[#d7b985] shadow-2xl p-8 text-center">
                    <p className="text-[10px] tracking-[0.25em] uppercase">
                      You are invited to
                    </p>
                    <h2 className="mt-6 font-serif text-[38px]">
                      Dilki & Nimesh
                    </h2>
                    <p className="mt-4 text-[12px] tracking-[0.2em] uppercase">
                      Wedding Celebration
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-8 text-center">
                <p className="text-[12px] tracking-[0.25em] uppercase text-white">
                  {opened ? "Pull the letter to reveal" : "Break the seal"}
                </p>
                <p className="mt-2 text-[12px] tracking-[0.18em] uppercase text-white/80">
                  {opened ? "Your invitation is opening" : "To open our invitation"}
                </p>
              </div>
            </div>

            {/* How to open */}
            <div className="mt-16 w-[calc(100%+40px)] bg-[#f6ead8]/95 px-6 py-14 text-center">
              <h3 className="font-serif text-[22px] tracking-[0.18em] uppercase">
                How To Open
              </h3>

              <div className="mt-10 grid grid-cols-2 gap-8 md:grid-cols-4">
                {[
                  ["1", "✉️", "Press & Hold", "The Seal"],
                  ["2", "🟤", "The Seal", "Will Break"],
                  ["3", "💌", "The Envelope", "Will Open"],
                  ["4", "📜", "Pull The Letter", "To Reveal"],
                ].map((item) => (
                  <div key={item[0]} className="relative">
                    <div className="mx-auto mb-4 grid h-8 w-8 place-items-center rounded-full border border-[#b8894d] text-sm">
                      {item[0]}
                    </div>
                    <div className="text-[42px]">{item[1]}</div>
                    <p className="mt-3 text-[11px] tracking-[0.16em] uppercase">
                      {item[2]}
                      <br />
                      {item[3]}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom church section */}
            <div className="relative w-[calc(100%+40px)] overflow-hidden bg-[#7d562f] px-6 py-20 text-center text-white">
              <div className="absolute inset-0 bg-[url('/church-bg.jpg')] bg-cover bg-center opacity-45" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,237,191,0.7),rgba(40,20,8,0.7))]" />

              <div className="relative z-10">
                <p className="text-[13px] tracking-[0.28em] uppercase">
                  A New Chapter Begins
                </p>
                <h2 className="mt-5 font-serif text-[38px] italic text-[#ffe6b0]">
                  Together in God’s Love
                </h2>
                <div className="mx-auto my-5 h-px w-24 bg-[#d8aa62]" />
                <p className="text-[11px] tracking-[0.22em] uppercase">
                  Thank you for being part
                  <br />
                  of our special day
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        .rotate-x-180 {
          transform: rotateX(180deg);
        }

        @keyframes letter {
          from {
            transform: translate(-50%, 80px);
            opacity: 0;
          }
          to {
            transform: translate(-50%, -130px);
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