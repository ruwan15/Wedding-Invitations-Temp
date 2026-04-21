"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import HeartIntro from "@/components/intro/HeartIntro";
import EnvelopeScene from "@/components/envelope/EnvelopeScene";
import WeddingHero from "@/components/hero/WeddingHero";

type ScreenState = "intro" | "envelope" | "hero";

export default function HomePage() {
  const [screen, setScreen] = useState<ScreenState>("intro");

  useEffect(() => {
    const timer = setTimeout(() => {
      setScreen("envelope");
    }, 2600);

    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="min-h-screen overflow-hidden bg-[var(--bg-main)] text-[var(--text-main)]">
      <AnimatePresence mode="wait">
        {screen === "intro" && (
          <motion.div
            key="intro"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <HeartIntro />
          </motion.div>
        )}

        {screen === "envelope" && (
          <motion.div
            key="envelope"
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.6 }}
          >
            <EnvelopeScene
              onFinishedOpening={() => {
                setTimeout(() => {
                  setScreen("hero");
                }, 2000);
              }}
            />
          </motion.div>
        )}

        {screen === "hero" && (
          <motion.div
            key="hero"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7 }}
          >
            <WeddingHero />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}