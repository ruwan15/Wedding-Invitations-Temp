"use client";

import { useState } from "react";
import FallingPetals from "./FallingPetals";
import InvitationCard from "./InvitationCard";
import MusicButton from "./MusicButton";
import OpenedHero from "./OpenedHero";
import LoveStorySection from "./LoveStorySection";
import WeddingCeremonySection from "./WeddingCeremonySection";
import CountdownSection from "./CountdownSection";
import GallerySection from "./GallerySection";
import VenueLocationSection from "../components/VenueLocationSection";
import RsvpSection from "./RsvpSection";
import BlessingsSection from "./BlessingsSection";
import WeddingClosingSection from "./WeddingClosingSection";

export default function Hero() {
  const [isOpened, setIsOpened] = useState(false);

  return (
    <main className="relative">
      {!isOpened ? (
        <section className="relative min-h-screen overflow-hidden bg-[#4d0016]">
          <div className="absolute inset-0 romantic-bg" />
          <div className="absolute inset-0 soft-light-overlay" />
          <FallingPetals />

          <div className="relative z-10 flex min-h-screen items-center justify-center px-6 text-center">
            <div>
              {/* <p className="mb-4 text-xs uppercase tracking-[0.35em] text-[#f3d9b1]">
                A Wedding Invitation
              </p>

              <p className="mb-8 text-sm tracking-[0.2em] text-[#f6dfc0]/80">
                Unveil the moment
              </p> */}

              <InvitationCard onFullyOpened={() => setIsOpened(true)} />
            </div>
          </div>

          <div className="absolute bottom-6 right-6 z-30">
            <MusicButton />
          </div>
        </section>
      ) : (
        <>
          <OpenedHero />
          <LoveStorySection />
          <WeddingCeremonySection />
          <CountdownSection />
        <GallerySection /> 
        <VenueLocationSection />
          <RsvpSection />
            <BlessingsSection />
                  <WeddingClosingSection />






          <div className="fixed bottom-6 right-6 z-50">
            <MusicButton />
          </div>
        </>
      )}
    </main>
  );
}