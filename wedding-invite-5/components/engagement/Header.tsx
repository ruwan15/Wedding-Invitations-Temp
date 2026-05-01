"use client";

import { useState } from "react";
import { kaushan } from "@/app/fonts";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full h-[70px] flex items-center justify-between px-6 sm:px-12 border-b border-[#e8d8b5] bg-white/80 backdrop-blur-md z-50">
      
<div
  className={`${kaushan.className} text-xl sm:text-2xl font-bold bg-gradient-to-r from-[#5a0a0a] via-[#8b1e1e] to-[#d4a324] bg-clip-text text-transparent`}
>
  Dilki & Nimesh
</div>

      {/* Desktop Menu */}
      <nav className="hidden sm:flex gap-10 text-[12px] tracking-[0.28em] font-semibold text-[#5a0a0a]">
        <a href="#story" className="hover:text-[#d4a324] transition">
          OUR STORY
        </a>
        <a href="#events" className="hover:text-[#d4a324] transition">
          EVENTS
        </a>
        <a href="#reply" className="hover:text-[#d4a324] transition">
          REPLY
        </a>
      </nav>

      {/* Mobile Kebab */}
      <button
        onClick={() => setOpen(!open)}
        className="sm:hidden flex flex-col justify-center items-center gap-[4px]"
      >
        <span className="w-5 h-[2px] bg-[#5a0a0a]" />
        <span className="w-5 h-[2px] bg-[#5a0a0a]" />
        <span className="w-5 h-[2px] bg-[#5a0a0a]" />
      </button>

      {/* Dropdown Menu */}
      {open && (
        <div className="absolute top-[70px] right-4 w-[200px] bg-white/95 backdrop-blur-md border border-[#e8d8b5] shadow-xl rounded-lg py-4 flex flex-col items-center gap-4 sm:hidden">
          
          <a
            href="#story"
            onClick={() => setOpen(false)}
            className="text-[12px] tracking-[0.25em] font-semibold text-[#5a0a0a] hover:text-[#d4a324]"
          >
            OUR STORY
          </a>

          <a
            href="#events"
            onClick={() => setOpen(false)}
            className="text-[12px] tracking-[0.25em] font-semibold text-[#5a0a0a] hover:text-[#d4a324]"
          >
            EVENTS
          </a>

          <a
            href="#reply"
            onClick={() => setOpen(false)}
            className="text-[12px] tracking-[0.25em] font-semibold text-[#5a0a0a] hover:text-[#d4a324]"
          >
            REPLY
          </a>
        </div>
      )}
    </header>
  );
}