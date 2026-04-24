"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { inviteData } from "@/data/invite";

type InvitationCardProps = {
  onFullyOpened: () => void;
};

export default function InvitationCard({
  onFullyOpened,
}: InvitationCardProps) {
const [opened, setOpened] = useState(false);
const [showLetter, setShowLetter] = useState(false);

const handleOpen = () => {
  if (opened) return;

  setOpened(true);

  setTimeout(() => {
    setShowLetter(true);
  }, 180);

  setTimeout(() => {
    onFullyOpened();
  }, 2300);
};

  return (
    <div className="relative mx-auto w-[350px] sm:w-[430px] md:w-[620px]">
      <div className="relative h-[430px] sm:h-[500px] md:h-[620px] [perspective:2200px]">
        {/* outer frame */}
        <div className="pointer-events-none absolute inset-[9%] rounded-[34px] border border-[#c89d53]/18" />
        <div className="pointer-events-none absolute inset-[5.8%] rounded-[42px] border border-[#c89d53]/14" />

        {/* center glow */}
        <div className="pointer-events-none absolute left-1/2 top-[23%] h-[180px] w-[280px] -translate-x-1/2 rounded-full bg-[#efc66b]/12 blur-3xl md:h-[280px] md:w-[440px]" />

{/* letter card */}
<AnimatePresence>
  {showLetter && (
    <motion.div
      initial={{ y: 205, opacity: 0, scale: 0.98 }}
      animate={{ y: 40, opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      transition={{
        duration: 1.35,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="absolute left-1/2 top-[21%] z-10 w-[77%] -translate-x-1/2"
    >
      <div className="overflow-hidden rounded-[30px] border border-[#eadfc8] bg-[#f9f2e7] shadow-[0_24px_60px_rgba(0,0,0,0.22)]">
        <div className="relative px-5 pb-8 pt-8 md:px-8 md:pb-10 md:pt-10">
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.42),rgba(255,255,255,0.05))]" />
          <div className="relative z-10">
            <div className="mx-auto mb-5 flex h-10 w-10 items-center justify-center rounded-full border border-[#d8b76e]/45 text-[10px] tracking-[0.22em] text-[#a37a3c]">
              VP
            </div>

            <p className="text-center text-[9px] uppercase tracking-[0.28em] text-[#b28a4d] md:text-[11px]">
              Together with their families
            </p>

            <div className="my-5 flex items-center justify-center gap-3 text-[#c79b4f]">
              <span className="h-px w-8 bg-[#d8b76e]/60" />
              <span className="text-sm">✦</span>
              <span className="h-px w-8 bg-[#d8b76e]/60" />
            </div>

            <h2 className="text-center text-[34px] tracking-[0.14em] text-[#8a2940] sm:text-[42px] md:text-[60px]">
              {inviteData.groom.toUpperCase()}
            </h2>

            <p className="mt-2 text-center text-xl italic text-[#b07a6c] md:text-3xl">
              &
            </p>

            <h2 className="mt-2 text-center text-[34px] tracking-[0.14em] text-[#8a2940] sm:text-[42px] md:text-[60px]">
              {inviteData.bride.toUpperCase()}
            </h2>

            <p className="mt-5 text-center text-[10px] uppercase tracking-[0.24em] text-[#b28a4d] md:text-xs">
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
          animate={!opened ? { y: [0, -4, 0] } : { y: 0 }}
          transition={{
            duration: 4.5,
            repeat: !opened ? Infinity : 0,
            ease: "easeInOut",
          }}
          className="absolute bottom-[13%] left-1/2 z-20 w-[92%] -translate-x-1/2"
        >
          <div className="relative mx-auto h-[220px] w-full sm:h-[260px] md:h-[340px]">
            <div className="absolute inset-0 overflow-hidden rounded-[30px] border border-[#eadab8]/70 bg-[#fbf4ea] shadow-[0_22px_60px_rgba(0,0,0,0.24)]">
              {/* paper base */}
              <div className="absolute inset-0 bg-[linear-gradient(180deg,#faf4ea_0%,#f4eadc_100%)]" />

              {/* inner border */}
              <div className="absolute inset-[3.2%] rounded-[24px] border border-[#e7d6b8]/55" />

              {/* corners */}
              <div className="absolute left-4 top-4 h-8 w-8 rounded-[12px] border border-[#dbc58c]/60 md:left-5 md:top-5 md:h-10 md:w-10" />
              <div className="absolute right-4 top-4 h-8 w-8 rounded-[12px] border border-[#dbc58c]/60 md:right-5 md:top-5 md:h-10 md:w-10" />
              <div className="absolute bottom-4 left-4 h-8 w-8 rounded-[12px] border border-[#dbc58c]/60 md:bottom-5 md:left-5 md:h-10 md:w-10" />
              <div className="absolute bottom-4 right-4 h-8 w-8 rounded-[12px] border border-[#dbc58c]/60 md:bottom-5 md:right-5 md:h-10 md:w-10" />

              {/* top flap */}
              <motion.div
                initial={false}
                animate={
                  opened
                    ? {
                        rotateX: 178,
                        y: -6,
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
                  transformOrigin: "top center",
                  transformStyle: "preserve-3d",
                  zIndex: opened ? 5 : 40,
                }}
                className="absolute left-0 top-0 h-[50%] w-full"
              >
                <div
                  className="absolute inset-0"
                  style={{
                    clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                    background:
                      "linear-gradient(180deg, #d8b13e 0%, #ca9c25 100%)",
                    backfaceVisibility: "hidden",
                  }}
                />
                <div
                  className="absolute inset-0 opacity-35"
                  style={{
                    clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                    background:
                      "linear-gradient(135deg, rgba(255,255,255,0.26) 0%, rgba(255,255,255,0.02) 42%, rgba(0,0,0,0.04) 100%)",
                  }}
                />
              </motion.div>

              {/* emblem ring */}
              <div className="pointer-events-none absolute left-1/2 top-[28%] z-[35] flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#efd98e]/28 text-[#f6e7b7]/90 md:h-24 md:w-24">
                ✧
              </div>

              {/* left fold */}
              <div
                className="absolute inset-0 z-30"
                style={{
                  clipPath: "polygon(0 34%, 50% 72%, 0 100%)",
                  background:
                    "linear-gradient(135deg, rgba(239,226,210,0.96) 0%, rgba(232,214,193,0.96) 100%)",
                }}
              />

              {/* right fold */}
              <div
                className="absolute inset-0 z-30"
                style={{
                  clipPath: "polygon(100% 34%, 50% 72%, 100% 100%)",
                  background:
                    "linear-gradient(225deg, rgba(247,238,228,0.95) 0%, rgba(235,222,206,0.95) 100%)",
                }}
              />

              {/* bottom fold */}
              <div
                className="absolute inset-0 z-30"
                style={{
                  clipPath:
                    "polygon(0 34%, 50% 72%, 100% 34%, 100% 100%, 0 100%)",
                  background:
                    "linear-gradient(180deg, rgba(244,233,220,0.98) 0%, rgba(239,226,210,0.98) 100%)",
                }}
              />

              {/* sheen */}
              <div
                className="absolute inset-0 z-[31] opacity-40"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(255,255,255,0.20) 0%, rgba(255,255,255,0.05) 28%, rgba(255,255,255,0) 45%)",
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
                    className="absolute inset-x-0 bottom-[22%] z-40 px-4 text-center"
                  >
                    <div className="flex items-center justify-center gap-3 md:gap-5">
                      <h2 className="text-[28px] tracking-[0.14em] text-[#8a2940] sm:text-[38px] md:text-[60px]">
                        {inviteData.groom.toUpperCase()}
                      </h2>
                      <span className="text-xl italic text-[#9d6a61] sm:text-2xl md:text-4xl">
                        &
                      </span>
                      <h2 className="text-[28px] tracking-[0.14em] text-[#8a2940] sm:text-[38px] md:text-[60px]">
                        {inviteData.bride.toUpperCase()}
                      </h2>
                    </div>

                    <div className="mt-4 flex items-center justify-center gap-3 text-[#c8a34b]">
                      <span className="h-px w-8 bg-[#d7b56d]/60 md:w-12" />
                      <span className="text-sm">✦</span>
                      <span className="h-px w-8 bg-[#d7b56d]/60 md:w-12" />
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
                    className="absolute left-1/2 top-[40%] z-50 flex h-[82px] w-[82px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#a01836] text-white shadow-[0_14px_30px_rgba(0,0,0,0.24),inset_0_2px_10px_rgba(255,255,255,0.16)] md:h-[96px] md:w-[96px]"
                  >
                    <motion.span
                      animate={{ scale: [1, 1.05, 1, 1.03, 1] }}
                      transition={{ duration: 1.6, repeat: Infinity }}
                      className="text-[22px] tracking-[0.18em] md:text-[32px]"
                    >
                      V ✦ P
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
              className="absolute bottom-[6.5%] left-1/2 z-40 -translate-x-1/2 text-[11px] uppercase tracking-[0.34em] text-[#d7c19b]/95 sm:text-xs md:text-sm"
            >
              Touch to unveil
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}