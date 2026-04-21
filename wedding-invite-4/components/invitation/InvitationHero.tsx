"use client";

import { AnimatePresence, motion } from "motion/react";
import { InvitationStage } from "./InvitationStage";
import { CoupleIntro } from "./Sections/CoupleIntro";
import { EventDetails } from "./Sections/EventDetails";
import { CountdownSection } from "./Sections/CountdownSection";
import { StorySection } from "./Sections/StorySection";
import { GallerySection } from "./Sections/GallerySection";
import { RSVPSection } from "./Sections/RSVPSection";
import { useInvitationSequence } from "@/hooks/useInvitationSequence";
import { fadeUp, sectionStagger } from "@/lib/motion-presets";
import { invitationContent } from "@/data/invitation-content";

export function InvitationHero() {
  const { phase, openInvitation, replay } = useInvitationSequence();

  return (
    <section className="min-h-screen overflow-hidden bg-[#f3ece6]">
      <div className="mx-auto max-w-[1600px] px-4 py-6 md:px-8 md:py-10">
        <InvitationStage
          phase={phase}
          openInvitation={openInvitation}
          replay={replay}
        />

        <AnimatePresence>
          {phase === "revealed" && (
            <motion.div
              key="content"
              variants={sectionStagger}
              initial="initial"
              animate="animate"
              exit={{ opacity: 0, y: 20 }}
              className="mx-auto mt-10 flex max-w-6xl flex-col gap-6 md:mt-14 md:gap-8"
            >
              <motion.div variants={fadeUp}>
                <CoupleIntro content={invitationContent} />
              </motion.div>

              <motion.div variants={fadeUp}>
                <EventDetails content={invitationContent} />
              </motion.div>

              <motion.div variants={fadeUp}>
                <CountdownSection targetDate={invitationContent.event.isoDate} />
              </motion.div>

              <motion.div variants={fadeUp}>
                <StorySection content={invitationContent.story} />
              </motion.div>

              <motion.div variants={fadeUp}>
                <GallerySection images={invitationContent.gallery} />
              </motion.div>

              <motion.div variants={fadeUp}>
                <RSVPSection content={invitationContent.rsvp} />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}