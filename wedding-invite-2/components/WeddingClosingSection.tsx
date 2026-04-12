"use client";

import { MapPin, Sparkles } from "lucide-react";
import { motion } from "motion/react";

const particles = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  left: `${8 + i * 7}%`,
  top: `${12 + (i % 4) * 20}%`,
  duration: 5 + (i % 4),
  delay: i * 0.35,
}));

export default function WeddingClosingSection() {
  return (
    <section className="relative overflow-hidden bg-[#120006] text-white">
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(120,45,10,0.45),transparent_45%),linear-gradient(to_bottom,#2a0608_0%,#120006_65%,#0b0004_100%)]" />

      {/* Floating glow */}
      <motion.div
        animate={{ x: [0, 24, 0], y: [0, -20, 0] }}
        transition={{ duration: 9, repeat: Infinity }}
        className="absolute left-[8%] top-[12%] h-40 w-40 rounded-full bg-[#d4a324]/10 blur-3xl"
      />

      {/* Particles */}
      <div className="absolute inset-0">
        {particles.map((p) => (
          <motion.span
            key={p.id}
            className="absolute h-1.5 w-1.5 rounded-full bg-[#d4a324]/40"
            style={{ left: p.left, top: p.top }}
            animate={{
              y: [0, -14, 0],
              opacity: [0.2, 0.7, 0.2],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
            }}
          />
        ))}
      </div>

      <div className="relative mx-auto flex min-h-[720px] max-w-[1600px] flex-col items-center justify-center px-6 py-20">
        {/* Badge */}
        <motion.div
          animate={{ y: [0, -3, 0] }}
          transition={{ duration: 2.5, repeat: Infinity }}
          className="inline-flex items-center gap-2 rounded-full border border-[#a97818] bg-[#2a120d]/40 px-6 py-2 text-xs uppercase tracking-[0.28em] text-[#d1a326]"
        >
          <Sparkles className="h-3.5 w-3.5" />
          Thank You For Your Blessings
        </motion.div>

        {/* Initials */}
        <motion.h2
          initial={{ y: 20 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true }}
          animate={{
            textShadow: [
              "0 0 6px rgba(212,163,36,0.25)",
              "0 0 14px rgba(212,163,36,0.5)",
              "0 0 6px rgba(212,163,36,0.25)",
            ],
          }}
          transition={{ duration: 3, repeat: Infinity }}
          className="mt-8 font-serif text-[52px] sm:text-[72px] md:text-[92px] lg:text-[110px]"
        >
          <span className="text-[#d4a324]">V</span>{" "}
          <span className="mx-2 text-[#f0dfc9] text-[0.72em]">&amp;</span>{" "}
          <span className="text-[#d4a324]">P</span>
        </motion.h2>

        {/* Description */}
        <p className="mt-8 max-w-4xl text-center text-lg text-[#d7c8bc]">
          We look forward to sharing our joy and celebrating our holy union
          surrounded by the people we love most.
        </p>

        {/* Location */}
        <motion.div
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 2.5, repeat: Infinity }}
          className="mt-8"
        >
          <div className="inline-flex items-center gap-3 rounded-full border border-[#a97818] bg-[#2a120d]/40 px-6 py-3 text-sm uppercase tracking-[0.22em] text-[#d1a326]">
            <MapPin className="h-4 w-4" />
            St. Joseph&apos;s Church - Gonawila
          </div>
        </motion.div>

        {/* Divider */}
        <div className="my-14 h-px w-full max-w-6xl bg-[#8b6417]/25" />

        {/* Fixed title animation */}
        <div className="text-center font-serif text-[42px] leading-tight sm:text-[64px] md:text-[88px] lg:text-[110px]">
          <motion.span
            initial={{ y: 32, rotate: -2, opacity: 0 }}
            whileInView={{ y: 0, rotate: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mr-3 inline-block text-[#cbb49b]"
          >
            A New
          </motion.span>

          <motion.span
            initial={{ y: 32, rotate: 2, opacity: 0 }}
            whileInView={{ y: 0, rotate: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative mr-3 inline-block text-[#d4a324]"
            animate={{
              textShadow: [
                "0 0 6px rgba(212,163,36,0.15)",
                "0 0 14px rgba(212,163,36,0.35)",
                "0 0 6px rgba(212,163,36,0.15)",
              ],
            }}
          >
            Chapter
            <motion.span
              animate={{ x: ["-120%", "120%"] }}
              transition={{
                duration: 3,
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
          </motion.span>

          <motion.span
            initial={{ y: 32, rotate: -1, opacity: 0 }}
            whileInView={{ y: 0, rotate: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="inline-block text-[#cbb49b]"
          >
            Begins
          </motion.span>
        </div>

        {/* Footer */}
        <div className="mt-10 text-center text-xs text-[#6f5d4f]">
          Crafted with 💛 for our special day
        </div>
      </div>
    </section>
  );
}