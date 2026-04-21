"use client";

import { motion } from "motion/react";
import { easeSmooth } from "@/lib/motion-presets";

type Props = {
  open: boolean;
};

export function EnvelopeFlap({ open }: Props) {
  return (
    <motion.div
      initial={false}
      animate={{
        rotateX: open ? 180 : 0,
        y: open ? "-2%" : "0%",
      }}
      transition={{ duration: 1, ease: easeSmooth }}
      style={{ transformStyle: "preserve-3d", transformOrigin: "top center" }}
      className="absolute inset-x-0 top-0 h-[52%] origin-top"
    >
      <div
        className="absolute inset-0"
        style={{
          clipPath: "polygon(0 0, 100% 0, 50% 100%)",
          background: "linear-gradient(180deg, #eccfbe 0%, #c89174 100%)",
        }}
      />
    </motion.div>
  );
}