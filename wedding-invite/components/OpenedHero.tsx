"use client";

import { motion } from "motion/react";
import { inviteData } from "@/data/invite";

const heartbeatTransition = {
  duration: 1.8,
  repeat: Infinity,
  ease: "easeInOut" as const,
};

export default function OpenedHero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#120c10]">
      {/* Background image */}
      <motion.div
        initial={{ scale: 1.12 }}
        animate={{
          scale: [1.12, 1.04, 1.08],
          x: [0, -8, 6, 0],
          y: [0, -6, 4, 0],
        }}
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute inset-0"
      >
        <img
          src="/hero-couple.jpg"
          alt="Wedding background"
          className="h-full w-full object-cover contrast-[1.15] saturate-[1.08] brightness-[0.88]"
        />
        <div className="absolute inset-0 bg-black/42" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(18,0,4,0.18),rgba(10,10,10,0.6))]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_25%,rgba(65,0,10,0.22)_60%,rgba(0,0,0,0.42)_100%)]" />
      </motion.div>

      {/* Ambient red/gold lights */}
      <motion.div
        animate={{ y: [0, -18, 0], x: [0, 10, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-[8%] top-[16%] h-40 w-40 rounded-full bg-[#ff4d6d]/10 blur-3xl"
      />
      <motion.div
        animate={{ y: [0, 22, 0], x: [0, -12, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-[10%] top-[22%] h-52 w-52 rounded-full bg-[#c1121f]/12 blur-3xl"
      />
      <motion.div
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[14%] left-[18%] h-32 w-32 rounded-full bg-[#ead39c]/8 blur-3xl"
      />

      {/* Grid overlay */}
      <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(to_right,rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:48px_48px]" />

      {/* Soft vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_35%,rgba(0,0,0,0.32)_100%)]" />

      {/* Content */}
      <div className="relative z-10 flex min-h-screen items-center justify-center px-5 py-16 text-center sm:px-6">
        <div className="mx-auto max-w-6xl">
          {/* Holy Matrimony card with heartbeat */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{
              opacity: 1,
              y: 0,
              scale: [1, 1.035, 1, 1.02, 1],
              boxShadow: [
                "0 0 0 rgba(255,90,110,0.00)",
                "0 0 26px rgba(255,90,110,0.18)",
                "0 0 0 rgba(255,90,110,0.00)",
                "0 0 18px rgba(255,90,110,0.12)",
                "0 0 0 rgba(255,90,110,0.00)",
              ],
            }}
            transition={{
              opacity: { delay: 0.15, duration: 0.8 },
              y: { delay: 0.15, duration: 0.8 },
              scale: heartbeatTransition,
              boxShadow: heartbeatTransition,
            }}
            className="mx-auto mb-6 inline-flex items-center rounded-full border border-[#ff7a8d]/35 bg-[linear-gradient(135deg,rgba(60,8,18,0.72),rgba(25,8,12,0.6))] px-5 py-2 text-[10px] uppercase tracking-[0.28em] text-[#ffd6dc] backdrop-blur-sm sm:text-xs"
          >
            ✚ Holy Matrimony ✚
          </motion.div>

          {/* Main heading */}
          <motion.h1
            initial={{ opacity: 0, y: 34 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.95 }}
            className="relative text-[42px] leading-[0.95] sm:text-[58px] md:text-[92px] lg:text-[120px]"
            style={{ fontFamily: "Georgia, serif" }}
          >
            <span className="relative inline-block">
              <span className="bg-gradient-to-b from-[#fff6f4] via-[#ffe1e1] to-[#f3e7df] bg-clip-text text-transparent">
                {inviteData.groom.toUpperCase()}
              </span>
              <span className="pointer-events-none absolute inset-0 blur-[10px] opacity-30 bg-gradient-to-r from-[#ff5a6e] via-[#ff8d6b] to-[#b31217] bg-clip-text text-transparent">
                {inviteData.groom.toUpperCase()}
              </span>
            </span>{" "}
            <span className="relative inline-block text-[#d9bf7a]">
              <motion.span
                animate={{
                  scale: [1, 1.18, 1],
                  opacity: [0.18, 0.05, 0.18],
                }}
                transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0 rounded-full blur-xl bg-[radial-gradient(circle,#ff5a6e_0%,transparent_70%)]"
              />
              &amp;
            </span>{" "}
            <span className="relative inline-block">
              <span className="bg-gradient-to-b from-[#fff6f4] via-[#ffe1e1] to-[#f3e7df] bg-clip-text text-transparent">
                {inviteData.bride.toUpperCase()}
              </span>
              <span className="pointer-events-none absolute inset-0 blur-[10px] opacity-30 bg-gradient-to-r from-[#ff5a6e] via-[#ff8d6b] to-[#b31217] bg-clip-text text-transparent">
                {inviteData.bride.toUpperCase()}
              </span>
            </span>

            {/* shimmer */}
            <motion.span
              animate={{ x: ["-120%", "120%"] }}
              transition={{
                duration: 3.2,
                repeat: Infinity,
                repeatDelay: 2,
                ease: "easeInOut",
              }}
              className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-transparent via-white/20 to-transparent md:block"
              style={{
                mixBlendMode: "screen",
                transform: "skewX(-18deg)",
              }}
            />
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.85 }}
            className="mx-auto mt-6 max-w-4xl text-base leading-8 text-[#f4e8dc] sm:text-lg sm:leading-9 md:text-[20px]"
          >
            With grateful hearts before God, we invite you to witness our blessed
            Christian marriage ceremony and celebrate this joyful beginning with
            our families.
          </motion.p>

          {/* Wedding Date card with heartbeat */}
          <motion.div
            initial={{ opacity: 0, y: 26, scale: 0.96 }}
            animate={{
              opacity: 1,
              y: 0,
              scale: [1, 1.04, 1, 1.02, 1],
              boxShadow: [
                "0 16px 40px rgba(0,0,0,0.30)",
                "0 18px 52px rgba(177,18,23,0.20)",
                "0 16px 40px rgba(0,0,0,0.30)",
                "0 18px 46px rgba(255,90,110,0.16)",
                "0 16px 40px rgba(0,0,0,0.30)",
              ],
            }}
            transition={{
              opacity: { delay: 0.72, duration: 0.85 },
              y: { delay: 0.72, duration: 0.85 },
              scale: heartbeatTransition,
              boxShadow: heartbeatTransition,
            }}
            className="mx-auto mt-10 w-fit rounded-[28px] border border-[#ff8a7a]/30 bg-[linear-gradient(135deg,rgba(42,10,16,0.84),rgba(22,8,12,0.74))] px-7 py-5 backdrop-blur-sm sm:px-10 sm:py-6"
          >
            <motion.div
              animate={{ y: [0, -3, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <p className="text-[10px] uppercase tracking-[0.32em] text-[#ffb8a6] sm:text-xs">
                Wedding Date
              </p>
              <p
                className="mt-3 bg-gradient-to-b from-[#fff4ee] via-[#ffe2dc] to-[#f3eadf] bg-clip-text text-[28px] text-transparent sm:text-4xl md:text-5xl"
                style={{ fontFamily: "Georgia, serif" }}
              >
                May 30, 2026
              </p>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="mt-10 text-[#e6cd8a]"
          >
            ✧ ♥ ✧
          </motion.div>

          {/* Scroll hint */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="mt-10 flex flex-col items-center justify-center"
          >
            <span className="mb-3 text-[10px] uppercase tracking-[0.3em] text-[#ead39c]/80">
              Scroll
            </span>
            <div className="flex h-14 w-8 justify-center rounded-full border border-[#d6b36a]/40 bg-black/20 pt-2 backdrop-blur-sm">
              <motion.span
                animate={{ y: [0, 16, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                className="h-2.5 w-2.5 rounded-full bg-[#e6cd8a]"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}