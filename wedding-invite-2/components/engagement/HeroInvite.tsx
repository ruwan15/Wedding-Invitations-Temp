"use client";

import Image from "next/image";
import { kaushan } from "@/app/fonts";

export default function HeroInvite() {
  return (
    <section className="pt-[110px] pb-20 px-4 bg-[#eef5ef] flex justify-center">
      <div className="max-w-[600px] w-full border border-[#2f6b3b] p-[6px] shadow-xl">
        
        <div className="border border-[#2f6b3b] text-center px-6 py-10 bg-[#f7fbf7]">

          <div className="relative h-[250px] w-full mb-6">
            <Image
              src="/couple-cartoon.png"
              alt="Couple"
              fill
              className="object-contain opacity-70"
            />
          </div>

          <p className="text-[11px] tracking-[0.35em] text-[#2f6b3b] mb-4">
            ENGAGEMENT CELEBRATION
          </p>

          <h1 className="font-serif text-[44px] sm:text-[60px] tracking-[0.15em]">
            KASUN
          </h1>

          <div className={`${kaushan.className} text-3xl my-2 text-[#2f6b3b]`}>
            &
          </div>

          <h1 className="font-serif text-[44px] sm:text-[60px] tracking-[0.15em]">
            HIRUNI
          </h1>

          <div className="w-16 h-[2px] bg-[#2f6b3b] mx-auto my-6" />

          <p className="text-[11px] tracking-[0.3em] text-[#5c6a5f]">
            SATURDAY, MAY 09, 2026
          </p>

          <p className="mt-2 text-sm tracking-[0.25em] text-[#5c6a5f]">
            10:00 AM
          </p>

        </div>
      </div>
    </section>
  );
}