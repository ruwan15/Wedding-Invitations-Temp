"use client";

import { motion } from "motion/react";

type WaxSealProps = {
  isOpen: boolean;
  onOpen: () => void;
};

export default function WaxSeal({ isOpen, onOpen }: WaxSealProps) {
  return (
    <motion.button
      type="button"
      aria-label="Open invitation"
      onClick={onOpen}
      disabled={isOpen}
      initial={false}
      animate={
        isOpen
          ? {
              scale: [1, 0.92, 0.55, 0],
              opacity: [1, 1, 0.9, 0],
              rotate: [0, -4, 6, -8],
              y: [0, 2, -8, -14],
            }
          : {
              scale: 1,
              opacity: 1,
              rotate: 0,
              y: 0,
            }
      }
      transition={{
        duration: 0.28,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="relative z-50 flex h-[82px] w-[82px] items-center justify-center rounded-full md:h-[92px] md:w-[92px]"
      style={{
        background:
          "radial-gradient(circle at 32% 28%, #c7ab75 0%, #ae8a4d 42%, #8c6531 100%)",
        boxShadow:
          "0 10px 26px rgba(88,64,28,0.28), inset 0 2px 3px rgba(255,255,255,0.24), inset 0 -4px 8px rgba(84,60,24,0.30)",
      }}
    >
      <div className="absolute inset-[6px] rounded-full border border-white/20" />

      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="white"
        aria-hidden="true"
      >
        <path d="M12 21s-6.716-4.35-9.192-8.104C.93 10.053 1.62 6.62 4.66 5.253c2.074-.933 4.223-.124 5.34 1.44 1.117-1.564 3.266-2.373 5.34-1.44 3.04 1.367 3.73 4.8 1.852 7.643C18.716 16.65 12 21 12 21Z" />
      </svg>
    </motion.button>
  );
}