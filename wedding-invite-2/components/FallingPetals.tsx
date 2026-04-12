"use client";

import { useEffect, useState } from "react";

type Petal = {
  id: number;
  left: string;
  top: string;
  delay: string;
  duration: string;
  size: number;
  opacity: number;
};

export default function FallingPetals() {
  const [petals, setPetals] = useState<Petal[]>([]);

  useEffect(() => {
    const generated = Array.from({ length: 18 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      delay: `${Math.random() * 8}s`,
      duration: `${12 + Math.random() * 8}s`,
      size: 8 + Math.random() * 18,
      opacity: 0.12 + Math.random() * 0.18,
    }));

    setPetals(generated);
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {petals.map((petal) => (
        <span
          key={petal.id}
          className="absolute rounded-full bg-[#d89a79] blur-[1px] animate-float"
          style={{
            left: petal.left,
            top: petal.top,
            width: `${petal.size}px`,
            height: `${petal.size * 0.7}px`,
            opacity: petal.opacity,
            animationDelay: petal.delay,
            animationDuration: petal.duration,
          }}
        />
      ))}
    </div>
  );
}