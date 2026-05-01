"use client";

import { useState } from "react";
import { motion } from "motion/react";

type Wish = {
  id: number;
  name: string;
  message: string;
  time: string;
  initial: string;
};

export default function BlessingsSection() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const wishes: Wish[] = [
    {
      id: 1,
      name: "Priya Sharma",
      initial: "P",
      time: "2 DAYS AGO",
      message:
        '"Wishing you both a lifetime of happiness, grace, and countless beautiful moments together. So excited for the big day!"',
    },
    {
      id: 2,
      name: "Rajesh Kumar",
      initial: "R",
      time: "5 DAYS AGO",
      message:
        '"May your love continue to grow stronger with each passing day. You two are absolutely perfect for each other!"',
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const subject = encodeURIComponent("Wedding Blessing");
    const body = encodeURIComponent(`Name: ${name}\nMessage: ${message}`);

    window.location.href = `mailto:your-email@example.com?subject=${subject}&body=${body}`;
  };

  return (
    <section className="relative overflow-hidden bg-[#fbf3ec] px-6 py-20 md:px-10 lg:px-16">
      <div className="pointer-events-none absolute inset-0">
        <motion.div
          animate={{ x: [0, 18, 0], y: [0, -14, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-[10%] top-[15%] h-[260px] w-[260px] rounded-full bg-[#f6d9c8]/20 blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -20, 0], y: [0, 16, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute right-[12%] top-[10%] h-[260px] w-[260px] rounded-full bg-[#efd9e8]/18 blur-3xl"
        />
      </div>

      <div className="pointer-events-none absolute inset-0 opacity-[0.08] [background-image:radial-gradient(#d7b29a_1px,transparent_1px)] [background-size:22px_22px]" />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="flex flex-col items-center"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.86, rotate: -10, y: 24 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0, y: 0 }}
            whileHover={{ rotate: 6, scale: 1.04, y: -4 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative flex h-44 w-44 items-center justify-center"
          >
            <motion.div
              animate={{ scale: [1, 1.03, 1] }}
              transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute h-28 w-28 rounded-full bg-[#f2e6d9]"
            />
            <motion.div
              animate={{
                boxShadow: [
                  "0 10px 24px rgba(0,0,0,0.05)",
                  "0 16px 34px rgba(201,127,86,0.16)",
                  "0 10px 24px rgba(0,0,0,0.05)",
                ],
              }}
              transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute h-36 w-36 rounded-full border-[10px] border-white/90"
            />
            <motion.div
              animate={{ rotate: [0, 4, -4, 0], scale: [1, 1.06, 1] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="relative text-5xl text-[#c97f56]"
            >
              ♡
            </motion.div>

            <motion.div
              initial={{ opacity: 0, rotate: -18, scale: 0.8 }}
              whileInView={{ opacity: 1, rotate: 0, scale: 1 }}
              animate={{ y: [0, -6, 0], rotate: [0, 6, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -left-1 top-[72%] text-2xl text-[#c5a3ff]"
            >
              ✧
            </motion.div>

            <motion.div
              initial={{ opacity: 0, rotate: 18, scale: 0.8 }}
              whileInView={{ opacity: 1, rotate: 0, scale: 1 }}
              animate={{ y: [0, -8, 0], rotate: [0, -8, 0] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute right-2 top-3 text-2xl text-[#e0a06f]"
            >
              ✧
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.94 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            whileHover={{ y: -2, scale: 1.02 }}
            animate={{
              boxShadow: [
                "0 10px 24px rgba(0,0,0,0.08)",
                "0 14px 30px rgba(207,131,88,0.14)",
                "0 10px 24px rgba(0,0,0,0.08)",
              ],
            }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
            className="mt-4 rounded-full border border-[#e7cdb8] bg-white/80 px-7 py-3 text-xs font-semibold uppercase tracking-[0.28em] text-[#cf8358]"
          >
            ♡ Shared With Love
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75 }}
          className="mt-10 text-center"
        >
          <h2
            className="text-[52px] leading-[0.95] text-[#4f3938] md:text-[96px]"
            style={{ fontFamily: "Georgia, serif" }}
          >
            Blessings &{" "}
            <span className="relative inline-block text-[#d88f67]">
              Wishes
              <motion.span
                animate={{ x: ["-120%", "120%"] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  repeatDelay: 2,
                  ease: "easeInOut",
                }}
                className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-transparent via-white/30 to-transparent md:block"
                style={{
                  mixBlendMode: "screen",
                  transform: "skewX(-18deg)",
                }}
              />
            </span>
          </h2>

          <p className="mx-auto mt-8 max-w-4xl text-xl leading-10 text-[#7d6661] md:text-[22px]">
            Share your prayers and heartfelt blessings for our new life together
            in Christ.
          </p>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1fr]">
          {/* Left form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8 }}
            className="rounded-[34px] bg-white/55 p-5 shadow-[0_18px_42px_rgba(202,150,118,0.16)]"
          >
            <div className="rounded-[30px] bg-[#fcf7f2] p-6 md:p-8">
              <div className="mb-8 flex items-center gap-4">
                <motion.div
                  whileHover={{ rotate: 8, scale: 1.06 }}
                  animate={{ y: [0, -3, 0] }}
                  transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                  className="flex h-14 w-14 items-center justify-center rounded-full bg-[#cf8358] text-2xl text-white shadow-[0_10px_18px_rgba(207,131,88,0.25)]"
                >
                  ✧
                </motion.div>
                <h3
                  className="text-[34px] text-[#5a403d] md:text-[54px]"
                  style={{ fontFamily: "Georgia, serif" }}
                >
                  Leave a Message
                </h3>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="mb-3 block text-sm font-semibold uppercase tracking-[0.24em] text-[#cf8358]">
                    Your Name
                  </label>
                  <motion.div
                    whileHover={{ y: -2 }}
                    className="rounded-[20px] border border-[#ead8cb] bg-white px-5 py-4"
                  >
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="John & Jane Doe"
                      className="w-full bg-transparent text-[18px] text-[#5a403d] outline-none placeholder:text-[#9d8b84]"
                    />
                  </motion.div>
                </div>

                <div>
                  <label className="mb-3 block text-sm font-semibold uppercase tracking-[0.24em] text-[#cf8358]">
                    Your Blessing
                  </label>
                  <motion.div
                    whileHover={{ y: -2 }}
                    className="rounded-[20px] border border-[#ead8cb] bg-white px-5 py-4"
                  >
                    <textarea
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your sweetest wishes..."
                      rows={5}
                      className="w-full resize-none bg-transparent text-[18px] text-[#5a403d] outline-none placeholder:text-[#9d8b84]"
                    />
                  </motion.div>
                </div>

                <div className="pt-2">
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.03, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full rounded-full bg-[#cf8358] px-10 py-5 text-sm font-semibold uppercase tracking-[0.28em] text-white shadow-[0_12px_24px_rgba(207,131,88,0.28)] transition"
                  >
                    Send Blessing ↗
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.form>

          {/* Right wish cards */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            {wishes.map((wish, index) => (
              <motion.div
                key={wish.id}
                initial={{ opacity: 0, y: 24, rotate: index % 2 === 0 ? -2 : 2 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                whileHover={{ y: -6, rotate: index % 2 === 0 ? 1.2 : -1.2 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6 }}
                className="relative rounded-[30px] border border-[#f0e2d7] bg-white/70 p-8 shadow-[0_12px_26px_rgba(0,0,0,0.05)]"
              >
                <div className="absolute right-5 top-2 text-[120px] leading-none text-[#f4eae3]">
                  ”
                </div>

                <p className="relative pr-8 text-[22px] leading-[1.8] text-[#6e5c58] md:text-[20px]">
                  {wish.message}
                </p>

                <div className="mt-8 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <motion.div
                      whileHover={{ rotate: 8, scale: 1.06 }}
                      className="flex h-14 w-14 items-center justify-center rounded-full bg-[#ddb28c] text-2xl font-semibold text-white"
                    >
                      {wish.initial}
                    </motion.div>

                    <div>
                      <p
                        className="text-[26px] text-[#5a403d]"
                        style={{ fontFamily: "Georgia, serif" }}
                      >
                        {wish.name}
                      </p>
                      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#cf8358]">
                        {wish.time}
                      </p>
                    </div>
                  </div>

                  <motion.div
                    animate={{ scale: [1, 1.12, 1] }}
                    transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                    className="text-3xl text-[#ddb28c]"
                  >
                    ♥
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}