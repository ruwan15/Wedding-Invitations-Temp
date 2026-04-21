"use client";

import { useState } from "react";

export type HeroPhase = "closed" | "opening" | "revealed";

export function useInvitationSequence() {
  const [phase, setPhase] = useState<HeroPhase>("closed");

  const openInvitation = () => {
    if (phase !== "closed") return;

    setPhase("opening");

    setTimeout(() => {
      setPhase("revealed");
    }, 1100);
  };

  const replay = () => {
    setPhase("closed");
  };

  return { phase, setPhase, openInvitation, replay };
}