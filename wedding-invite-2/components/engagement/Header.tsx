"use client";

import { kaushan } from "@/app/fonts";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 w-full h-[70px] flex items-center justify-between px-6 sm:px-12 border-b border-[#dfe7df] bg-[#f4f8f4]/90 backdrop-blur-md z-50">
      
      <div className={`${kaushan.className} text-xl sm:text-2xl text-[#2f6b3b]`}>
        kasun & Hiruni
      </div>

      <nav className="hidden sm:flex gap-10 text-[12px] tracking-[0.28em] font-semibold text-[#4b5c4d]">
        <a href="#story">OUR STORY</a>
        <a href="#events">EVENTS</a>
        <a href="#reply">REPLY</a>
      </nav>
    </header>
  );
}