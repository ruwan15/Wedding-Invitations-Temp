"use client";

import { motion } from "motion/react";
import { EnvelopeShell } from "./Envelope/EnvelopeShell";
import { EnvelopeSeal } from "./Envelope/EnvelopeSeal";
import { EnvelopeLines } from "./Envelope/EnvelopeLines";
import { InviteCard } from "./Card/InviteCard";
import { easeSmooth } from "@/lib/motion-presets";
import { invitationContent } from "@/data/invitation-content";
import type { HeroPhase } from "@/hooks/useInvitationSequence";

type Props = {
  phase: HeroPhase;
  openInvitation: () => void;
  replay: () => void;
};

export function InvitationStage({
  phase,
  openInvitation,
  replay,
}: Props) {
  const isOpening = phase === "opening";
  const isRevealed = phase === "revealed";
  const isOpen = isOpening || isRevealed;

  return (
    <div className="mx-auto w-full max-w-[1500px] rounded-[36px] border border-[#e4d7ce] bg-[linear-gradient(90deg,#f5efe9_0%,#fbf9f7_42%,#f4f1ee_65%,#ecebea_100%)] shadow-[0_20px_60px_rgba(100,70,50,0.06)]">
      <div className="relative h-[78vh] min-h-[620px] overflow-hidden rounded-[36px] md:h-[86vh] md:min-h-[760px]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.55),transparent_32%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.2),rgba(255,255,255,0))]" />

        <EnvelopeLines />

        {!isOpen && (
          <div className="absolute left-1/2 top-10 z-30 -translate-x-1/2 text-[11px] uppercase tracking-[0.35em] text-[#b7a79b] md:text-[13px]">
            Click to open invitation
          </div>
        )}

        <motion.div
          initial={false}
          animate={{
            x: isOpen ? "-9%" : "0%",
          }}
          transition={{ duration: 1.05, ease: easeSmooth }}
          className="
            absolute left-1/2 top-1/2 z-20
            h-[420px] w-[290px]
            -translate-x-1/2 -translate-y-1/2
            md:h-[560px] md:w-[390px]
          "
        >
          <EnvelopeShell />
        </motion.div>

        <motion.div
          initial={false}
          animate={{
            opacity: isOpen ? 0 : 1,
            scale: isOpen ? 0.88 : 1,
          }}
          transition={{ duration: 0.28 }}
          className="
            absolute left-1/2 top-1/2 z-30
            -translate-x-[88%] -translate-y-[8%]
            md:-translate-x-[92%] md:-translate-y-[8%]
          "
        >
          <EnvelopeSeal onClick={openInvitation} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={
            isOpen
              ? {
                  opacity: 1,
                  x: 0,
                }
              : {
                  opacity: 0,
                  x: -30,
                }
          }
          transition={{ duration: 0.45, delay: 0.15 }}
          className="
            absolute left-1/2 top-1/2 z-10
            h-[420px] w-[290px]
            -translate-y-1/2 translate-x-[4%]
            md:h-[560px] md:w-[390px] md:translate-x-[2%]
          "
        >
          <InviteCard content={invitationContent} />
        </motion.div>

        {isRevealed && (
          <button
            type="button"
            onClick={replay}
            className="absolute bottom-6 left-1/2 z-30 -translate-x-1/2 rounded-full border border-[#cdb9a9] bg-white/70 px-4 py-2 text-[11px] uppercase tracking-[0.28em] text-[#9c7f6e] backdrop-blur md:bottom-8"
          >
            Reset
          </button>
        )}
      </div>
    </div>
  );
}