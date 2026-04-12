"use client";

import { useMemo, useState } from "react";
import { motion } from "motion/react";

const fallingHearts = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: `${4 + i * 5.2}%`,
  delay: i * 0.45,
  duration: 8 + (i % 4),
size: 18 + Math.random() * 14,
  rotate: i % 2 === 0 ? -16 : 16,
}));

export default function RsvpSection() {
  const [fullName, setFullName] = useState("");
  const [guests, setGuests] = useState("1 Guest (Just Me)");
  const [dietaryNotes, setDietaryNotes] = useState("");

  const hearts = useMemo(() => fallingHearts, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const subject = encodeURIComponent("Wedding RSVP");
    const body = encodeURIComponent(
      `Full Name: ${fullName}\nGuests: ${guests}\nDietary Notes: ${dietaryNotes}`
    );

    window.location.href = `mailto:your-email@example.com?subject=${subject}&body=${body}`;
  };

  return (
    <section className="relative overflow-hidden bg-[#f5ebe8] px-6 py-20 md:px-10 lg:px-16">
      {/* soft romantic background */}
      <div className="pointer-events-none absolute inset-0">
        <motion.div
          animate={{ x: [0, 18, 0], y: [0, -16, 0], scale: [1, 1.05, 1] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-[8%] top-[12%] h-[260px] w-[260px] rounded-full bg-[#efc7c5]/26 blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -20, 0], y: [0, 18, 0], scale: [1, 1.06, 1] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
          className="absolute right-[10%] bottom-[12%] h-[260px] w-[260px] rounded-full bg-[#dcbfd6]/24 blur-3xl"
        />
        <motion.div
          animate={{ y: [0, -14, 0], x: [0, 8, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-[42%] top-[20%] h-[220px] w-[220px] rounded-full bg-[#f4d9ca]/22 blur-3xl"
        />
      </div>

      <div className="pointer-events-none absolute inset-0 opacity-[0.08] [background-image:radial-gradient(#cfaeab_1px,transparent_1px)] [background-size:22px_22px]" />

      {/* falling hearts */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {hearts.map((heart) => (
          <motion.span
            key={heart.id}
            initial={{ y: -80, opacity: 0, rotate: heart.rotate, scale: 0.8 }}
            animate={{
              y: ["0vh", "110vh"],
              x: [0, 8, -8, 4, 0],
              opacity: [0, 0.32, 0.26, 0],
              rotate: [heart.rotate, heart.rotate + 8, heart.rotate - 8, heart.rotate],
              scale: [0.8, 1, 0.92, 1],
            }}
            transition={{
              duration: heart.duration,
              delay: heart.delay,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute text-[#d45a72]"
            style={{
              left: heart.left,
fontSize: `${heart.size}px`,
filter: "drop-shadow(0 0 10px rgba(212,90,114,0.35))",              textShadow: "0 0 10px rgba(212,90,114,0.18)",
            }}
          >
            ♥
          </motion.span>
        ))}
      </div>

      <div className="relative mx-auto max-w-6xl">
        {/* top icon */}
        <motion.div
          initial={{ y: 28, rotate: -8, scale: 0.88 }}
          whileInView={{ y: 0, rotate: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: "easeOut" }}
          className="flex flex-col items-center"
        >
          <motion.div
            whileHover={{ rotate: 6, scale: 1.04, y: -4 }}
            transition={{ duration: 0.28 }}
            className="relative flex h-44 w-44 items-center justify-center"
          >
            <motion.div
              animate={{ scale: [1, 1.03, 1] }}
              transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute h-28 w-28 rounded-full bg-[#efe2d7]"
            />
            <motion.div
              animate={{
                boxShadow: [
                  "0 10px 24px rgba(0,0,0,0.05)",
                  "0 16px 32px rgba(201,127,86,0.14)",
                  "0 10px 24px rgba(0,0,0,0.05)",
                ],
              }}
              transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute h-36 w-36 rounded-full border-[10px] border-white/90"
            />
            <motion.div
              animate={{ rotate: [0, 5, -5, 0], y: [0, -2, 0] }}
              transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
              className="relative text-5xl text-[#c97f56]"
            >
              ✉
            </motion.div>

            <motion.div
              initial={{ rotate: -18, scale: 0.8 }}
              whileInView={{ rotate: 0, scale: 1 }}
              animate={{ y: [0, -6, 0], rotate: [0, 6, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -left-1 top-[72%] text-2xl text-[#c5a3ff]"
            >
              ✧
            </motion.div>
            <motion.div
              initial={{ rotate: 18, scale: 0.8 }}
              whileInView={{ rotate: 0, scale: 1 }}
              animate={{ y: [0, -8, 0], rotate: [0, -8, 0] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute right-2 top-3 text-2xl text-[#e0a06f]"
            >
              ✧
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ y: 16, rotate: -3, scale: 0.94 }}
            whileInView={{ y: 0, rotate: 0, scale: 1 }}
            whileHover={{ rotate: 1.5, y: -2, scale: 1.02 }}
            animate={{
              boxShadow: [
                "0 10px 24px rgba(0,0,0,0.08)",
                "0 14px 28px rgba(207,131,88,0.14)",
                "0 10px 24px rgba(0,0,0,0.08)",
              ],
            }}
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
            className="mt-4 rounded-full border border-[#dec4bb] bg-white/80 px-7 py-3 text-xs font-semibold uppercase tracking-[0.28em] text-[#c97863]"
          >
            ✉ Join The Celebration
          </motion.div>
        </motion.div>

        {/* heading */}
        <motion.div
          initial={{ y: 22, rotate: -2 }}
          whileInView={{ y: 0, rotate: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: "easeOut" }}
          className="mt-10 text-center"
        >
          <h2
            className="text-[54px] leading-[0.95] text-[#4f3938] md:text-[96px]"
            style={{ fontFamily: "Georgia, serif" }}
          >
            You are <span className="text-[#cb7d6a]">Invited</span>
          </h2>

          <p className="mx-auto mt-8 max-w-4xl text-xl leading-10 text-[#7d6661] md:text-[22px]">
            Please respond by May 20, 2026. We would be honored to have you join
            our Christian wedding celebration.
          </p>
        </motion.div>

        {/* form card */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ y: 26, rotate: -2, scale: 0.98 }}
          whileInView={{ y: 0, rotate: 0, scale: 1 }}
          whileHover={{ y: -4, rotate: 0.4 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.75, ease: "easeOut" }}
          className="mx-auto mt-14 max-w-5xl rounded-[36px] bg-white/55 p-6 shadow-[0_18px_42px_rgba(183,129,117,0.16)] md:p-10"
        >
          <div className="relative overflow-hidden rounded-[32px] bg-[#fcf6f3] p-6 md:p-8">
            {/* corner dots */}
            <motion.span
              animate={{ scale: [1, 1.12, 1] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-6 top-6 h-3 w-3 rounded-full bg-[#dfad7c]"
            />
            <motion.span
              animate={{ scale: [1, 1.12, 1] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute right-6 top-6 h-3 w-3 rounded-full bg-[#bdb2f2]"
            />
            <motion.span
              animate={{ scale: [1, 1.12, 1] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-6 bottom-6 h-3 w-3 rounded-full bg-[#bdb2f2]"
            />
            <motion.span
              animate={{ scale: [1, 1.12, 1] }}
              transition={{ duration: 2.7, repeat: Infinity, ease: "easeInOut" }}
              className="absolute right-6 bottom-6 h-3 w-3 rounded-full bg-[#dfad7c]"
            />

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {/* full name */}
              <div className="md:col-span-2">
                <label className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.24em] text-[#cf8358]">
                  <span>⌘</span> Full Name
                </label>
                <motion.input
                  whileHover={{ y: -2, rotate: 0.2 }}
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="John & Jane Doe"
                  className="w-full rounded-[20px] border border-[#ead8cb] bg-white px-6 py-5 text-[18px] text-[#5a403d] outline-none placeholder:text-[#9d8b84]"
                />
              </div>

              {/* guests */}
              <div>
                <label className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.24em] text-[#cf8358]">
                  <span>⌘</span> Guests
                </label>
                <motion.div whileHover={{ y: -2, rotate: -0.2 }} className="relative">
                  <select
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full appearance-none rounded-[20px] border border-[#ead8cb] bg-white px-6 py-5 text-[18px] text-[#5a403d] outline-none"
                  >
                    <option>1 Guest (Just Me)</option>
                    <option>2 Guests</option>
                    <option>3 Guests</option>
                    <option>4 Guests</option>
                  </select>
                  <span className="pointer-events-none absolute right-6 top-1/2 -translate-y-1/2 text-[#cf8358]">
                    ⌄
                  </span>
                </motion.div>
              </div>

              {/* dietary notes */}
              <div>
                <label className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.24em] text-[#cf8358]">
                  <span>☕</span> Dietary Notes
                </label>
                <motion.input
                  whileHover={{ y: -2, rotate: 0.2 }}
                  type="text"
                  value={dietaryNotes}
                  onChange={(e) => setDietaryNotes(e.target.value)}
                  placeholder="Allergies, Vegan, etc."
                  className="w-full rounded-[20px] border border-[#ead8cb] bg-white px-6 py-5 text-[18px] text-[#5a403d] outline-none placeholder:text-[#9d8b84]"
                />
              </div>
            </div>

            <div className="mt-10 flex justify-center">
              <motion.button
                type="submit"
                whileHover={{ scale: 1.03, y: -2, rotate: 0.4 }}
                whileTap={{ scale: 0.98 }}
                className="rounded-full bg-[#cf8358] px-14 py-5 text-sm font-semibold uppercase tracking-[0.28em] text-white shadow-[0_12px_24px_rgba(207,131,88,0.28)]"
              >
                Send RSVP ↗
              </motion.button>
            </div>
          </div>
        </motion.form>
      </div>
    </section>
  );
}