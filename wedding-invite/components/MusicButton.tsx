"use client";

import { useState } from "react";

export default function MusicButton() {
  const [playing, setPlaying] = useState(false);

  return (
    <button
      onClick={() => setPlaying(!playing)}
      className="flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-sm shadow-lg backdrop-blur"
    >
      🎵 {playing ? "Pause Music" : "Play Music"}
    </button>
  );
}