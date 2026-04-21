"use client";

import { useEffect, useMemo, useState } from "react";

type Props = {
  targetDate: string;
};

function getCountdown(target: string) {
  const targetMs = new Date(target).getTime();
  const now = Date.now();
  const diff = Math.max(targetMs - now, 0);

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds };
}

export function CountdownSection({ targetDate }: Props) {
  const [countdown, setCountdown] = useState(() => getCountdown(targetDate));

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(getCountdown(targetDate));
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  const items = useMemo(
    () => [
      { label: "Days", value: countdown.days },
      { label: "Hours", value: countdown.hours },
      { label: "Minutes", value: countdown.minutes },
      { label: "Seconds", value: countdown.seconds },
    ],
    [countdown]
  );

  return (
    <section className="rounded-[28px] border border-[#ead8ca] bg-white/90 p-6 md:p-10">
      <div className="text-center">
        <p className="text-xs uppercase tracking-[0.35em] text-[#a4715b] md:text-sm">
          Countdown
        </p>
        <h3 className="mt-3 font-serif text-2xl text-[#5a3426] md:text-4xl">
          Counting the days
        </h3>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
        {items.map((item) => (
          <div
            key={item.label}
            className="rounded-[22px] border border-[#eddccf] bg-[#fffaf6] p-5 text-center"
          >
            <div className="font-serif text-3xl text-[#5a3426] md:text-5xl">
              {String(item.value).padStart(2, "0")}
            </div>
            <div className="mt-2 text-xs uppercase tracking-[0.25em] text-[#a4715b]">
              {item.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}