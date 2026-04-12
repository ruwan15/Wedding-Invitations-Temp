"use client";

import { useEffect, useState } from "react";

type Petal = {
  id: number;
  left: string;
  delay: string;
  duration: string;
  size: number;
};

export default function FallingPetals() {
  const [mounted, setMounted] = useState(false);
  const [petals, setPetals] = useState<Petal[]>([]);

  useEffect(() => {
    setMounted(true);

    const generatedPetals = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 10}s`,
      duration: `${10 + Math.random() * 10}s`,
      size: 10 + Math.random() * 20,
    }));

    setPetals(generatedPetals);
  }, []);

  if (!mounted) return null;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {petals.map((petal) => (
        <span
          key={petal.id}
          className="petal absolute top-[-10%] block rounded-full bg-pink-200/80"
          style={{
            left: petal.left,
            animationDelay: petal.delay,
            animationDuration: petal.duration,
            width: `${petal.size}px`,
            height: `${petal.size * 0.6}px`,
          }}
        />
      ))}
    </div>
  );
}