"use client";

import { motion } from "motion/react";
import { EnvelopeShell } from "./Envelope/EnvelopeShell";
import { EnvelopeSeal } from "./Envelope/EnvelopeSeal";
import { EnvelopeLines } from "./Envelope/EnvelopeLines";
import { InviteCard } from "./Card/InviteCard";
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
}: Props) {
  const isOpen = phase === "opening" || phase === "revealed";

  return (
    <div className="mx-auto w-full max-w-[1820px] rounded-[42px] border border-[#e7d7ca] bg-[#f4ede7] shadow-[0_18px_60px_rgba(95,68,44,0.06)]">
      <div className="relative h-[92vh] min-h-[760px] overflow-hidden rounded-[42px] md:h-[94vh] md:min-h-[860px]">
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#efe7df_0%,#f6f4f1_36%,#f3f1ef_64%,#ebe9e8_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_28%_22%,rgba(255,255,255,0.55),transparent_34%)]" />

        {!isOpen && (
          <div className="absolute left-1/2 top-5 z-40 -translate-x-1/2 text-[12px] uppercase tracking-[0.35em] text-[#bfaea0] md:top-6 md:text-[13px]">
            Click to open invitation
          </div>
        )}

        {/* background lines/circles */}
        <EnvelopeLines isOpen={isOpen} />

        {/* invitation card */}
        <motion.div
          initial={false}
          animate={{
            opacity: 1,
            x: isOpen ? 60 : 0,
          }}
          transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
          className="
            absolute left-1/2 top-1/2 z-10
            h-[560px] w-[350px]
            -translate-y-1/2
            md:h-[740px] md:w-[455px]
          "
          style={{
            marginLeft: "80px",
          }}
        >
          <InviteCard content={invitationContent} />
        </motion.div>

        {/* pale backing sheet behind cover */}
        <motion.div
          initial={false}
          animate={{
            x: isOpen ? -30 : 0,
            opacity: 1,
          }}
          transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
          className="
            absolute left-1/2 top-1/2 z-20
            h-[560px] w-[65px]
            -translate-y-1/2
            bg-white/35
            md:h-[740px] md:w-[78px]
          "
          style={{
            marginLeft: "12px",
          }}
        />

        {/* purple cover */}
        <motion.div
          initial={false}
          animate={{
            x: isOpen ? -82 : 0,
          }}
          transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
          className="
            absolute left-1/2 top-1/2 z-30
            h-[560px] w-[400px]
            -translate-y-1/2
            md:h-[740px] md:w-[510px]
          "
          style={{
            marginLeft: "-150px",
          }}
        >
          <EnvelopeShell />
        </motion.div>

        {/* decorative seal + stems only when closed */}
        {!isOpen && (
          <motion.div
            initial={{ opacity: 1 }}
            animate={{ opacity: isOpen ? 0 : 1 }}
            transition={{ duration: 0.2 }}
            className="
              absolute left-1/2 top-1/2 z-40
              -translate-y-1/2
            "
            style={{
              marginLeft: "-145px",
              marginTop: "18px",
            }}
          >
            <EnvelopeSeal onClick={openInvitation} />
          </motion.div>
        )}
      </div>
    </div>
  );
}