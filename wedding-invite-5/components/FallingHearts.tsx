"use client";

const hearts = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  left: `${Math.random() * 100}%`,
  size: `${Math.random() * 12 + 12}px`,
  duration: `${Math.random() * 5 + 7}s`,
  delay: `${Math.random() * 5}s`,
}));

export default function FallingHearts() {
  return (
    <div className="pointer-events-none fixed inset-0 z-20 overflow-hidden">
      {hearts.map((heart) => (
        <span
          key={heart.id}
          className="absolute -top-10 animate-heart-fall text-[#c78663]/70"
          style={{
            left: heart.left,
            fontSize: heart.size,
            animationDuration: heart.duration,
            animationDelay: heart.delay,
          }}
        >
          ♥
        </span>
      ))}
    </div>
  );
}