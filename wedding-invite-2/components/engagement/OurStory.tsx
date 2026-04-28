"use client";

import Image from "next/image";

export default function OurStory() {
  return (
    <section id="story" className="py-24 px-5 max-w-[1100px] mx-auto">
      <h2 className="text-center font-serif text-5xl sm:text-7xl mb-10">
        Our Story
      </h2>

      <div className="border-y border-[#e1e8e1] py-10 text-center text-2xl sm:text-4xl font-serif">
        Together with our families, we joyfully invite you to celebrate the
        beginning of our forever.
      </div>

      <div className="grid md:grid-cols-2 gap-14 mt-14 items-center">
        <div className="text-lg leading-relaxed text-[#2c3a2e]">
          <p>Our journey began in the most unexpected way,</p>
          <br />
          <p>but quickly turned into something truly beautiful.</p>
        </div>

        <div className="relative h-[360px]">
          <Image
            src="/story-1.jpg"
            alt=""
            width={220}
            height={300}
            className="absolute left-0 top-0 rounded-[28px] border-8 border-white shadow-xl"
          />
          <Image
            src="/story-2.jpg"
            alt=""
            width={260}
            height={330}
            className="absolute right-0 bottom-0 rounded-[28px] border-8 border-white shadow-xl"
          />
        </div>
      </div>
    </section>
  );
}
