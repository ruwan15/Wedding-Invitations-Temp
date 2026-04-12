"use client";

import { motion } from "motion/react";

export default function VenueLocationSection() {
  return (
    <section className="relative overflow-hidden bg-[#f7efe7] px-4 py-16 sm:px-6 md:px-10 lg:px-16 lg:py-20">
      {/* soft background */}
      <div className="pointer-events-none absolute inset-0">
        <motion.div
          animate={{ x: [0, 16, 0], y: [0, -12, 0], scale: [1, 1.05, 1] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-[8%] top-[12%] h-[240px] w-[240px] rounded-full bg-[#f3d8cf]/28 blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -16, 0], y: [0, 16, 0], scale: [1, 1.04, 1] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
          className="absolute right-[10%] bottom-[14%] h-[220px] w-[220px] rounded-full bg-[#eadfeb]/24 blur-3xl"
        />
      </div>

      <div className="pointer-events-none absolute inset-0 opacity-[0.08] [background-image:radial-gradient(#d7b29a_1px,transparent_1px)] [background-size:22px_22px]" />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ y: 22, rotate: -2, scale: 0.96 }}
          whileInView={{ y: 0, rotate: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mb-8 flex justify-center"
        >
          <motion.div
            animate={{
              y: [0, -3, 0],
              boxShadow: [
                "0 10px 24px rgba(0,0,0,0.08)",
                "0 14px 28px rgba(207,131,88,0.14)",
                "0 10px 24px rgba(0,0,0,0.08)",
              ],
            }}
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
            className="rounded-full border border-[#e8cdb7] bg-white/85 px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#cf8358] sm:px-7 sm:text-xs"
          >
            ✧ Church & Function Venues
          </motion.div>
        </motion.div>

        <motion.h2
          initial={{ y: 22, rotate: -2 }}
          whileInView={{ y: 0, rotate: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: "easeOut" }}
          className="text-center text-[46px] leading-[0.95] text-[#4f3938] sm:text-[52px] md:text-[96px]"
          style={{ fontFamily: "Georgia, serif" }}
        >
          Venue <span className="relative text-[#d88f67]">Location</span>
        </motion.h2>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:mt-14 lg:grid-cols-[1.15fr_0.95fr]">
          {/* Left side map card */}
          <motion.div
            initial={{ x: -28, rotate: -2, scale: 0.98 }}
            whileInView={{ x: 0, rotate: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="rounded-[30px] bg-white/55 p-4 shadow-[0_18px_42px_rgba(202,150,118,0.16)] sm:rounded-[34px] sm:p-5"
          >
            <div className="relative overflow-hidden rounded-[26px] border border-[#ecd8cb] bg-[#fcf7f2] p-4 sm:rounded-[28px] sm:p-6">
              {/* grid */}
              <div className="pointer-events-none absolute inset-0 opacity-[0.42] [background-image:linear-gradient(to_right,rgba(220,188,170,0.45)_1px,transparent_1px),linear-gradient(to_bottom,rgba(220,188,170,0.45)_1px,transparent_1px)] [background-size:40px_40px] sm:[background-size:48px_48px]" />

              {/* glow circles */}
              <motion.div
                animate={{ scale: [1, 1.08, 1], opacity: [0.18, 0.3, 0.18] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#efb6c2]/25 blur-xl"
              />
              <motion.div
                animate={{ scale: [1, 1.06, 1] }}
                transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#e8b8c6]/70"
              />

              {/* animated route */}
              <svg
                className="pointer-events-none absolute inset-0 h-full w-full"
                viewBox="0 0 1000 600"
                preserveAspectRatio="none"
              >
                <motion.path
                  d="M160 430 C 280 260, 430 350, 560 430 S 770 470, 850 330"
                  fill="none"
                  stroke="#ddb29d"
                  strokeWidth="6"
                  strokeDasharray="12 12"
                  animate={{ strokeDashoffset: [0, -80] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                  opacity="0.9"
                />
              </svg>

              {/* pin area */}
              <div className="relative flex h-[260px] items-center justify-center sm:h-[320px] md:h-[420px]">
                <motion.div
                  animate={{ scale: [1, 1.08, 1], opacity: [0.25, 0.4, 0.25] }}
                  transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute h-28 w-28 rounded-full bg-[#efb6c2]/35"
                />
                <motion.div
                  animate={{ scale: [1, 1.04, 1] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute h-20 w-20 rounded-full border border-[#efb6c2]/70 bg-white/80"
                />
                <motion.div
                  animate={{ y: [0, -4, 0], rotate: [0, 4, -4, 0] }}
                  transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
                  className="relative flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-[0_10px_22px_rgba(0,0,0,0.08)]"
                >
                  <span className="text-3xl text-[#da5d86]">⌖</span>
                </motion.div>
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute top-[58%] h-4 w-4 rounded-full bg-[#de5a83]"
                />
              </div>

              {/* location strip */}
              <motion.div
                whileHover={{ y: -3, rotate: 0.3 }}
                transition={{ duration: 0.22 }}
                className="relative mt-2 rounded-[22px] border border-[#ead7c8] bg-white px-5 py-5 shadow-[0_12px_26px_rgba(0,0,0,0.04)] sm:rounded-[24px] sm:px-6"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#cf8358] sm:text-xs sm:tracking-[0.28em]">
                      Live Location
                    </p>
                    <p
                      className="mt-2 text-[22px] leading-tight text-[#5a403d] sm:text-[28px] md:text-[34px]"
                      style={{ fontFamily: "Georgia, serif" }}
                    >
                      St. Joseph&apos;s Church – Gonawila
                    </p>
                  </div>

                  <motion.a
                    whileHover={{ scale: 1.08, rotate: 6 }}
                    whileTap={{ scale: 0.96 }}
                    href="https://maps.app.goo.gl/pikUWZebfsNYjp4i6"
                    target="_blank"
                    rel="noreferrer"
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#cf8358] text-white shadow-[0_10px_18px_rgba(207,131,88,0.35)] sm:h-14 sm:w-14"
                  >
                    ↗
                  </motion.a>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right side venue cards */}
          <motion.div
            initial={{ x: 28, rotate: 2, scale: 0.98 }}
            whileInView={{ x: 0, rotate: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-5"
          >
            {/* Church venue card */}
            <motion.div
              whileHover={{ y: -4, rotate: 0.35 }}
              transition={{ duration: 0.22 }}
              className="rounded-[30px] bg-white/55 p-4 shadow-[0_18px_42px_rgba(202,150,118,0.16)] sm:p-5"
            >
              <div className="rounded-[26px] border border-[#ead8cb] bg-[#fcf8f4] p-5 sm:rounded-[28px] sm:p-6">
                <div className="inline-flex rounded-full border border-[#ead0bc] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#cf8358] sm:px-5 sm:text-xs sm:tracking-[0.24em]">
                  ⌖ Venue Details
                </div>

                <h3
                  className="mt-5 text-[30px] leading-tight text-[#5a403d] sm:text-[34px] md:text-[48px]"
                  style={{ fontFamily: "Georgia, serif" }}
                >
                  St. Joseph&apos;s
                  <br />
                  Church – Gonawila
                </h3>

                <p className="mt-5 text-[16px] leading-8 text-[#7d6661] sm:text-lg sm:leading-9">
                  We warmly invite you to join us at St. Joseph&apos;s Church -
                  Gonawila for our holy wedding ceremony.
                </p>

                <motion.a
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  href="https://maps.app.goo.gl/pikUWZebfsNYjp4i6"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-7 flex w-full items-center justify-center gap-3 rounded-full bg-[#cf8358] px-6 py-4 text-sm font-semibold uppercase tracking-[0.22em] text-white shadow-[0_10px_20px_rgba(207,131,88,0.28)]"
                >
                  Open Live Location <span>↗</span>
                </motion.a>

                <div className="mt-5 rounded-[18px] border border-[#ead8cb] bg-white/72 p-4 sm:rounded-[20px] sm:p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#cf8358] sm:text-xs sm:tracking-[0.24em]">
                    Map Link
                  </p>
                  <p className="mt-3 break-all text-[15px] text-[#7d6661] sm:text-base">
                    maps.app.goo.gl/pikUWZebfsNYjp4i6
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Function venue card */}
            <motion.div
              whileHover={{ y: -4, rotate: -0.35 }}
              transition={{ duration: 0.22 }}
              className="rounded-[30px] bg-white/55 p-4 shadow-[0_18px_42px_rgba(202,150,118,0.16)] sm:p-5"
            >
              <div className="rounded-[26px] border border-[#ead8cb] bg-[#fcf8f4] p-5 sm:rounded-[28px] sm:p-6">
                <div className="inline-flex rounded-full border border-[#ead0bc] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#cf8358] sm:px-5 sm:text-xs sm:tracking-[0.24em]">
                  ⌖ Function Venue
                </div>

                <h3
                  className="mt-5 text-[28px] leading-tight text-[#5a403d] sm:text-[32px] md:text-[42px]"
                  style={{ fontFamily: "Georgia, serif" }}
                >
                  Sampath Banquet Hall
                </h3>

                <p className="mt-3 text-[15px] text-[#7d6661] sm:text-base">
                  Function starts at 11:30 AM
                </p>

                <motion.a
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  href="https://maps.app.goo.gl/hPEbCMaPZywmpFQi7"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 flex w-full items-center justify-center gap-3 rounded-full bg-[#cf8358] px-6 py-4 text-sm font-semibold uppercase tracking-[0.22em] text-white shadow-[0_10px_20px_rgba(207,131,88,0.28)]"
                >
                  Open Hotel Location <span>↗</span>
                </motion.a>

                <div className="mt-5 rounded-[18px] border border-[#ead8cb] bg-white/72 p-4 sm:rounded-[20px] sm:p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#cf8358] sm:text-xs sm:tracking-[0.24em]">
                    Map Link
                  </p>
                  <p className="mt-3 break-all text-[15px] text-[#7d6661] sm:text-base">
                    maps.app.goo.gl/hPEbCMaPZywmpFQi7
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}