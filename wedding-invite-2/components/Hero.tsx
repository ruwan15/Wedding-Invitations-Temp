"use client";

import { useState } from "react";
import FallingPetals from "./FallingPetals";
import InvitationCard from "./InvitationCard";
import MusicButton from "./MusicButton";
import LoveQuoteSection from "./LoveQuoteSection";
import { changa, kaushan } from "@/app/fonts";
import FallingHearts from "./FallingHearts";
import EngagementSections from "./EngagementSections";

export default function Hero() {
  const [isOpened, setIsOpened] = useState(false);

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#f4eee3]">
      <FallingPetals />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(210,140,95,0.14),transparent_60%)]" />

      <section className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center">
        {!isOpened ? (
          <>
            <div className="mb-10">
              <h1
                className={`${kaushan.className} whitespace-nowrap text-[34px] tracking-[0.18em] text-[#c78663] sm:text-[52px] md:text-[68px]`}
              >
                Hashimi & Zerlin
              </h1>
              <p className="mt-3 text-xs font-semibold tracking-[0.4em] text-[#a65c3c] sm:text-sm">
                23 MAY 2026
              </p>
            </div>

            <InvitationCard onOpen={() => setIsOpened(true)} />
          </>
        ) : (
          <div className="relative w-full min-h-screen">
            {/* <FallingHearts /> */}
            <FallingPetals />

            <div className="relative z-10">
              <EngagementSections />
              <LoveQuoteSection />
            </div>
          </div>
        )}
      </section>

      <div className="fixed bottom-6 right-6 z-30">
        <MusicButton />
      </div>
    </main>
  );
}
