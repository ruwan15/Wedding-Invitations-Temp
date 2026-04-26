"use client";

import Image from "next/image";
import { kaushan } from "@/app/fonts";

export default function EngagementSections() {
  return (
    <main className="bg-[#eef5ef] text-[#17251b]">
      <Header />

      <HeroInvite />

      <OurStory />

      <Countdown />

      <EventDetails />

      <Timeline />

      <RSVP />

      <Footer />
    </main>
  );
}

function Header() {
  return (
    <header className="fixed left-0 top-0 z-50 flex h-[64px] w-full items-center justify-between border-b border-[#d7e0d7] bg-[#f4faf5]/90 px-6 backdrop-blur-md sm:px-10">
      <div className={`${kaushan.className} text-xl text-[#2f6b3b] sm:text-2xl`}>
        kasun & Hiruni
      </div>

      <nav className="hidden items-center gap-10 text-xs font-bold tracking-[0.25em] text-[#334237] sm:flex">
        <a href="#story">OUR STORY</a>
        <a href="#events">EVENTS</a>
        <a href="#reply">REPLY</a>
      </nav>
    </header>
  );
}

function HeroInvite() {
  return (
    <section className="min-h-screen bg-[radial-gradient(circle_at_top_left,#c9dec7,transparent_40%),radial-gradient(circle_at_bottom_right,#b7d5bd,transparent_35%)] px-4 pb-20 pt-28">
      <div className="mx-auto max-w-[700px] border border-[#275b32] bg-[#f7fbf7]/80 p-3 shadow-2xl">
        <div className="border border-[#275b32] px-6 py-10 text-center sm:px-12">
          <div className="relative mx-auto mb-8 h-[240px] w-full overflow-hidden">
            <Image
              src="/couple-cartoon.png"
              alt="Couple"
              fill
              className="object-contain opacity-70"
            />
          </div>

          <p className="mb-4 text-xs font-semibold tracking-[0.35em] text-[#2f6b3b]">
            ENGAGEMENT CELEBRATION
          </p>

          <h1 className="font-serif text-[46px] tracking-[0.14em] sm:text-[64px]">
            KASUN
          </h1>

          <div className={`${kaushan.className} my-3 text-4xl text-[#2f6b3b]`}>
            &
          </div>

          <h1 className="font-serif text-[46px] tracking-[0.14em] sm:text-[64px]">
            HIRUNI
          </h1>

          <div className="mx-auto my-8 h-px w-20 bg-[#2f6b3b]" />

          <p className="text-xs tracking-[0.3em] text-[#667266]">
            SATURDAY, MAY 09, 2026
          </p>
          <p className="mt-2 text-sm tracking-[0.22em] text-[#667266]">
            10:00 AM
          </p>

          <p className={`${kaushan.className} mt-8 text-2xl text-[#2f6b3b]`}>
            Venue
          </p>
          <p className="mt-3 text-sm font-bold tracking-[0.2em]">
            HILTON COLOMBO
          </p>
        </div>
      </div>
    </section>
  );
}

function OurStory() {
  return (
    <section id="story" className="mx-auto max-w-[1050px] px-5 py-24">
      <div className="text-center">
        <p className="text-xs font-bold tracking-[0.35em] text-[#2f6b3b]">
          THE BEGINNING
        </p>
        <h2 className="mt-4 font-serif text-5xl sm:text-7xl">Our Story</h2>
        <div className={`${kaushan.className} mt-4 text-3xl text-[#5f8a63]`}>
          &
        </div>
      </div>

      <div className="my-20 border-y border-[#d7e0d7] py-10 text-center font-serif text-2xl leading-relaxed sm:text-4xl">
        Together with their families, we invite you to celebrate our joyful
        union.
      </div>

      <div className="grid items-center gap-12 md:grid-cols-2">
        <p className="font-serif text-xl leading-loose text-[#263528] sm:text-2xl">
          We met in an unexpected way, and it turned into the most beautiful
          chapter of our lives.
          <br />
          <br />
          Now, we are excited to start our journey together forever.
        </p>

        <div className="relative h-[360px]">
          <Image
            src="/story-1.jpg"
            alt="Story"
            width={230}
            height={310}
            className="absolute left-4 top-0 rounded-[28px] border-8 border-white object-cover shadow-2xl"
          />
          <Image
            src="/story-2.jpg"
            alt="Story"
            width={260}
            height={330}
            className="absolute bottom-0 right-0 rounded-[28px] border-8 border-white object-cover shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
}

function Countdown() {
  return (
    <section className="bg-[#102018] px-5 py-24 text-center text-[#b7c99d]">
      <p className="text-xs font-bold tracking-[0.5em]">
        COUNTING DOWN TO THE BIG DAY
      </p>

      <div className="mt-12 flex flex-wrap items-center justify-center gap-5 sm:gap-8">
        {[
          ["12", "DAYS"],
          ["16", "HOURS"],
          ["05", "MINUTES"],
          ["38", "SECONDS"],
        ].map(([num, label], i) => (
          <div key={label} className="flex items-center gap-5 sm:gap-8">
            <div className="rounded-2xl border border-white/15 bg-white/5 px-8 py-7 shadow-xl">
              <div className="text-5xl font-black sm:text-7xl">{num}</div>
              <div className="mt-3 text-[10px] tracking-[0.35em]">{label}</div>
            </div>
            {i < 3 && <span className="hidden text-4xl opacity-30 sm:block">:</span>}
          </div>
        ))}
      </div>
    </section>
  );
}

function EventDetails() {
  return (
    <section id="events" className="px-5 py-24">
      <div className="mx-auto mb-24 flex h-[250px] max-w-[1100px] items-center justify-center overflow-hidden rounded-[32px] bg-black/20 shadow-2xl">
        <Image
          src="/event-cover.jpg"
          alt="Event Details"
          width={1100}
          height={350}
          className="h-full w-full object-cover grayscale"
        />
        <div className="absolute text-center text-white">
          <p className="text-xs tracking-[0.4em]">MARK YOUR CALENDAR</p>
          <h2 className="mt-4 font-serif text-5xl sm:text-7xl">Event Details</h2>
        </div>
      </div>

      <EventCard />
    </section>
  );
}

function EventCard() {
  return (
    <div className="mx-auto max-w-[520px] border border-[#275b32] p-3">
      <div className="border border-[#275b32] px-6 py-16 text-center">
        <div className="text-4xl">❀</div>
        <h3 className="mt-8 font-serif text-4xl sm:text-5xl">
          Wedding Ceremony
        </h3>
        <div className="mx-auto my-8 h-px w-20 bg-[#2f6b3b]" />
        <p className={`${kaushan.className} text-2xl text-[#2f6b3b]`}>
          10:00 AM
        </p>
        <p className="mt-8 text-sm font-bold tracking-[0.2em]">
          HILTON COLOMBO
        </p>
        <p className="mt-4 text-lg leading-relaxed text-[#5d6a5f]">
          2 Sir Chittampalam A Gardiner, Mawatha,
          <br />
          Colombo, 00200, Sri Lanka
        </p>
        <p className={`${kaushan.className} mt-8 text-xl text-[#5d6a5f]`}>
          Dress Code: Formal
        </p>

        <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:justify-center">
          <button className="bg-[#17251b] px-8 py-4 text-xs font-bold tracking-wider text-white shadow-xl">
            GOOGLE MAPS
          </button>
          <button className="border border-[#17251b] px-8 py-4 text-xs font-bold tracking-wider">
            ADD TO CALENDAR
          </button>
        </div>
      </div>
    </div>
  );
}

function Timeline() {
  const items = [
    ["04:00 PM", "The Ceremony", "Exchange of vows at the main altar", "💍"],
    ["05:30 PM", "Cocktail Hour", "Drinks and appetizers on the lawn", "🍸"],
    ["07:00 PM", "Grand Dinner", "A gourmet feast followed by toasts", "🍽️"],
    ["09:00 PM", "The Party", "Dancing and celebration all night long", "💃"],
  ];

  return (
    <section className="px-5 py-24">
      <div className="text-center">
        <p className="text-xs font-bold tracking-[0.45em] text-[#2f6b3b]">
          THE BIG DAY
        </p>
        <h2 className="mt-5 font-serif text-5xl sm:text-7xl">
          Engagement Timeline
        </h2>
        <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-[#a9bca6]" />
      </div>

      <div className="relative mx-auto mt-24 max-w-[900px]">
        <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-[#cbd8ca] md:block" />

        <div className="space-y-16">
          {items.map(([time, title, desc, icon], i) => (
            <div
              key={title}
              className={`relative flex flex-col md:flex-row ${
                i % 2 === 0 ? "md:justify-start" : "md:justify-end"
              }`}
            >
              <div className="hidden absolute left-1/2 top-8 z-10 h-14 w-14 -translate-x-1/2 items-center justify-center rounded-full bg-white shadow-xl md:flex">
                {icon}
              </div>

              <div className="w-full rounded-2xl bg-white px-8 py-8 shadow-xl md:w-[42%]">
                <p className="text-xs font-black tracking-[0.25em] text-[#0b641f]">
                  {time}
                </p>
                <h3 className="mt-4 font-serif text-3xl">{title}</h3>
                <p className={`${kaushan.className} mt-3 text-xl text-[#5d6a5f]`}>
                  {desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function RSVP() {
  return (
    <section id="reply" className="px-5 py-24">
      <div className="mx-auto max-w-[720px] border border-[#c5d3c2] px-6 py-14 text-center sm:px-20">
        <p className="text-xs tracking-[0.4em] text-[#2f6b3b]">
          WE HOPE TO SEE YOU
        </p>
        <h2 className="mt-5 font-serif text-5xl sm:text-6xl">Please Confirm</h2>
        <div className={`${kaushan.className} my-5 text-3xl text-[#5f8a63]`}>
          &
        </div>
        <p className="text-[#657063]">
          Kindly respond by <b className="text-[#2f6b3b]">December 1, 2026</b>
        </p>

        <form className="mt-12 text-left">
          <label className="text-xs font-bold tracking-[0.2em]">
            WILL YOU BE ATTENDING? *
          </label>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <button type="button" className="border border-[#c5d3c2] py-4 font-serif text-lg">
              Joyfully Accept 🎉
            </button>
            <button type="button" className="border border-[#c5d3c2] py-4 font-serif text-lg">
              Regretfully Decline
            </button>
          </div>

          <label className="mt-8 block text-xs font-bold tracking-[0.2em]">
            FULL NAME
          </label>
          <input className="mt-3 w-full border border-[#c5d3c2] bg-transparent px-4 py-4 font-serif italic" placeholder="e.g. Kasun Perera" />

          <label className="mt-8 block text-xs font-bold tracking-[0.2em]">
            PHONE NUMBER
          </label>
          <input className="mt-3 w-full border border-[#c5d3c2] bg-transparent px-4 py-4 font-serif italic" placeholder="e.g. 071 234 5678" />

          <label className="mt-8 block text-xs font-bold tracking-[0.2em]">
            MESSAGE FOR THE COUPLE (OPTIONAL)
          </label>
          <textarea className="mt-3 h-32 w-full border border-[#c5d3c2] bg-transparent px-4 py-4 font-serif italic" placeholder="Write your wishes here..." />

          <button className="mt-10 w-full bg-[#2d6427] py-5 text-sm font-black tracking-wide text-white">
            CONFIRM VIA WHATSAPP
          </button>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#102018] px-5 py-24 text-center text-[#99aa7d]">
      <div className={`${kaushan.className} text-4xl`}>
        kasun & Hiruni
      </div>
      <p className="mt-6 text-xs tracking-[0.4em]">MAY 09, 2026</p>
      <div className="mx-auto my-10 h-px w-14 bg-[#53664f]" />
      <p className="text-xs tracking-[0.45em]">
        HANDCRAFTED WITH LOVE — © 2026 KODEX
      </p>
    </footer>
  );
}