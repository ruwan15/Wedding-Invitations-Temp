"use client";

import Image from "next/image";
import { kaushan } from "@/app/fonts";
import { playfair } from "@/app/fonts";
import { inter } from "@/app/fonts";

export default function HeroInvite() {
  return (
    <section className="pt-[110px] pb-20 flex justify-center px-4 bg-[url('/bg-outdoor.jpg')] bg-cover bg-center bg-no-repeat">
      {/* ✅ Background fade layer */}
      <div className="absolute inset-0 "></div>

      {/* ✅ Your content stays sharp */}
      <div className="relative z-10 w-full flex justify-center">
        <div className="max-w-[600px] w-full p-[6px] shadow-xl bg-[#f6f3eb] rounded-[6px]">
          <div className="border border-[#d4af37] rounded-[4px] p-[4px]">
            <div className="border border-[#d4af37]/70 rounded-[2px]">
              <div
                className="border border-[#d4af37]/90 text-center px-6 py-10 
bg-[url('/bg-invite.jpg')] bg-cover bg-center bg-no-repeat"
              >
                <p
                  className={`${kaushan.className} text-[15px] font-semibold tracking-[0.1em] text-[#5a0a0a]`}
                >
                  <span className="text-[22px] font-bold tracking-[0.15em] text-[#5a0a0a]">
                    WEDDING{" "}
                  </span>
                  INVITATION
                </p>
                <div className="relative h-[250px] w-full mb-6">
                  <Image
                    src="/couple-cartoons.png"
                    alt="Couple"
                    fill
                    className="object-contain"
                  />
                </div>

<h1
  className={`${playfair.className} text-[24px] sm:text-[40px] tracking-[0.12em] flex items-center justify-center gap-2 text-[#5a0a0a]`}
>
  <span>DILKI</span>

  <span
    className={`${kaushan.className} text-3xl text-[#5a0a0a]`}
  >
    &
  </span>

  <span>NIMESH</span>
</h1>
                <p className={`${inter.className} font-regular italic mb-1`}>
                  Together with their parents
                </p>
                <p className={`${inter.className} font-regular italic mb-1`}>
                  invite you
                </p>
                <p className={`${inter.className} font-regular italic mb-1`}>
                  to celebrate their wedding ceremony
                </p>
                <p className={`${inter.className} font-regular italic mb-1`}>
                  on <span className="font-bold">26th of August, 2025</span>
                </p>
                <p className={`${inter.className} font-regular italic mb-1`}>
                  at{" "}
                  <span className="font-bold">
                    Manora Heritage, Dambadeniya
                  </span>
                </p>
                <p className={`${inter.className} font-regular italic mb-1`}>
                  Poruwa ceremony at <span className="font-bold">10.17 am</span>
                </p>

                <div className="w-16 h-[2px] bg-[#2f6b3b] mx-auto my-6" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
