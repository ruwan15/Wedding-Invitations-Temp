"use client";

import EnvelopeCard from "./EnvelopeCard";
import BackgroundOrnaments from "@/components/shared/BackgroundOrnaments";

type EnvelopeSceneProps = {
  onFinishedOpening: () => void;
};

export default function EnvelopeScene({
  onFinishedOpening,
}: EnvelopeSceneProps) {
  return (
    <section className="relative flex min-h-screen items-center justify-center bg-[var(--bg-main)] px-4 py-10 md:px-8">
      <BackgroundOrnaments />

      <div className="relative z-10 mx-auto flex w-full max-w-[1200px] flex-col items-center text-center">
        <p className="mb-4 text-[12px] uppercase tracking-[0.48em] text-[var(--gold)] md:text-[13px]">
          Wedding Invitation
        </p>

        <h1 className="font-serif text-[42px] leading-tight text-[var(--text-main)] md:text-[92px]">
          A Sealed Letter of Love
        </h1>

        <p className="mt-4 font-serif text-[18px] italic text-[var(--text-muted)] md:text-[22px]">
          Open the wax seal to reveal your exclusive invitation.
        </p>

        <div className="mt-10 w-full md:mt-12">
          <EnvelopeCard onOpenedFully={onFinishedOpening} />
        </div>
      </div>
    </section>
  );
}