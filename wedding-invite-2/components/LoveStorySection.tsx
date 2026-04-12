"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const chapters = [
  {
    id: 1,
    chapter: "CHAPTER I",
    title: "How We Met",
    subtitle: "2012",
    description:
      "We met in 2012, 14 years ago. What began as friendship slowly grew into deep love, trust, and a lifelong bond.",
    tag: "2012",
    color: {
      softBg: "bg-[#f8e8ec]",
      accent: "text-[#ff4f75]",
      accentBg: "bg-[#ff4f75]",
      accentBorder: "border-[#ffb5c3]",
      iconBg: "bg-[#ffe9ee]",
      glow: "rgba(255,79,117,0.22)",
    },
    icon: "✦",
  },
  {
    id: 2,
    chapter: "CHAPTER II",
    title: "Years Together",
    subtitle: "14 Years of Love",
    description:
      "Over the years, we supported each other through every season of life. Today, with grateful hearts, we are ready to begin our forever as husband and wife.",
    tag: "JOURNEY",
    color: {
      softBg: "bg-[#f2ebfb]",
      accent: "text-[#b779ff]",
      accentBg: "bg-[#b779ff]",
      accentBorder: "border-[#dcc4ff]",
      iconBg: "bg-[#f3ecff]",
      glow: "rgba(183,121,255,0.22)",
    },
    icon: "♡",
  },
  {
    id: 3,
    chapter: "CHAPTER III",
    title: "The Promise",
    subtitle: "A Sacred Yes",
    description:
      "With prayer and joy, we said yes to this new chapter. Your love and blessings make this day even more meaningful.",
    tag: "PROMISE",
    color: {
      softBg: "bg-[#f8f1e4]",
      accent: "text-[#f3a03d]",
      accentBg: "bg-[#f3a03d]",
      accentBorder: "border-[#ffd8a6]",
      iconBg: "bg-[#fff4e4]",
      glow: "rgba(243,160,61,0.22)",
    },
    icon: "📷",
  },
  {
    id: 4,
    chapter: "CHAPTER IV",
    title: "Forever Begins",
    subtitle: "Our Wedding Day",
    description:
      "Now we celebrate our wedding day with the people we love. Thank you for being part of our story.",
    tag: "FOREVER",
    color: {
      softBg: "bg-[#e6f5ef]",
      accent: "text-[#18c37e]",
      accentBg: "bg-[#18c37e]",
      accentBorder: "border-[#b8efd8]",
      iconBg: "bg-[#e8fff4]",
      glow: "rgba(24,195,126,0.22)",
    },
    icon: "🎉",
  },
];

export default function LoveStorySection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = chapters[activeIndex];

  const goPrev = () => {
    setActiveIndex((prev) => (prev === 0 ? chapters.length - 1 : prev - 1));
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev === chapters.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev === chapters.length - 1 ? 0 : prev + 1));
    }, 6500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#f8f5f2] px-4 py-14 sm:px-6 sm:py-16 md:px-8 lg:px-10 lg:py-20">
      {/* Ambient background glows */}
      <motion.div
        animate={{ x: [0, 20, 0], y: [0, -18, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-[5%] top-[12%] h-36 w-36 rounded-full bg-[#ffd7e2]/50 blur-3xl"
      />
      <motion.div
        animate={{ x: [0, -18, 0], y: [0, 20, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-[8%] top-[25%] h-44 w-44 rounded-full bg-[#daf7e8]/45 blur-3xl"
      />
      <motion.div
        animate={{ y: [0, -16, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[10%] left-[20%] h-32 w-32 rounded-full bg-[#efe4ff]/50 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 14, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-8 flex justify-center lg:mb-10"
        >
          <motion.div
            animate={{
              y: [0, -3, 0],
              boxShadow: [
                "0 8px 20px rgba(0,0,0,0.08)",
                "0 12px 28px rgba(255,92,125,0.14)",
                "0 8px 20px rgba(0,0,0,0.08)",
              ],
            }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="rounded-full bg-white px-6 py-3 sm:px-8"
          >
            <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#ff8ea4] sm:text-sm">
              ♥ Our Love Story ♥
            </span>
          </motion.div>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.85 }}
          className="relative text-center text-[48px] leading-[0.95] text-[#4d3b40] sm:text-[70px] md:text-[84px] lg:text-[110px]"
          style={{ fontFamily: "Georgia, serif" }}
        >
          Written in the{" "}
          <span className="relative inline-block italic text-[#ff5c7d]">
            Stars
            <motion.span
              animate={{ x: ["-120%", "120%"] }}
              transition={{
                duration: 3,
                repeat: Infinity,
                repeatDelay: 2,
                ease: "easeInOut",
              }}
              className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-transparent via-white/35 to-transparent md:block"
              style={{
                mixBlendMode: "screen",
                transform: "skewX(-18deg)",
              }}
            />
          </span>
        </motion.h2>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:mt-14 lg:grid-cols-[190px_minmax(0,1fr)_140px] lg:items-center">
          {/* Left Chapter List - Desktop Only */}
          <div className="hidden space-y-4 lg:block">
            {chapters.map((item, index) => {
              const isActive = index === activeIndex;

              return (
                <motion.button
                  key={item.id}
                  onClick={() => setActiveIndex(index)}
                  whileHover={{ y: -4, scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full rounded-[24px] px-5 py-5 text-left shadow-[0_8px_18px_rgba(0,0,0,0.06)] transition ${
                    isActive ? "bg-white" : "bg-white/70 opacity-75"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <motion.span
                      animate={
                        isActive
                          ? {
                              scale: [1, 1.25, 1],
                              boxShadow: [
                                `0 0 0 ${item.color.glow}`,
                                `0 0 14px ${item.color.glow}`,
                                `0 0 0 ${item.color.glow}`,
                              ],
                            }
                          : {}
                      }
                      transition={{
                        duration: 2.4,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className={`inline-block h-3 w-3 rounded-full ${
                        isActive ? item.color.accentBg : "bg-[#d9bcc4]"
                      }`}
                    />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#c3a8ae]">
                        {item.chapter}
                      </p>
                      <p className="text-[15px] font-semibold text-[#5b4b4f]">
                        {item.title}
                      </p>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Center Card */}
          <motion.div
            layout
            animate={{ y: [0, -2, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className={`relative min-h-[420px] overflow-hidden rounded-[28px] ${active.color.softBg} p-6 shadow-[0_18px_40px_rgba(0,0,0,0.06)] sm:min-h-[460px] sm:rounded-[32px] sm:p-8 md:min-h-[500px] md:p-10 lg:min-h-[520px] lg:rounded-[40px] lg:p-12`}
          >
            {/* Base border */}
            <div className="pointer-events-none absolute inset-0 rounded-[28px] border border-white/60 sm:rounded-[32px] lg:rounded-[40px]" />

            {/* Water-flow border */}
            <div className="pointer-events-none absolute inset-0 rounded-[28px] p-[1.5px] sm:rounded-[32px] lg:rounded-[40px]">
              <div className="absolute inset-0 overflow-hidden rounded-[28px] sm:rounded-[32px] lg:rounded-[40px]">
                <motion.div
                  animate={{
                    x: ["-35%", "35%", "-35%"],
                    y: ["-20%", "20%", "-20%"],
                    rotate: [0, 8, -8, 0],
                  }}
                  transition={{
                    duration: 7,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute -inset-[35%] blur-xl"
                  style={{
                    background: `
                      radial-gradient(circle at 20% 30%, rgba(255,255,255,0.85), transparent 18%),
                      radial-gradient(circle at 70% 40%, ${active.color.glow}, transparent 22%),
                      radial-gradient(circle at 50% 75%, rgba(255,255,255,0.55), transparent 16%),
                      linear-gradient(120deg, transparent 20%, rgba(255,255,255,0.45) 45%, transparent 70%)
                    `,
                  }}
                />

                <motion.div
                  animate={{
                    x: ["30%", "-30%", "30%"],
                    y: ["20%", "-15%", "20%"],
                    rotate: [0, -10, 10, 0],
                  }}
                  transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute -inset-[40%] opacity-80 blur-2xl"
                  style={{
                    background: `
                      radial-gradient(circle at 30% 60%, rgba(255,255,255,0.55), transparent 16%),
                      radial-gradient(circle at 80% 30%, ${active.color.glow}, transparent 20%),
                      linear-gradient(140deg, transparent 30%, rgba(255,255,255,0.28) 50%, transparent 70%)
                    `,
                  }}
                />
              </div>

              {/* Inner mask to keep effect only on border */}
              <div
                className={`absolute inset-[1.5px] rounded-[26px] sm:rounded-[30px] lg:rounded-[38px] ${active.color.softBg}`}
              />
            </div>

            {/* Inner animated glow */}
            <motion.div
              key={`glow-${active.id}`}
              initial={{ opacity: 0.2 }}
              animate={{
                x: [0, 18, 0],
                y: [0, -10, 0],
                opacity: [0.28, 0.4, 0.28],
              }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute right-[-20px] top-[-20px] h-40 w-40 rounded-full blur-3xl"
              style={{ backgroundColor: active.color.glow }}
            />

            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18 }}
                transition={{ duration: 0.4 }}
                className="relative z-10 h-full"
              >
                <div className="mb-6 flex items-start justify-between gap-4 sm:mb-8 sm:gap-6">
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#c3a8ae] sm:text-sm">
                      {active.chapter}
                    </p>

                    <h3
                      className="mt-3 text-[34px] leading-[1.05] text-[#4d3b40] sm:text-[48px] md:text-[56px] lg:text-[64px]"
                      style={{ fontFamily: "Georgia, serif" }}
                    >
                      {active.title}
                    </h3>

                    <p className="mt-2 text-[18px] font-semibold text-[#9a7f84] sm:text-[22px] lg:text-2xl">
                      {active.subtitle}
                    </p>
                  </div>

                  <motion.div
                    animate={{
                      y: [0, -4, 0],
                      boxShadow: [
                        "0 10px 20px rgba(0,0,0,0.05)",
                        `0 14px 28px ${active.color.glow}`,
                        "0 10px 20px rgba(0,0,0,0.05)",
                      ],
                    }}
                    transition={{
                      duration: 3.6,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-[20px] border ${active.color.accentBorder} ${active.color.iconBg} text-2xl sm:h-20 sm:w-20 sm:rounded-[24px] sm:text-3xl`}
                  >
                    <span className={active.color.accent}>{active.icon}</span>
                  </motion.div>
                </div>

                {/* Mobile / Tablet */}
                <div className="flex flex-col gap-5 lg:hidden">
                  <p className="text-[18px] leading-[1.9] text-[#6b5a5f] sm:text-[20px]">
                    {active.description}
                  </p>

                  <div className="flex items-center justify-between gap-4">
                    <motion.button
                      onClick={goPrev}
                      whileHover={{ scale: 1.06 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-lg shadow-[0_6px_14px_rgba(0,0,0,0.08)] sm:h-12 sm:w-12"
                      aria-label="Previous chapter"
                    >
                      ‹
                    </motion.button>

                    <div className="flex items-center gap-2">
                      {chapters.map((_, index) => (
                        <motion.button
                          key={index}
                          onClick={() => setActiveIndex(index)}
                          aria-label={`Go to chapter ${index + 1}`}
                          animate={
                            index === activeIndex
                              ? { scale: [1, 1.08, 1] }
                              : { scale: 1 }
                          }
                          transition={{
                            duration: 1.8,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                          className={`h-3 rounded-full transition-all ${
                            index === activeIndex
                              ? `w-8 ${active.color.accentBg}`
                              : "w-3 bg-[#dccdd1]"
                          }`}
                        />
                      ))}
                    </div>

                    <motion.button
                      onClick={goNext}
                      whileHover={{ scale: 1.06 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-lg shadow-[0_6px_14px_rgba(0,0,0,0.08)] sm:h-12 sm:w-12"
                      aria-label="Next chapter"
                    >
                      ›
                    </motion.button>
                  </div>

                  <div className="flex justify-end">
                    <motion.div
                      animate={{ y: [0, -2, 0] }}
                      transition={{
                        duration: 2.8,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className={`rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-[0.16em] text-white sm:px-6 sm:py-3 sm:text-sm ${active.color.accentBg}`}
                    >
                      {active.tag}
                    </motion.div>
                  </div>
                </div>

                {/* Desktop */}
                <div className="hidden lg:block">
                  <div className="flex items-center justify-between gap-4">
                    <motion.button
                      onClick={goPrev}
                      whileHover={{ scale: 1.08, x: -2 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white shadow-[0_6px_14px_rgba(0,0,0,0.08)]"
                      aria-label="Previous chapter"
                    >
                      ‹
                    </motion.button>

                    <p className="flex-1 text-[20px] leading-[1.8] text-[#6b5a5f]">
                      {active.description}
                    </p>

                    <motion.button
                      onClick={goNext}
                      whileHover={{ scale: 1.08, x: 2 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white shadow-[0_6px_14px_rgba(0,0,0,0.08)]"
                      aria-label="Next chapter"
                    >
                      ›
                    </motion.button>
                  </div>

                  <div className="mt-10 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {chapters.map((_, index) => (
                        <motion.button
                          key={index}
                          onClick={() => setActiveIndex(index)}
                          aria-label={`Go to chapter ${index + 1}`}
                          animate={
                            index === activeIndex
                              ? { scale: [1, 1.08, 1] }
                              : { scale: 1 }
                          }
                          transition={{
                            duration: 1.8,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                          className={`h-3 rounded-full transition-all ${
                            index === activeIndex
                              ? `w-8 ${active.color.accentBg}`
                              : "w-3 bg-[#dccdd1]"
                          }`}
                        />
                      ))}
                    </div>

                    <motion.div
                      animate={{ y: [0, -2, 0] }}
                      transition={{
                        duration: 2.8,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className={`rounded-full px-6 py-3 text-sm font-bold uppercase tracking-[0.16em] text-white ${active.color.accentBg}`}
                    >
                      {active.tag}
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* Right Progress - Desktop Only */}
          <div className="hidden flex-col items-center justify-center gap-4 lg:flex">
            <motion.div
              animate={{
                y: [0, -4, 0],
                boxShadow: [
                  "0 10px 20px rgba(0,0,0,0.05)",
                  `0 14px 26px ${active.color.glow}`,
                  "0 10px 20px rgba(0,0,0,0.05)",
                ],
              }}
              transition={{
                duration: 3.6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className={`flex h-24 w-24 items-center justify-center rounded-[28px] border ${active.color.accentBorder} ${active.color.iconBg} text-4xl`}
            >
              <span className={active.color.accent}>{active.icon}</span>
            </motion.div>

            <div className="text-center">
              <motion.p
                key={active.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className={`text-5xl font-bold ${active.color.accent}`}
                style={{ fontFamily: "Georgia, serif" }}
              >
                {String(active.id).padStart(2, "0")}
              </motion.p>
              <p className="text-lg text-[#c3a8ae]">/04</p>
            </div>

            <div className="flex h-24 flex-col items-center justify-center gap-2">
              {chapters.map((item, index) => (
                <motion.span
                  key={item.id}
                  animate={
                    index === activeIndex ? { scaleY: [1, 1.1, 1] } : { scaleY: 1 }
                  }
                  transition={{
                    duration: 1.8,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className={`w-1 rounded-full transition-all ${
                    index === activeIndex
                      ? `h-9 ${active.color.accentBg}`
                      : "h-4 bg-[#eadcdf]"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}