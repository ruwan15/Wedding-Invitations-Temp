"use client";

import { useEffect, useRef } from "react";
import { motion } from "motion/react";

export default function GallerySection() {
  const images = [
    "/gallery/1.jpg",
    "/gallery/2.jpg",
    "/gallery/3.jpg",
    "/gallery/4.jpg",
  ];

  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    let animationFrame: number;
    let paused = false;

    const speed = 0.45;

    const animate = () => {
      if (!el) return;

      if (!paused) {
        el.scrollLeft += speed;

        const maxScroll = el.scrollWidth - el.clientWidth;
        if (el.scrollLeft >= maxScroll - 1) {
          el.scrollLeft = 0;
        }
      }

      animationFrame = requestAnimationFrame(animate);
    };

    const pause = () => {
      paused = true;
    };

    const resume = () => {
      paused = false;
    };

    el.addEventListener("mouseenter", pause);
    el.addEventListener("mouseleave", resume);
    el.addEventListener("touchstart", pause, { passive: true });
    el.addEventListener("touchend", resume);

    animationFrame = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrame);
      el.removeEventListener("mouseenter", pause);
      el.removeEventListener("mouseleave", resume);
      el.removeEventListener("touchstart", pause);
      el.removeEventListener("touchend", resume);
    };
  }, []);

  const duplicatedImages = [...images, ...images, ...images];

  return (
    <section className="relative overflow-hidden bg-[#4d0016] px-4 py-16 sm:px-6 md:px-8 lg:px-10 lg:py-20 xl:px-16">
      {/* grid texture */}
      <div className="absolute inset-0 opacity-[0.08] [background-image:linear-gradient(to_right,rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.1)_1px,transparent_1px)] [background-size:60px_60px]" />

      {/* side glow */}
      <div className="pointer-events-none absolute left-0 top-1/3 z-10 h-48 w-8 bg-[#2a000d]/70 blur-xl sm:h-56 sm:w-10" />
      <div className="pointer-events-none absolute right-0 top-1/3 z-10 h-48 w-8 bg-[#2a000d]/70 blur-xl sm:h-56 sm:w-10" />

      {/* ambient red glow */}
      <div className="pointer-events-none absolute inset-0">
        <motion.div
          animate={{ x: [0, 24, 0], y: [0, -18, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-[12%] top-[12%] h-40 w-40 rounded-full bg-[#a3002c]/18 blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -20, 0], y: [0, 16, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute right-[10%] top-[20%] h-44 w-44 rounded-full bg-[#7c0a24]/20 blur-3xl"
        />
      </div>

      <div className="relative mx-auto w-full max-w-[1600px]">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center sm:mb-14 md:mb-16"
        >
          <motion.div
            animate={{
              scale: [1, 1.035, 1, 1.02, 1],
              boxShadow: [
                "0 0 0 rgba(224,184,79,0)",
                "0 0 20px rgba(224,184,79,0.12)",
                "0 0 0 rgba(224,184,79,0)",
                "0 0 14px rgba(224,184,79,0.08)",
                "0 0 0 rgba(224,184,79,0)",
              ],
            }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="inline-flex items-center rounded-full border border-[#8f6418] bg-[#4b0716]/70 px-5 py-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#e0b84f] backdrop-blur-sm sm:px-6 sm:text-xs"
          >
            ✧ WITHOUT WORDS
          </motion.div>

          <h2
            className="mt-5 text-[46px] leading-[0.95] text-[#f3e3c2] sm:text-[60px] md:text-[76px] lg:text-[92px] xl:text-[110px]"
            style={{ fontFamily: "Georgia, serif" }}
          >
            Our <span className="text-[#e0b84f] italic">Gallery</span>
          </h2>

          <div className="mt-4 flex items-center justify-center gap-4 text-[#e0b84f]">
            <div className="h-[1px] w-10 bg-[#e0b84f]" />
            ♥
            <div className="h-[1px] w-10 bg-[#e0b84f]" />
          </div>
        </motion.div>

        {/* All-screen auto slider */}
        <div
          ref={trackRef}
          className="scrollbar-hide overflow-x-auto"
        >
          <div className="flex w-max items-start gap-5 px-1 pb-4 sm:gap-6 lg:gap-8">
            {duplicatedImages.map((image, index) => {
              const isTall = index % 2 === 0;

              return (
                <motion.div
                  key={`${image}-${index}`}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: (index % 4) * 0.08 }}
                  className={`relative shrink-0 overflow-hidden rounded-[34px] border border-[#7c5a2a]/40 bg-[#5b0a1f] shadow-[0_18px_40px_rgba(0,0,0,0.22)]
                    ${isTall ? "mt-0" : "mt-16 sm:mt-20 lg:mt-24"}
                    w-[170px] sm:w-[220px] md:w-[250px] lg:w-[320px] xl:w-[360px]
                  `}
                >
                  {/* image */}
                  <img
                    src={image}
                    alt={`Gallery image ${(index % images.length) + 1}`}
                    className={`w-full object-cover transition-transform duration-700 ${
                      isTall
                        ? "h-[340px] sm:h-[430px] md:h-[470px] lg:h-[560px] xl:h-[620px]"
                        : "h-[250px] sm:h-[320px] md:h-[360px] lg:h-[420px] xl:h-[470px]"
                    }`}
                  />

                  {/* overlay */}
                  <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(40,0,10,0.04),rgba(40,0,10,0.18))]" />

                  {/* inner soft border */}
                  <div className="pointer-events-none absolute inset-5 rounded-[28px] border border-[#d5bd75]/20 sm:inset-6 lg:inset-7" />
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Footer text */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-14 text-center text-[28px] italic leading-snug text-[#d9c7c2] sm:mt-16 sm:text-[36px] md:text-[42px] lg:text-[34px] xl:text-[42px]"
          style={{ fontFamily: "Georgia, serif" }}
        >
          Some moments are too beautiful
          <br />
          for words.
        </motion.p>
      </div>
    </section>
  );
}