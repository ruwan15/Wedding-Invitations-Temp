"use client";

import { motion } from "motion/react";

export default function WeddingCeremonySection() {
  return (
    <section className="relative overflow-hidden bg-[#4b0017] px-4 py-14 text-[#f3e7d8] sm:px-6 sm:py-16 md:px-10 lg:px-16 lg:py-20">
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0">
        <motion.div
          animate={{ x: [0, 20, 0], y: [0, -18, 0], scale: [1, 1.06, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-[-10%] top-[10%] h-[220px] w-[220px] rounded-full bg-[#ff9a3d]/10 blur-3xl sm:h-[320px] sm:w-[320px]"
        />
        <motion.div
          animate={{ x: [0, -16, 0], y: [0, 16, 0], rotate: [0, 6, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute right-[-5%] top-[5%] h-[160px] w-[160px] rounded-full border border-[#b8842d]/20 bg-[#d7a547]/10 blur-[2px] sm:h-[220px] sm:w-[220px]"
        />
      </div>

      {/* Dot grid */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.12] [background-image:radial-gradient(#d4a74b_1px,transparent_1px)] [background-size:22px_22px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Top badge */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mb-8 flex justify-center lg:mb-10 lg:justify-end"
        >
          <motion.div
            animate={{
              y: [0, -4, 0],
              boxShadow: [
                "0 10px 24px rgba(0,0,0,0.18)",
                "0 14px 34px rgba(212,167,75,0.18)",
                "0 10px 24px rgba(0,0,0,0.18)",
              ],
            }}
            transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
            className="rounded-full border border-[#b8842d]/50 bg-[#3b0012]/70 px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#d6a52e] sm:px-6 sm:py-3 sm:text-xs sm:tracking-[0.28em]"
          >
            ✧ The Sacred Celebration
          </motion.div>
        </motion.div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          {/* Left image card */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
              className="relative mx-auto max-w-[520px] overflow-hidden rounded-t-[120px] rounded-b-[26px] border border-[#b8842d]/60 bg-[#2d0010] shadow-[0_18px_50px_rgba(0,0,0,0.28)] sm:rounded-t-[180px] sm:rounded-b-[34px]"
            >
              <motion.img
                src="/ceremony-couple.jpg"
                alt="Wedding couple portrait"
                className="h-[420px] w-full object-cover sm:h-[520px] md:h-[620px]"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
              />
              <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(15,6,10,0.15),rgba(15,6,10,0.55))]" />
              <div className="absolute inset-0 opacity-[0.16] [background-image:linear-gradient(to_right,rgba(255,255,255,0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:44px_44px]" />

              {/* badge */}
              <motion.div
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
                className="absolute left-1/2 top-6 -translate-x-1/2 sm:top-10"
              >
                <div className="rounded-full border border-[#c6a35c]/55 bg-[#645648]/70 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#f0d79b] backdrop-blur sm:px-5 sm:py-3 sm:text-xs sm:tracking-[0.28em]">
                  ✧ Blessed Union
                </div>
              </motion.div>

              {/* circle label */}
              <motion.div
                animate={{
                  y: [0, -6, 0],
                  scale: [1, 1.04, 1],
                }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute right-[-12px] top-[90px] flex h-20 w-20 items-center justify-center rounded-full border border-[#b8842d]/50 bg-[#5a0b20]/90 text-center shadow-[0_12px_24px_rgba(0,0,0,0.25)] sm:right-[-18px] sm:top-[110px] sm:h-28 sm:w-28"
              >
                <div>
                  <div className="text-2xl text-[#dcb142] sm:text-3xl">♡</div>
                  <div className="mt-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#f0d79b] sm:text-sm sm:tracking-[0.14em]">
                    Forever
                  </div>
                </div>
              </motion.div>

              {/* content */}
              <div className="absolute inset-x-0 bottom-8 px-5 text-center sm:bottom-12 sm:px-6 md:px-10">
                <motion.h3
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7 }}
                  className="text-[28px] leading-tight text-[#f7ecd9] sm:text-[34px] md:text-[58px]"
                  style={{ fontFamily: "Georgia, serif" }}
                >
                  VIMUKTHI <span className="text-[#d7b25d]">&amp;</span> PIUMI
                </motion.h3>

                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.1 }}
                  className="mx-auto mt-4 max-w-[420px] text-[15px] leading-7 text-[#f1e3d4]/90 sm:mt-5 sm:text-lg sm:leading-8 md:text-[19px]"
                >
                  "Love is patient, love is kind." Join us as we exchange vows
                  in faith, gratitude, and joy.
                </motion.p>

                <motion.div
                  animate={{ width: ["4rem", "6rem", "4rem"], opacity: [0.7, 1, 0.7] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="mx-auto mt-6 h-px bg-[#b8842d]/70 sm:mt-8"
                />

                <motion.p
                  animate={{ letterSpacing: ["0.28em", "0.34em", "0.28em"] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                  className="mt-5 text-[11px] font-semibold uppercase text-[#d2a22e] sm:mt-6 sm:text-sm md:text-base"
                >
                  May 30, 2026
                </motion.p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right content */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2"
          >
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative text-[42px] leading-[0.95] text-[#f6ead9] sm:text-[58px] md:text-[92px]"
              style={{ fontFamily: "Georgia, serif" }}
            >
              Wedding
              <br />
              <span className="relative inline-block italic text-[#d1a327]">
                Ceremony
                <motion.span
                  animate={{ x: ["-120%", "120%"] }}
                  transition={{
                    duration: 3.2,
                    repeat: Infinity,
                    repeatDelay: 2,
                    ease: "easeInOut",
                  }}
                  className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-transparent via-white/25 to-transparent md:block"
                  style={{
                    mixBlendMode: "screen",
                    transform: "skewX(-18deg)",
                  }}
                />
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.85, delay: 0.1 }}
              className="mt-6 max-w-[650px] text-[17px] leading-8 text-[#d9c6bb] sm:mt-8 sm:text-xl sm:leading-10 md:text-[20px]"
            >
              With immense joy in our hearts, we invite you to share our
              happiness as we exchange our vows before God. Join us for a sacred
              Christian celebration of faith, love, and lifelong commitment.
            </motion.p>

            <div className="mt-8 space-y-5 sm:mt-10 sm:space-y-8">
              {/* Church details */}
              <motion.div
                whileHover={{ y: -4, scale: 1.01 }}
                transition={{ duration: 0.25 }}
                className="rounded-[22px] border border-[#8f5c18] bg-[#5a001d]/80 p-5 shadow-[0_14px_32px_rgba(0,0,0,0.18)] sm:rounded-[28px] sm:p-7"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#c79522] sm:text-sm sm:tracking-[0.3em]">
                  Church Details
                </p>

                <div className="mt-5 flex gap-3 sm:mt-8 sm:gap-5">
                  <motion.div
                    animate={{ y: [0, -2, 0] }}
                    transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#a8771a] text-[15px] text-[#d5a424] sm:h-14 sm:w-14 sm:text-base"
                  >
                    ◔
                  </motion.div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#c79522] sm:text-sm sm:tracking-[0.28em]">
                      Church Time
                    </p>
                    <p
                      className="mt-1.5 text-[24px] text-[#f6ead9] sm:mt-2 sm:text-[34px]"
                      style={{ fontFamily: "Georgia, serif" }}
                    >
                      9:30 AM
                    </p>
                    <p className="mt-1 text-[15px] leading-6 text-[#bfa79d] sm:text-lg">
                      Holy wedding ceremony
                    </p>
                  </div>
                </div>

                <div className="my-5 h-px bg-[#8f5c18]/60 sm:my-7" />

                <div className="flex gap-3 sm:gap-5">
                  <motion.div
                    animate={{ y: [0, -2, 0] }}
                    transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#a8771a] text-[15px] text-[#d5a424] sm:h-14 sm:w-14 sm:text-base"
                  >
                    ⌖
                  </motion.div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#c79522] sm:text-sm sm:tracking-[0.28em]">
                      Church Venue
                    </p>
                    <p
                      className="mt-1.5 text-[20px] leading-tight text-[#f6ead9] sm:mt-2 sm:text-[32px]"
                      style={{ fontFamily: "Georgia, serif" }}
                    >
                      St. Joseph&apos;s Church – Gonawila
                    </p>
                    <p className="mt-1.5 text-[15px] leading-6 text-[#bfa79d] sm:mt-2 sm:text-lg">
                      Live location available
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Function details */}
              <motion.div
                whileHover={{ y: -4, scale: 1.01 }}
                transition={{ duration: 0.25 }}
                className="rounded-[22px] border border-[#8f5c18] bg-[#5a001d]/80 p-5 shadow-[0_14px_32px_rgba(0,0,0,0.18)] sm:rounded-[28px] sm:p-7"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#c79522] sm:text-sm sm:tracking-[0.3em]">
                  Function Details
                </p>

                <div className="mt-5 flex gap-3 sm:mt-8 sm:gap-5">
                  <motion.div
                    animate={{ y: [0, -2, 0] }}
                    transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#a8771a] text-[15px] text-[#d5a424] sm:h-14 sm:w-14 sm:text-base"
                  >
                    ◔
                  </motion.div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#c79522] sm:text-sm sm:tracking-[0.28em]">
                      Function Time
                    </p>
                    <p
                      className="mt-1.5 text-[24px] text-[#f6ead9] sm:mt-2 sm:text-[34px]"
                      style={{ fontFamily: "Georgia, serif" }}
                    >
                      11:30 AM
                    </p>
                    <p className="mt-1 text-[15px] leading-6 text-[#bfa79d] sm:text-lg">
                      Reception and celebration
                    </p>
                  </div>
                </div>

                <div className="my-5 h-px bg-[#8f5c18]/60 sm:my-7" />

                <div className="flex gap-3 sm:gap-5">
                  <motion.div
                    animate={{ y: [0, -2, 0] }}
                    transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#a8771a] text-[15px] text-[#d5a424] sm:h-14 sm:w-14 sm:text-base"
                  >
                    ⌖
                  </motion.div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#c79522] sm:text-sm sm:tracking-[0.28em]">
                      Function Venue
                    </p>
                    <p
                      className="mt-1.5 text-[20px] leading-tight text-[#f6ead9] sm:mt-2 sm:text-[32px]"
                      style={{ fontFamily: "Georgia, serif" }}
                    >
                      Sampath Banquet Hall
                    </p>
                    <p className="mt-1.5 text-[15px] leading-6 text-[#bfa79d] sm:mt-2 sm:text-lg">
                      Live location available
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Guest notes */}
              <motion.div
                whileHover={{ y: -4, scale: 1.01 }}
                transition={{ duration: 0.25 }}
                className="relative overflow-hidden rounded-[20px] border border-[#8f5c18] bg-[#4f0019]/90 p-5 shadow-[0_12px_28px_rgba(0,0,0,0.16)] sm:rounded-[24px] sm:p-7"
              >
                <motion.div
                  animate={{ scale: [1, 1.08, 1], opacity: [0.2, 0.32, 0.2] }}
                  transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute right-3 top-0 text-[70px] leading-none text-[#8f5c18]/25 sm:right-4 sm:text-[90px]"
                >
                  ♡
                </motion.div>

                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#e0bf67] sm:text-sm sm:tracking-[0.28em]">
                  — Guest Notes
                </p>

                <div className="mt-4 space-y-3 text-[15px] leading-7 text-[#eadfd4] sm:mt-6 sm:space-y-4 sm:text-lg sm:leading-8">
                  <p>
                    <span className="font-semibold text-[#d1a327]">
                      Dress Code:
                    </span>{" "}
                    Church Formal / Elegant Attire
                  </p>
                  <p>
                    <span className="font-semibold text-[#d1a327]">
                      Reception:
                    </span>{" "}
                    Function starts at 11:30 AM at Sampath Banquet Hall
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}