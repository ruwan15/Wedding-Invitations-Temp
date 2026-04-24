"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { inviteData } from "@/data/invite";

type InvitationCardProps = {
  onFullyOpened: () => void;
};

const heartColors = ["#ffb3c1", "#ffd1dc", "#ff6b8a", "#f7c6d0"];

const fallingHearts = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  left: `${Math.random() * 100}%`,
  delay: Math.random() * 5,
  duration: 6 + Math.random() * 5,
  size: 10 + Math.random() * 12,
  opacity: 0.25 + Math.random() * 0.35,
  color: heartColors[i % heartColors.length],
}));

export default function InvitationCard({ onFullyOpened }: InvitationCardProps) {
  const [opened, setOpened] = useState(false);
  const [showLetter, setShowLetter] = useState(false);

  const handleOpen = () => {
    if (opened) return;

    setOpened(true);

    setTimeout(() => {
      setShowLetter(true);
    }, 250);

    setTimeout(() => {
      onFullyOpened();
    }, 2000);
  };

  return (
    <div className="relative mx-auto w-[350px] sm:w-[460px] md:w-[640px]">
      <div className="relative h-[430px] sm:h-[500px] md:h-[620px] [perspective:2200px]">
        {/* falling hearts */}
        <div className="pointer-events-none absolute inset-0 z-[1] overflow-hidden">
          {fallingHearts.map((heart) => (
            <motion.span
              key={heart.id}
              initial={{ y: -80, opacity: 0, scale: 0.8 }}
              animate={{
                y: ["0vh", "110vh"],
                x: [0, 10, -10, 6, 0],
                opacity: [0, heart.opacity, heart.opacity, 0],
                rotate: [0, 18, -18, 8, 0],
                scale: [0.8, 1.1, 0.9, 1.05, 1],
              }}
              transition={{
                duration: heart.duration,
                delay: heart.delay,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute"
              style={{
                left: heart.left,
                fontSize: `${heart.size}px`,
                color: heart.color,
                textShadow: "0 0 10px rgba(255, 170, 190, 0.6)",
                filter: "drop-shadow(0 0 6px rgba(255, 170, 190, 0.45))",
              }}
            >
              ♥
            </motion.span>
          ))}
        </div>
        {/* top heading */}
        <AnimatePresence>
          {!opened && (
            <motion.div
              initial={{ opacity: 1 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="absolute left-1/2 top-[5%] z-40 w-full -translate-x-1/2 text-center md:top-[6%]"
            >
              <div className="flex items-center justify-center gap-4">
                <span className="h-px w-11 bg-[#b58a39]/70" />
                <p className="text-[10px] font-semibold uppercase tracking-[0.48em] text-[#e4d3bd]/85 md:text-xs">
                  A Wedding Invitation
                </p>
                <span className="h-px w-11 bg-[#b58a39]/70" />
              </div>

              <p className="mt-5 text-[11px] font-semibold tracking-[0.34em] text-[#dfc9b7]/75 md:text-sm">
                Unveil the moment
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* outer frame */}
        <div className="pointer-events-none absolute inset-x-[7%] bottom-[8%] top-[18%] rounded-[38px] border border-[#c89d53]/14" />
        <div className="pointer-events-none absolute inset-x-[4.5%] bottom-[5%] top-[15%] rounded-[46px] border border-[#c89d53]/12" />
        <div className="pointer-events-none absolute inset-x-[2%] bottom-[2.5%] top-[12.5%] rounded-[52px] border border-[#c89d53]/8" />

        {/* center glow */}
        <div className="pointer-events-none absolute left-1/2 top-[31%] h-[230px] w-[370px] -translate-x-1/2 rounded-full bg-[#efc66b]/14 blur-3xl md:h-[310px] md:w-[520px]" />

        {/* letter card */}
        <AnimatePresence>
          {showLetter && (
            <motion.div
initial={{ y: 260, opacity: 0, scale: 0.96 }}
animate={{ y: -120, opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{
                duration: 1.35,
                ease: [0.22, 1, 0.36, 1],
              }}
className="absolute left-1/2 top-[21%] z-30 w-[77%] -translate-x-1/2"
            >
              <div className="overflow-hidden rounded-[30px] border border-[#eadfc8] bg-[#f9f2e7] shadow-[0_24px_70px_rgba(0,0,0,0.28)]">
                <div className="relative px-5 pb-8 pt-8 md:px-8 md:pb-10 md:pt-10">
                  <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.42),rgba(255,255,255,0.05))]" />

                  <div className="relative z-10">
                    <p className="text-center text-[10px] uppercase tracking-[0.32em] text-[#b28a4d] md:text-[12px]">
  Together with their families
</p>

<p className="mt-4 text-center text-[11px] text-[#8a6a4a] md:text-[13px]">
  Bride, the loving daughter of
</p>

<p className="text-center text-[11px] font-semibold text-[#7a2a3a] md:text-[13px]">
  T H ANUSHA SHIRANTHI (Mother) and G DAYAWANSA (Father)
</p>

<p className="mt-4 text-center text-[11px] text-[#8a6a4a] md:text-[13px]">
  Groom, the loving son of
</p>

<p className="text-center text-[11px] font-semibold text-[#7a2a3a] md:text-[13px]">
  M HELAN DAMMIKA FERNANDO (Mother) and W A NELSON MERIL FERNANDO (Father)
</p>

<div className="my-5 flex items-center justify-center gap-3 text-[#c79b4f]">
  <span className="h-px w-10 bg-[#d8b76e]/60" />
  <span className="text-sm">✦</span>
  <span className="h-px w-10 bg-[#d8b76e]/60" />
</div>

<h2 className="text-center text-[32px] tracking-[0.14em] text-[#8a2940] sm:text-[42px] md:text-[60px]">
  {inviteData.groom.toUpperCase()}
</h2>

<p className="mt-2 text-center text-lg italic text-[#b07a6c] md:text-2xl">
  &
</p>

<h2 className="mt-2 text-center text-[32px] tracking-[0.14em] text-[#8a2940] sm:text-[42px] md:text-[60px]">
  {inviteData.bride.toUpperCase()}
</h2>

<p className="mt-5 text-center text-[11px] uppercase tracking-[0.26em] text-[#b28a4d] md:text-xs">
  Invite you to witness a blessed
</p>

<p className="text-center text-[11px] text-[#8a6a4a] md:text-[13px]">
  Christian marriage ceremony filled
</p>

<p className="mt-3 text-center text-[11px] uppercase tracking-[0.26em] text-[#b28a4d] md:text-xs">
  {inviteData.date} · {inviteData.time}
</p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* envelope */}
        <motion.div
          animate={
            !opened ? { y: [0, -4, 0], opacity: 1 } : { y: 20, opacity: 0 }
          }
          transition={{
            duration: opened ? 0.8 : 4.5,
            delay: opened ? 0.25 : 0,
            repeat: !opened ? Infinity : 0,
            ease: "easeInOut",
          }}
          className="absolute bottom-[14%] left-1/2 z-20 w-[92%] -translate-x-1/2"
        >
          <div className="relative mx-auto h-[205px] w-full sm:h-[250px] md:h-[330px]">
            {/* glow shadow behind envelope */}
            <div className="absolute inset-x-[5%] bottom-[-20px] h-20 rounded-full bg-black/30 blur-2xl" />

            <div className="absolute inset-0 overflow-hidden rounded-[25px] border border-[#f4ddad]/85 bg-[#fff3de] shadow-[0_30px_80px_rgba(0,0,0,0.38),0_0_0_14px_rgba(95,40,31,0.18),0_0_0_28px_rgba(95,40,31,0.10)] md:rounded-[34px]">
              {/* paper base */}
              <div className="absolute inset-0 bg-[linear-gradient(180deg,#fff7e8_0%,#f7ead5_50%,#f3dfbd_100%)]" />

              {/* soft inner shade */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,rgba(255,255,255,0.75),transparent_36%),linear-gradient(90deg,rgba(115,47,35,0.06),transparent_24%,transparent_76%,rgba(115,47,35,0.06))]" />

              {/* inner border */}
              <div className="absolute inset-[4.5%] rounded-[17px] border border-[#e3c77e]/55 md:rounded-[24px]" />

              {/* corners */}
              {[
                "left-4 top-4",
                "right-4 top-4",
                "bottom-4 left-4",
                "bottom-4 right-4",
              ].map((pos) => (
                <div
                  key={pos}
                  className={`absolute ${pos} h-8 w-8 rounded-[10px] border border-[#d9bd71]/55 md:h-10 md:w-10 md:rounded-[12px]`}
                />
              ))}

              {/* top gold flap */}
              <motion.div
                initial={false}
                animate={
                  opened
                    ? {
                        rotateX: 180,
                        y: -105,
                        scaleY: 1.05,
                      }
                    : {
                        rotateX: 0,
                        y: 0,
                      }
                }
                transition={{
                  duration: 0.92,
                  delay: 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{
                  transformOrigin: "bottom center",
                  transformStyle: "preserve-3d",
                  zIndex: opened ? 60 : 42,
                }}
                className="absolute left-0 top-0 z-[70] h-[50%] w-full overflow-visible"
              >
                <div
                  className="absolute inset-0"
                  style={{
                    clipPath: "polygon(0 0, 100% 0, 47% 100%)",
                    background:
                      "linear-gradient(180deg,#d9b42e 0%,#c99918 72%,#b8860f 100%)",
                    backfaceVisibility: "hidden",
                  }}
                />

                <div
                  className="absolute inset-0 opacity-55"
                  style={{
                    clipPath: "polygon(0 0, 100% 0, 47% 100%)",
                    background:
                      "linear-gradient(135deg,rgba(255,255,255,0.32),rgba(255,255,255,0.04) 46%,rgba(90,48,0,0.14))",
                  }}
                />
              </motion.div>

              {/* emblem ring */}
              <div className="pointer-events-none absolute left-1/2 top-[26%] z-[45] flex h-[74px] w-[74px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#fff2bd]/32 text-[#fff1c2]/95 shadow-[inset_0_0_18px_rgba(255,255,255,0.12)] md:h-[98px] md:w-[98px]">
                <span className="text-3xl md:text-4xl">⌘</span>
              </div>

              {/* left fold */}
              <div
                className="absolute inset-0 z-30"
                style={{
                  clipPath:
                    "polygon(0 30%, 45% 55%, 100% 1%, 100% 95%, 0 100%)",
                  background:
                    "linear-gradient(135deg,rgba(255, 164, 6, 0.7) 0%,rgba(239,219,188,0.98) 100%)",
                }}
              />

              {/* right fold */}
              <div
                className="absolute inset-0 z-30"
                style={{
                  clipPath: "polygon(100% 36%, 50% 74%, 100% 100%)",
                  background:
                    "linear-gradient(135deg,rgba(255, 164, 6, 0.7), rgba(239,219,188,0.98) 0%, 100%)",
                }}
              />

              {/* bottom fold */}
              <div
                className="absolute inset-0 z-31"
                style={{
                  clipPath:
                    "polygon(0 1%, 50% 55%, 100% 100%, 100% 100%, 0 100%)",
                  background:
                    "linear-gradient(180deg,rgba(255, 164, 6, 0.7) 0%,rgba(253, 209, 126, 0.98) 54%,rgba(239,215,177,0.98) 100%)",
                }}
              />

              {/* diagonal sheen */}
              <div
                className="absolute inset-0 z-[32] opacity-45"
                style={{
                  background:
                    "linear-gradient(135deg,rgba(255,255,255,0.34) 0%,rgba(255,255,255,0.08) 28%,rgba(255,255,255,0) 55%)",
                }}
              />

              <motion.div
                className="pointer-events-none absolute inset-0 z-[44] overflow-hidden rounded-[25px] opacity-70 md:rounded-[34px]"
                animate={{ x: ["-120%", "120%"] }}
                transition={{
                  duration: 2.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                  repeatDelay: 1.2,
                }}
                style={{
                  background:
                    "linear-gradient(115deg, transparent 0%, transparent 42%, rgba(255,255,255,0.42) 50%, transparent 58%, transparent 100%)",
                }}
              />

              {/* front names */}
              <AnimatePresence>
                {!opened && (
                  <motion.div
                    key="front-text"
                    initial={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.22 }}
                    className="absolute inset-x-0 bottom-[9%] z-40 px-8 text-center sm:bottom-[8%] md:bottom-[3%]"
                  >
                    <div className="mx-auto flex flex-wrap items-center justify-center gap-3 md:gap-6">
                      <h2 className="min-w-0 font-serif uppercase tracking-[0.12em] text-[#8d2438] text-[clamp(18px,4vw,43px)] text-center">
                        {inviteData.groom.toUpperCase()}
                      </h2>

                      <span className="shrink-0 font-serif italic text-[#8d2438] text-[clamp(18px,3vw,36px)]">
                        &
                      </span>

                      <h2 className="min-w-0 font-serif uppercase tracking-[0.12em] text-[#8d2438] text-[clamp(18px,4vw,43px)] text-center">
                        {inviteData.bride.toUpperCase()}
                      </h2>
                    </div>

                    <div className="mt-4 flex items-center justify-center gap-4 text-[#c99e2b] md:mt-6">
                      <span className="h-px w-9 bg-[#d7b56d]/70 md:w-14" />
                      <span className="text-base">✦</span>
                      <span className="h-px w-9 bg-[#d7b56d]/70 md:w-14" />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* seal */}
              <AnimatePresence>
                {!opened && (
                  <motion.button
                    key="seal"
                    initial={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.62, opacity: 0 }}
                    transition={{ duration: 0.26, ease: "easeOut" }}
                    onClick={handleOpen}
                    className="absolute left-1/2 top-[48%] z-50 flex h-[68px] w-[68px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#b94252]/40 bg-[#94172f] text-white shadow-[0_16px_30px_rgba(0,0,0,0.34),inset_0_3px_12px_rgba(255,255,255,0.18)] md:h-[86px] md:w-[86px]"
                  >
                    <motion.span
                      animate={{ scale: [1, 1.05, 1, 1.03, 1] }}
                      transition={{ duration: 1.6, repeat: Infinity }}
                      className="whitespace-nowrap font-serif text-[14px] font-semibold tracking-[0.05em] md:text-[20px]"
                    >
                      V ✦ P
                    </motion.span>
                    <motion.span
                      animate={{ y: [0, -10, 0], opacity: [0.6, 1, 0.6] }}
                      transition={{
                        duration: 1.2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="pointer-events-none absolute left-[78%] top-[58%] text-3xl drop-shadow-[0_0_10px_rgba(255,215,120,0.9)] md:left-[82%] md:top-[55%] md:text-4xl"
                    >
                      👆
                    </motion.span>
                  </motion.button>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>

        {/* bottom touch text */}
        <AnimatePresence>
          {!opened && (
            <motion.p
              initial={{ opacity: 1 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.22 }}
              className="absolute bottom-[6%] left-1/2 z-40 w-full -translate-x-1/2 text-center text-[11px] font-semibold uppercase tracking-[0.55em] text-[#d7c19b]/90 sm:text-xs md:text-sm"
            >
              Touch to unveil
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
