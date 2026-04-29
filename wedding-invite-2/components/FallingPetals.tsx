"use client";

import { useEffect, useState } from "react";

type Item = {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
};

export default function FallingPetals() {
  const [items, setItems] = useState<Item[]>([]);

  useEffect(() => {
    const generated = Array.from({ length: 25 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: Math.random() * 10 + 12,
      duration: Math.random() * 6 + 6,
      delay: Math.random() * 5,
    }));

    setItems(generated);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-990 overflow-hidden">
      {items.map((item) => (
        <span
          key={item.id}
          className="absolute text-red-500/80"
          style={{
            left: `${item.left}%`,
            fontSize: `${item.size}px`,
            animation: `fall ${item.duration}s linear infinite`,
            animationDelay: `${item.delay}s`,
          }}
        >
          ♥️
        </span>
      ))}

      <style jsx>{`
        @keyframes fall {
          0% {
            transform: translateY(-10vh) translateX(0);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          100% {
            transform: translateY(110vh) translateX(30px);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}