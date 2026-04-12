"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { inviteData } from "@/data/invite";

type InvitationCardProps = {
  onFullyOpened: () => void;
};

export default function InvitationCard({
  onFullyOpened,
}: InvitationCardProps) {
  const [opened, setOpened] = useState(false);

  const handleOpen = () => {
    setOpened(true);

    setTimeout(() => {
      onFullyOpened();
    }, 1400);
  };


  return (
    <div className="relative mx-auto w-[360px] md:w-[560px]">
      <div className="relative h-[430px] md:h-[520px]">
        {/* Outer decorative frame */}
        <div className="pointer-events-none absolute inset-[8%] rounded-[34px] border border-[#c79b4f]/18" />
        <div className="pointer-events-none absolute inset-[5%] rounded-[40px] border border-[#c79b4f]/12" />

        {/* Letter behind envelope */}
        <motion.div
          initial={false}
          animate={
            opened
              ? {
                  y: 70,
                  opacity: 1,
                  scale: 1,
                }
              : {
                  y: 165,
                  opacity: 0.96,
                  scale: 0.97,
                }
          }
          transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
          className="absolute left-1/2 top-0 z-10 w-[78%] -translate-x-1/2"
        >
          <div className="rounded-[26px] border border-[#ead8b5]/60 bg-[#f6edde] px-6 pb-10 pt-8 shadow-[0_18px_40px_rgba(0,0,0,0.22)] md:px-8 md:pb-14 md:pt-10">
            <div className="mx-auto mb-4 flex h-10 w-10 items-center justify-center rounded-full border border-[#d8b76e]/50 text-[10px] tracking-[0.22em] text-[#a37a3c]">
              VP
            </div>

            <p className="text-center text-[10px] uppercase tracking-[0.28em] text-[#a37a3c] md:text-xs">
              Together with their families
            </p>

            <p className="mx-auto mt-4 max-w-[320px] text-center text-[11px] leading-6 text-[#8e6d4b] md:text-sm">
              Bride, the loving daughter of
              <br />
              <span className="font-semibold text-[#7b5c42]">
                T. Hanusha Shiranthi
              </span>{" "}
              and{" "}
              <span className="font-semibold text-[#7b5c42]">
                G. Dayawansa
              </span>
            </p>

            <p className="mx-auto mt-4 max-w-[320px] text-center text-[11px] leading-6 text-[#8e6d4b] md:text-sm">
              Groom, the loving son of
              <br />
              <span className="font-semibold text-[#7b5c42]">
                M. Helan Dammika Fernando
              </span>{" "}
              and{" "}
              <span className="font-semibold text-[#7b5c42]">
                W. A Nelson Meril Fernando
              </span>
            </p>

            <div className="my-6 flex items-center justify-center gap-3 text-[#c79b4f]">
              <span className="h-px w-10 bg-[#d8b76e]/60" />
              <span className="text-sm">✦</span>
              <span className="h-px w-10 bg-[#d8b76e]/60" />
            </div>

            <h2 className="text-center text-4xl tracking-[0.14em] text-[#7a1f34] md:text-6xl">
              {inviteData.groom.toUpperCase()}
            </h2>

            <p className="mt-3 text-center text-2xl italic text-[#b07a6c] md:text-3xl">
              &
            </p>

            <h2 className="mt-3 text-center text-4xl tracking-[0.14em] text-[#7a1f34] md:text-6xl">
              {inviteData.bride.toUpperCase()}
            </h2>

            <p className="mt-6 text-center text-xs uppercase tracking-[0.28em] text-[#a37a3c] md:text-sm">
              {inviteData.date} · {inviteData.time}
            </p>
          </div>
        </motion.div>

        {/* Envelope wrapper */}
        <motion.div
          animate={!opened ? { y: [0, -5, 0] } : { y: 0 }}
          transition={{
            duration: 4,
            repeat: !opened ? Infinity : 0,
            ease: "easeInOut",
          }}
          className="absolute bottom-0 left-1/2 z-20 w-[92%] -translate-x-1/2"
        >
          <div className="relative h-[250px] md:h-[300px]">
            {/* Back body */}
            <div className="absolute inset-0 rounded-[30px] bg-[#f4eadc] shadow-[0_18px_55px_rgba(0,0,0,0.28)]" />

            {/* Inner border */}
            <div className="absolute inset-[3.6%] rounded-[24px] border border-[#e7d6b8]/55" />

            {/* Decorative tiny corner squares */}
            <div className="absolute left-5 top-5 h-8 w-8 rounded-xl border border-[#dbc58c]/70 md:h-9 md:w-9" />
            <div className="absolute right-5 top-5 h-8 w-8 rounded-xl border border-[#dbc58c]/70 md:h-9 md:w-9" />
            <div className="absolute bottom-5 left-5 h-8 w-8 rounded-xl border border-[#dbc58c]/70 md:h-9 md:w-9" />
            <div className="absolute bottom-5 right-5 h-8 w-8 rounded-xl border border-[#dbc58c]/70 md:h-9 md:w-9" />

            {/* Top flap */}
            <motion.div
              initial={false}
              animate={
                opened
                  ? {
                      rotateX: 180,
                      y: -2,
                    }
                  : {
                      rotateX: 0,
                      y: 0,
                    }
              }
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              style={{
                transformOrigin: "top center",
                transformStyle: "preserve-3d",
                zIndex: opened ? 5 : 40,
              }}
              className="absolute left-0 top-0 h-[53%] w-full"
            >
              <div
                className="absolute inset-0 rounded-t-[30px]"
                style={{
                  background: "linear-gradient(180deg, #d5ad31 0%, #c99f27 100%)",
                  clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                }}
              />

              {/* flap symbol */}
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-[#efd98e]/35 text-[#f6e7b7]/90">
                  ✧
                </div>
              </div>
            </motion.div>

            {/* front pocket base */}
            <div className="absolute inset-0 z-30 rounded-[30px] bg-transparent">
              {/* left fold */}
              <div
                className="absolute inset-0 bg-[#efe3d4]/95"
                style={{
                  clipPath: "polygon(0 38%, 50% 78%, 0 100%)",
                }}
              />

              {/* right fold */}
              <div
                className="absolute inset-0 bg-[#f8efe4]/92"
                style={{
                  clipPath: "polygon(100% 38%, 50% 78%, 100% 100%)",
                }}
              />

              {/* bottom fold */}
              <div
                className="absolute inset-0 bg-[#f3e8da]/98"
                style={{
                  clipPath: "polygon(0 38%, 50% 78%, 100% 38%, 100% 100%, 0 100%)",
                }}
              />
            </div>

            {/* center top emblem ring */}
            <div className="pointer-events-none absolute left-1/2 top-[28%] z-35 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#efd98e]/25 text-[#f6e7b7]/80">
              ✧
            </div>

            {/* seal */}
            <AnimatePresence>
              {!opened && (
                <motion.button
                  key="seal"
                  initial={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.72, opacity: 0 }}
                  transition={{ duration: 0.32 }}
onClick={handleOpen}                  
className="absolute left-1/2 top-[39%] z-50 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#8c1d2c] text-white shadow-[0_10px_24px_rgba(0,0,0,0.28)]"
                >
                  <motion.span
                    animate={{ scale: [1, 1.08, 1, 1.03, 1] }}
                    transition={{ duration: 1.6, repeat: Infinity }}
                    className="text-lg tracking-[0.2em]"
                  >
                    V ✦ P
                  </motion.span>
                </motion.button>
              )}
            </AnimatePresence>

            {/* closed state front text */}
            <AnimatePresence>
              {!opened && (
                <motion.div
                  key="front-text"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="absolute inset-x-0 bottom-11 z-40 px-6 text-center"
                >
                  <div className="flex items-center justify-center gap-4">
                    <h2 className="text-[30px] tracking-[0.17em] text-[#7a1f34] md:text-[52px]">
                      {inviteData.groom.toUpperCase()}
                    </h2>
                    <span className="text-2xl italic text-[#9d6a61] md:text-4xl">
                      &
                    </span>
                    <h2 className="text-[30px] tracking-[0.17em] text-[#7a1f34] md:text-[52px]">
                      {inviteData.bride.toUpperCase()}
                    </h2>
                  </div>

                  <div className="mt-5 flex items-center justify-center gap-3 text-[#c8a34b]">
                    <span className="h-px w-10 bg-[#d7b56d]/60" />
                    <span className="text-sm">✦</span>
                    <span className="h-px w-10 bg-[#d7b56d]/60" />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Touch text below frame */}
        <AnimatePresence>
          {!opened && (
            <motion.p
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="absolute bottom-[5%] left-1/2 z-40 -translate-x-1/2 text-xs uppercase tracking-[0.38em] text-[#d7c19b]/95 md:text-sm"
            >
              Touch to unveil
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}