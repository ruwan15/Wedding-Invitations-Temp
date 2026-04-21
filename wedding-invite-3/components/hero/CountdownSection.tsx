"use client";

import { useEffect, useState } from "react";

type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

function getTimeLeft(targetDate: string): TimeLeft {
  const now = new Date().getTime();
  const target = new Date(targetDate).getTime();
  const diff = target - now;

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function pad(value: number) {
  return value.toString().padStart(2, "0");
}

function CountItem({
  value,
  label,
}: {
  value: number;
  label: string;
}) {
  return (
    <div className="flex min-h-[220px] flex-col items-center justify-center border border-[rgba(169,134,74,0.18)] bg-[#f2ece2] px-6 py-10 md:min-h-[260px]">
      <div className="font-serif text-[72px] leading-none text-[var(--text-main)] md:text-[96px]">
        {pad(value)}
      </div>
      <div className="mt-5 text-[12px] uppercase tracking-[0.45em] text-[#6e5938] md:text-[14px]">
        {label}
      </div>
    </div>
  );
}

export default function CountdownSection() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    getTimeLeft("2026-05-28T09:00:00")
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeLeft("2026-05-28T09:00:00"));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="bg-[#f4eee4] px-6 py-16 md:px-12 md:py-24 xl:px-24">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid grid-cols-2 md:grid-cols-4">
          <CountItem value={timeLeft.days} label="Days" />
          <CountItem value={timeLeft.hours} label="Hours" />
          <CountItem value={timeLeft.minutes} label="Minutes" />
          <CountItem value={timeLeft.seconds} label="Seconds" />
        </div>

        <p className="mt-12 text-center text-[12px] uppercase tracking-[0.5em] text-[rgba(144,126,105,0.72)] md:mt-16 md:text-[14px]">
          Countdown to our forever
        </p>
      </div>
    </section>
  );
}