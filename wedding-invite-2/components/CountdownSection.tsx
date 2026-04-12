"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "motion/react";

function getTimeLeft(targetDate: string) {
  const target = new Date(targetDate).getTime();
  const now = new Date().getTime();
  const diff = Math.max(target - now, 0);

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);

  return { days, hours };
}

function pad(value: number) {
  return String(value).padStart(2, "0");
}

const heartColors = [
  "#ff2e4d",
  "#ff3b5c",
  "#ff5c74",
  "#ff1f3d",
  "#ff6b7d",
];

const fallingHearts = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  left: `${Math.random() * 100}%`,
  delay: Math.random() * 5,
  duration: 6 + Math.random() * 5,
  size: 12 + Math.random() * 10,
  opacity: 0.35 + Math.random() * 0.4,
  color: heartColors[i % heartColors.length],
}));

function AnimatedCounter({
  value,
  duration = 1.4,
  shouldAnimate,
}: {
  value: number;
  duration?: number;
  shouldAnimate: boolean;
}) {
  const [displayValue, setDisplayValue] = useState(1);

  useEffect(() => {
    if (!shouldAnimate) return;

    const startValue = value > 0 ? 1 : 0;
    const endValue = value;
    const startTime = performance.now();

    let frameId = 0;

    const update = (now: number) => {
      const progress = Math.min((now - startTime) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(startValue + (endValue - startValue) * eased);

      setDisplayValue(current);

      if (progress < 1) {
        frameId = requestAnimationFrame(update);
      }
    };

    setDisplayValue(startValue);
    frameId = requestAnimationFrame(update);

    return () => cancelAnimationFrame(frameId);
  }, [value, duration, shouldAnimate]);

  return <>{pad(displayValue)}</>;
}

export default function CountdownSection() {
  const targetDate = useMemo(() => "2026-05-30T09:30:00", []);
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(targetDate));
  const [startCountAnimation, setStartCountAnimation] = useState(false);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeLeft(targetDate));
    }, 1000 * 60);

    return () => clearInterval(timer);
  }, [targetDate]);

  const items = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
  ];

  return (
    <section className="relative overflow-hidden bg-[#fbf4ee] px-6 py-20 md:px-10 lg:px-16">
      {/* red ambient glow */}
      <div className="pointer-events-none absolute inset-0">
        <motion.div
          animate={{ x: [0, 24, 0], y: [0, -18, 0], scale: [1, 1.06, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-[8%] top-[10%] h-[300px] w-[300px] rounded-full bg-[#ff6b7d]/16 blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -20, 0], y: [0, 18, 0], scale: [1, 1.08, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute right-[8%] bottom-[10%] h-[280px] w-[280px] rounded-full bg-[#c1121f]/12 blur-3xl"
        />
        <motion.div
          animate={{ y: [0, -16, 0], x: [0, 10, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-[45%] top-[28%] h-[220px] w-[220px] rounded-full bg-[#ffb3b8]/10 blur-3xl"
        />
      </div>

      {/* dotted texture */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.1] [background-image:radial-gradient(#d7b29a_1px,transparent_1px)] [background-size:22px_22px]" />

      {/* falling hearts */}
<div className="pointer-events-none absolute inset-0 overflow-hidden">
  {fallingHearts.map((heart) => (
    <motion.span
      key={heart.id}
      initial={{ y: -100, opacity: 0, scale: 0.8 }}
      animate={{
        y: ["0vh", "110vh"],
        x: [0, 12, -12, 6, 0],
        opacity: [0, heart.opacity, heart.opacity, 0],
        rotate: [0, 20, -20, 10, 0],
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
        textShadow: "0 0 10px rgba(255, 40, 80, 0.6)",
        filter: "drop-shadow(0 0 6px rgba(255, 40, 80, 0.4))",
      }}
    >
      ❤️
    </motion.span>
  ))}
</div>

      <motion.div
        className="relative mx-auto max-w-7xl text-center"
        onViewportEnter={() => {
          if (!hasAnimatedRef.current) {
            hasAnimatedRef.current = true;
            setStartCountAnimation(true);
          }
        }}
        viewport={{ once: true, amount: 0.35 }}
      >
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mb-8 flex justify-center"
        >
          <motion.div
            animate={{
              scale: [1, 1.045, 1, 1.025, 1],
              boxShadow: [
                "0 10px 24px rgba(0,0,0,0.08)",
                "0 12px 30px rgba(193,18,31,0.18)",
                "0 10px 24px rgba(0,0,0,0.08)",
                "0 12px 26px rgba(216,75,95,0.14)",
                "0 10px 24px rgba(0,0,0,0.08)",
              ],
            }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="rounded-full border border-[#efb9bf] bg-white/85 px-7 py-3 text-xs font-semibold uppercase tracking-[0.28em] text-[#c74d5f]"
          >
            ✧ The Big Day Approaches ✧
          </motion.div>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75 }}
          className="mx-auto max-w-6xl text-[56px] leading-[0.95] md:text-[110px]"
          style={{ fontFamily: "Georgia, serif" }}
        >
          <span className="relative inline-block text-[#4f3938]">
            <span className="relative z-10">Counting Down to </span>
            <span className="pointer-events-none absolute inset-0 blur-[10px] text-[#d84b5f]/30">
              Counting Down to
            </span>
          </span>{" "}
          <span className="relative inline-block italic text-[#d86a72]">
            <span className="relative z-10">Forever</span>
            <span className="pointer-events-none absolute inset-0 blur-[12px] text-[#c1121f]/35">
              Forever
            </span>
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
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.05 }}
          className="mx-auto mt-8 max-w-4xl text-xl leading-10 text-[#7d6661] md:text-[22px]"
        >
          Every second brings us closer to our blessed wedding day. We cannot
          wait to celebrate this grace-filled moment with you.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, delay: 0.08 }}
          className="mx-auto mt-14 max-w-4xl rounded-[36px] bg-white/55 p-6 shadow-[0_18px_42px_rgba(202,150,118,0.18)] md:p-10"
        >
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {items.map((item, index) => (
              <motion.div
                key={item.label}
                animate={{ y: [0, -4, 0] }}
                transition={{
                  duration: 3.6 + index * 0.3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative overflow-hidden rounded-[28px] border border-[#edd9ca] bg-[#fbf6f0] px-6 py-10 shadow-[0_10px_24px_rgba(0,0,0,0.04)]"
              >
                {/* red glow wash */}
                <motion.div
                  animate={{
                    x: [0, 16, 0],
                    y: [0, -10, 0],
                    opacity: [0.18, 0.32, 0.18],
                  }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  className="pointer-events-none absolute right-[-20px] top-[-20px] h-24 w-24 rounded-full bg-[#ff6b7d]/20 blur-2xl"
                />

                {/* grid */}
                <div className="pointer-events-none absolute inset-0 opacity-[0.35] [background-image:linear-gradient(to_right,rgba(214,191,173,0.35)_1px,transparent_1px),linear-gradient(to_bottom,rgba(214,191,173,0.35)_1px,transparent_1px)] [background-size:28px_28px]" />

                {/* corner circles */}
                <div className="pointer-events-none absolute -left-3 -top-3 h-20 w-20 rounded-full border border-[#eed7c6]" />
                <div className="pointer-events-none absolute -right-3 -top-3 h-20 w-20 rounded-full border border-[#eed7c6]" />
                <div className="pointer-events-none absolute -left-3 -bottom-3 h-20 w-20 rounded-full border border-[#eed7c6]" />
                <div className="pointer-events-none absolute -right-3 -bottom-3 h-20 w-20 rounded-full border border-[#eed7c6]" />

                <div className="relative z-10">
                  <div
                    className="text-[64px] leading-none text-[#5a403d] md:text-[84px]"
                    style={{ fontFamily: "Georgia, serif" }}
                  >
                    <AnimatedCounter
                      value={item.value}
                      shouldAnimate={startCountAnimation}
                    />
                  </div>

                  <motion.div
                    animate={{
                      boxShadow: [
                        "0 8px 18px rgba(0,0,0,0.06)",
                        "0 10px 22px rgba(216,106,114,0.14)",
                        "0 8px 18px rgba(0,0,0,0.06)",
                      ],
                    }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    className="mt-8 inline-flex rounded-full border border-[#efc3c8] bg-white px-5 py-2 text-sm font-semibold uppercase tracking-[0.28em] text-[#c74d5f]"
                  >
                    {item.label}
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9 }}
          className="mt-14 text-[20px] italic text-[#8c6c68] md:text-[30px]"
          style={{ fontFamily: "Georgia, serif" }}
        >
          ✧ ♥ Can&apos;t wait to see you there! ♥ ✧
        </motion.p>
      </motion.div>
    </section>
  );
}