"use client";

import { useState } from "react";
import { motion } from "motion/react";
import WaxSeal from "./WaxSeal";

type EnvelopeCardProps = {
  onOpenedFully?: () => void;
};

export default function EnvelopeCard({ onOpenedFully }: EnvelopeCardProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = () => {
    if (isOpen) return;
    setIsOpen(true);
    onOpenedFully?.();
  };

  return (
    <div className="relative mx-auto w-full max-w-[820px]">
      <div
        className="relative mx-auto h-[380px] w-full max-w-[760px] border p-3 md:h-[470px]"
        style={{
          background: "#d3c6b2",
          borderColor: "rgba(255,255,255,0.16)",
          boxShadow:
            "0 30px 50px rgba(77,59,31,0.20), inset 0 0 0 1px rgba(255,255,255,0.10)",
        }}
      >
        <div
          className="relative h-full w-full overflow-hidden border"
          style={{
            background: "#d8ccb8",
            borderColor: "rgba(123,102,70,0.12)",
            perspective: "1600px",
          }}
        >
          <motion.div
            initial={false}
            animate={
              isOpen
                ? {
                    y: ["32%", "-19%"],
                    scale: [0.985, 1],
                  }
                : {
                    y: "0%",
                    scale: 1,
                  }
            }
            transition={{
              duration: 0.72,
              delay: 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute left-1/2 top-[12%] z-20 w-[90%] max-w-[650px] -translate-x-1/2"
          >
            <div
              className="relative bg-[#f4eee3]"
              style={{
                boxShadow: "0 20px 44px rgba(77,59,31,0.14)",
              }}
            >
              <div className="px-8 py-12 text-center md:px-14 md:py-16">
                <div className="mb-5 flex justify-center text-[#a9864a]">
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 3l.8 2.4L15.2 6l-2.4.8L12 9.2l-.8-2.4L8.8 6l2.4-.6L12 3z" />
                    <path d="M18 9l.5 1.5L20 11l-1.5.5L18 13l-.5-1.5L16 11l1.5-.5L18 9z" />
                    <path d="M7 10l1.1 3.3L11.5 14l-3.4 1.1L7 18.5l-1.1-3.4L2.5 14l3.4-.7L7 10z" />
                  </svg>
                </div>

                <h2 className="font-serif text-[32px] leading-tight text-[#2b221c] md:text-[52px]">
                  You Are Gracefully Invited
                </h2>

                <p className="mt-7 font-serif text-[18px] italic text-[#8f7f6c] md:text-[21px]">
                  To witness and bless the union of
                </p>

                <p className="mt-3 font-serif text-[28px] font-semibold text-[#6e5938] md:text-[36px]">
                  Viraj &amp; Sandu
                </p>

                <div className="mx-auto mt-8 h-px w-16 bg-[rgba(169,134,74,0.35)]" />

                <p className="mt-8 text-[11px] uppercase tracking-[0.38em] text-[rgba(144,126,105,0.70)] md:text-[13px]">
                  A private invitation awaits inside
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={false}
            animate={isOpen ? { rotateX: -172, opacity: 0.92 } : { rotateX: 0, opacity: 1 }}
            transition={{
              duration: 0.58,
              delay: 0.18,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute inset-x-0 top-0 z-10 mx-auto h-[54%] w-full origin-top"
            style={{
              clipPath: "polygon(0 0, 100% 0, 50% 66%)",
              background: "linear-gradient(to bottom, #cfbea7, #bdaa92)",
              transformStyle: "preserve-3d",
              boxShadow: "inset 0 -10px 16px rgba(0,0,0,0.05)",
            }}
          />

          <div className="absolute inset-x-[1.3%] bottom-[4%] z-30 h-[61%] border border-[rgba(123,102,70,0.14)] bg-[#d8ccb8]" />

          <motion.div
            initial={false}
            animate={
              isOpen
                ? { rotateZ: -22, rotateY: -88, x: -10, y: 6, opacity: 0 }
                : { rotateZ: 0, rotateY: 0, x: 0, y: 0, opacity: 1 }
            }
            transition={{
              duration: 0.22,
              delay: 0.1,
              ease: [0.55, 0, 0.45, 1],
            }}
            className="absolute left-0 top-0 z-40 h-[56%] w-1/2 origin-bottom-left"
            style={{
              clipPath: "polygon(0 0, 100% 0, 100% 100%)",
              background: "#d8ccb8",
              boxShadow: "inset -8px -6px 12px rgba(0,0,0,0.03)",
              backfaceVisibility: "hidden",
              transformStyle: "preserve-3d",
            }}
          />

          <motion.div
            initial={false}
            animate={
              isOpen
                ? { rotateZ: 22, rotateY: 88, x: 10, y: 6, opacity: 0 }
                : { rotateZ: 0, rotateY: 0, x: 0, y: 0, opacity: 1 }
            }
            transition={{
              duration: 0.22,
              delay: 0.1,
              ease: [0.55, 0, 0.45, 1],
            }}
            className="absolute right-0 top-0 z-40 h-[56%] w-1/2 origin-bottom-right"
            style={{
              clipPath: "polygon(0 0, 100% 0, 0 100%)",
              background: "#d8ccb8",
              boxShadow: "inset 8px -6px 12px rgba(0,0,0,0.03)",
              backfaceVisibility: "hidden",
              transformStyle: "preserve-3d",
            }}
          />

          <div className="absolute inset-x-0 bottom-0 z-[35] h-[66%] border border-[rgba(123,102,70,0.12)] bg-[#d4c7b1]" />

          <div className="absolute left-1/2 top-[45.8%] z-50 -translate-x-1/2 -translate-y-1/2">
            <WaxSeal isOpen={isOpen} onOpen={handleOpen} />
          </div>
        </div>
      </div>
    </div>
  );
}