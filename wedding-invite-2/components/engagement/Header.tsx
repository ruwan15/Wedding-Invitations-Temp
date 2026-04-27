"use client";

import { useState } from "react";
import { kaushan } from "@/app/fonts";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full h-[70px] flex items-center justify-between px-6 sm:px-12 border-b border-[#dfe7df] bg-[#f4f8f4]/90 backdrop-blur-md z-50">
      
      {/* Logo */}
      <div className={`${kaushan.className} text-xl sm:text-2xl text-[#2f6b3b] font-bold`}>
        Dilki & Nimesh
      </div>

      {/* Desktop Menu */}
      <nav className="hidden sm:flex gap-10 text-[12px] tracking-[0.28em] font-bold text-[#4b5c4d]">
        <a href="#story">OUR STORY</a>
        <a href="#events">EVENTS</a>
        <a href="#reply">REPLY</a>
      </nav>

      {/* Mobile Kebab */}
      <button
        onClick={() => setOpen(!open)}
        className="sm:hidden flex flex-col justify-center items-center gap-[4px]"
      >
        <span className="w-5 h-[2px] bg-[#2f6b3b]" />
        <span className="w-5 h-[2px] bg-[#2f6b3b]" />
        <span className="w-5 h-[2px] bg-[#2f6b3b]" />
      </button>

      {/* Dropdown Menu */}
      {open && (
        <div className="absolute top-[70px] right-4 w-[200px] bg-white/95 backdrop-blur-md border border-[#dfe7df] shadow-xl rounded-lg py-4 flex flex-col items-center gap-4 sm:hidden">
          
          <a
            href="#story"
            onClick={() => setOpen(false)}
            className="text-[12px] tracking-[0.25em] font-semibold text-[#2f6b3b]"
          >
            OUR STORY
          </a>

          <a
            href="#events"
            onClick={() => setOpen(false)}
            className="text-[12px] tracking-[0.25em] font-semibold text-[#2f6b3b]"
          >
            EVENTS
          </a>

          <a
            href="#reply"
            onClick={() => setOpen(false)}
            className="text-[12px] tracking-[0.25em] font-semibold text-[#2f6b3b]"
          >
            REPLY
          </a>
        </div>
      )}
    </header>
  );
}