"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "motion/react";

function getTimeLeft(targetDate: string) {
  const target = new Date(targetDate).getTime();
  const now = new Date().getTime();
  const diff = Math.max(target - now, 0);

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, seconds };
}

function pad(value: number) {
  return String(value).padStart(2, "0");
}

const heartColors = ["#ff2e4d", "#ff3b5c", "#ff5c74", "#ff1f3d", "#ff6b7d"];

const fallingHearts = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  left: `${Math.random() * 100}%`,
  delay: Math.random() * 5,
  duration: 6 + Math.random() * 5,
  size: 12 + Math.random() * 10,
  opacity: 0.35 + Math.random() * 0.4,
  color: heartColors[i % heartColors.length],
}));

function AnimatedCounter({ value, shouldAnimate }: any) {
  const [displayValue, setDisplayValue] = useState(1);

  useEffect(() => {
    if (!shouldAnimate) return;

    const startTime = performance.now();
    let frameId = 0;

    const update = (now: number) => {
      const progress = Math.min((now - startTime) / 1400, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(value * eased);
      setDisplayValue(current);

      if (progress < 1) frameId = requestAnimationFrame(update);
    };

    frameId = requestAnimationFrame(update);
    return () => cancelAnimationFrame(frameId);
  }, [value, shouldAnimate]);

  return <>{pad(displayValue)}</>;
}

export default function Countdown() {
  const targetDate = useMemo(() => "2026-05-30T09:30:00", []);
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(targetDate));
  const [startCountAnimation, setStartCountAnimation] = useState(false);
  const hasAnimatedRef = useRef(false);

useEffect(() => {
  const timer = setInterval(() => {
    setTimeLeft(getTimeLeft(targetDate));
  }, 1000);

  return () => clearInterval(timer);
}, [targetDate]);

const items = [
  { label: "Days", value: timeLeft.days },
  { label: "Hours", value: timeLeft.hours },
  { label: "Seconds", value: timeLeft.seconds },
];

  return (
    <section className="relative overflow-hidden px-6 py-20 text-white">

      {/* 🔥 RED GRADIENT BG */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(120,45,10,0.45),transparent_45%),linear-gradient(to_bottom,#2a0608_0%,#120006_65%,#0b0004_100%)]" />

      {/* FLOATING HEARTS */}
      {/* <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {fallingHearts.map((heart) => (
          <motion.span
            key={heart.id}
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: ["0vh", "110vh"], opacity: [0, heart.opacity, 0] }}
            transition={{ duration: heart.duration, delay: heart.delay, repeat: Infinity }}
            className="absolute"
            style={{ left: heart.left, fontSize: heart.size, color: heart.color }}
          >
            ❤️
          </motion.span>
        ))}
      </div> */}

      <div
        className="relative z-10 mx-auto max-w-6xl text-center"
        onMouseEnter={() => {
          if (!hasAnimatedRef.current) {
            hasAnimatedRef.current = true;
            setStartCountAnimation(true);
          }
        }}
      >

        {/* TAG */}
        <div className="mb-8 flex justify-center">
          <div className="rounded-full border border-[#a97818] bg-[#4b0716] px-6 py-2 text-xs tracking-[0.3em] text-[#d4a324] uppercase">
            ✧ The Big Day Approaches ✧
          </div>
        </div>

        {/* TITLE */}
        <h2 className="text-[40px] md:text-[100px] font-serif">
          <span className="text-[#f0dfc9]">Counting Down to </span>
          <span className="italic text-[#d4a324]">Forever</span>
        </h2>

        {/* DESC */}
        {/* <p className="mt-6 text-[#d7c8bc] max-w-3xl mx-auto">
          Every second brings us closer to our blessed wedding day.
        </p> */}

        {/* COUNTER BOX */}
        <div className="mt-12 rounded-[30px] border border-[#a97818]/40 bg-[#2a120d]/50 p-8 shadow-xl">

          <div className="grid grid-cols-3 gap-3 md:gap-6">
            {items.map((item) => (
              <div
                key={item.label}
                className="relative rounded-[16px] bg-white px-2 py-6 text-[#2a0608] shadow-lg md:rounded-[20px] md:p-8"
              >
                {/* INNER DOTTED BORDER */}
                <div className="absolute inset-[6px] rounded-[16px] border-[3px] border-dashed border-[#d4a324]" />

                <div className="relative z-10">
                  <div className="font-serif text-[34px] leading-none md:text-[60px]">
                    <AnimatedCounter value={item.value} shouldAnimate={startCountAnimation} />
                  </div>

                  <div className="mt-4 inline-block rounded-full border border-[#d4a324] bg-[#2a0608] px-3 py-1.5 text-[9px] uppercase tracking-[0.16em] text-[#d4a324] md:mt-6 md:px-4 md:py-2 md:text-xs">
                    {item.label}
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* FOOT TEXT */}
        <p className="mt-12 italic text-[#f0dfc9]">
          ✧ ♥ Can’t wait to see you there! ♥ ✧
        </p>

      </div>
    </section>
  );
}