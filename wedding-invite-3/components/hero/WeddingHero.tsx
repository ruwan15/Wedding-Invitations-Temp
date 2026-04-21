"use client";

import { motion } from "motion/react";
import InvitationSection from "./InvitationSection";
import CountdownSection from "./CountdownSection";
import VenueSection from "./VenueSection";
import EventDetailsSection from "./EventDetailsSection";
import MonogramDividerSection from "./MonogramDividerSection";
import BlessingsSection from "./BlessingsSection";
import RsvpSection from "./RsvpSection";

export default function WeddingHero() {
  return (
    <>
      <motion.section
        initial={{ opacity: 0, scale: 1.02 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="min-h-screen bg-[var(--bg-main)]"
      >
        <div className="grid min-h-screen grid-cols-1 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.9,
              delay: 0.15,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative min-h-[50vh] lg:min-h-screen"
          >
            <img
              src="/images/couple.jpg"
              alt="Wedding couple"
              className="h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.28),rgba(0,0,0,0.08),transparent)]" />

            <div className="absolute left-5 top-0 flex h-full items-center">
              <p className="rotate-180 text-[11px] uppercase tracking-[0.5em] text-white/70 [writing-mode:vertical-rl]">
                1st May Twenty Eighth · Two Thousand Twenty Six
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.9,
              delay: 0.22,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative flex min-h-[50vh] items-center bg-[var(--bg-main)] px-8 py-16 md:px-16 lg:min-h-screen lg:px-24"
          >
            <div className="w-full max-w-[620px]">
              <div className="mb-10 flex items-center gap-4">
                <div className="h-px w-14 bg-[var(--gold)]" />
                <p className="text-[11px] uppercase tracking-[0.45em] text-[var(--text-main)]/75">
                  The Union of Two Souls
                </p>
              </div>

              <h1 className="font-serif text-[64px] leading-[0.95] text-[var(--text-main)] md:text-[90px] xl:text-[112px]">
                Viraj
              </h1>

              <div className="my-2 font-serif text-[54px] leading-none text-[var(--gold)] md:text-[72px]">
                &amp;
              </div>

              <h2 className="font-serif text-[64px] leading-[0.95] text-[var(--text-main)] md:text-[90px] xl:text-[112px]">
                Sandu
              </h2>

              <div className="mt-14 flex items-end gap-5">
                <div className="font-serif text-[48px] leading-none text-[var(--gold)]">
                  28
                </div>

                <div>
                  <p className="text-[24px] font-medium uppercase tracking-[0.18em] text-[var(--text-main)]">
                    May
                  </p>
                  <p className="mt-1 text-[18px] text-[var(--text-muted)]">
                    2026
                  </p>
                </div>
              </div>

              <p className="mt-12 max-w-[500px] font-serif text-[22px] italic leading-[1.8] text-[var(--text-muted)]">
                Join us as we celebrate a love that was written in the stars.
              </p>
            </div>

            <div className="absolute right-5 top-10 hidden md:flex">
              <button
                type="button"
                className="flex h-14 w-14 items-center justify-center rounded-full border border-white/35 text-[var(--text-main)]/70"
              >
                🔊
              </button>
            </div>

            <div className="absolute bottom-10 right-6 hidden md:block">
              <p className="text-[10px] uppercase tracking-[0.45em] text-[var(--text-muted)] [writing-mode:vertical-rl]">
                Scroll
              </p>
            </div>
          </motion.div>
        </div>
      </motion.section>
      
      <CountdownSection />
      <InvitationSection />
            <VenueSection />
      <EventDetailsSection />
      <BlessingsSection />
      <RsvpSection />
                  <MonogramDividerSection />


    </>
  );
}