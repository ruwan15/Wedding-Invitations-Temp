"use client";

import FlipCard from "./FlipCard";

function CardShell({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`relative h-full w-full overflow-hidden rounded-[2rem] border border-white/40 bg-[#f8f1e7]/95 shadow-[0_18px_45px_rgba(126,92,68,0.16)] ${className}`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.42),_transparent_36%)]" />
      <div className="absolute inset-[10px] rounded-[1.5rem] border border-[#e9dbc9]" />
      <div className="relative z-10 h-full w-full">{children}</div>
    </div>
  );
}

export default function FlipCardsSection() {
  return (
    <div className="relative z-10 mt-16 w-full max-w-[1500px] pb-12 sm:mt-20 md:mt-24">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8">
        <FlipCard
          className="h-[300px] md:col-span-3"
          front={
            <CardShell>
              <div className="flex h-full flex-col items-center justify-center px-8 text-center text-[#c97a54]">
                <p className="font-serif text-[1.8rem] italic">
                  Our Wedding Date
                </p>
                <div className="mt-8 w-full max-w-[180px] border-t border-[#ead9ca] pt-6">
                  <p className="text-xs font-semibold tracking-[0.35em] text-[#8e95a5]">
                    SATURDAY
                  </p>
                  <p className="mt-5 font-serif text-[4.6rem] leading-none">
                    23
                  </p>
                  <p className="mt-4 font-serif text-[2rem] tracking-[0.2em] text-[#6f675f]">
                    MAY
                  </p>
                </div>
                <p className="mt-8 text-[11px] font-semibold tracking-[0.4em] text-[#d8b5a0]">
                  TWENTY TWENTY SIX
                </p>
              </div>
            </CardShell>
          }
          back={
            <CardShell>
              <div className="flex h-full flex-col items-center justify-center px-8 text-center text-[#7c5c4c]">
                <p className="font-serif text-[2rem] italic text-[#c97a54]">
                  Wedding Date
                </p>
                <p className="mt-6 text-xs tracking-[0.34em] text-[#b39a89]">
                  SATURDAY
                </p>
                <p className="mt-4 font-serif text-[4.8rem] leading-none text-[#c97a54]">
                  23
                </p>
                <p className="mt-4 font-serif text-[2rem] tracking-[0.18em]">
                  MAY
                </p>
                <p className="mt-8 max-w-[220px] text-sm leading-6 text-[#aa8d79]">
                  Our wedding day begins with love, warmth, and celebration.
                </p>
              </div>
            </CardShell>
          }
        />

        <FlipCard
          className="h-[300px] md:col-span-6"
          front={
            <CardShell>
              <div className="flex h-full flex-col items-center justify-center px-8 text-center">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#ddbca6] text-[#cb7a56]">
                  ✓
                </div>
                <h3 className="mt-5 font-serif text-[3rem] text-[#cb7a56]">
                  RSVP
                </h3>
                <p className="mt-3 text-sm font-semibold tracking-[0.24em] text-[#9d9faf]">
                  PLEASE LET US KNOW BY
                </p>
                <p className="mt-1 text-sm font-semibold tracking-[0.24em] text-[#9d9faf]">
                  MAY 1ST, 2026
                </p>
                <div className="mt-8 grid w-full max-w-[640px] grid-cols-2 gap-4">
                  <div className="rounded-full bg-[#cb7a56] py-3 text-sm font-bold tracking-[0.18em] text-white">
                    ATTENDING
                  </div>
                  <div className="rounded-full border border-[#e9dbc9] bg-white/60 py-3 text-sm font-bold tracking-[0.18em] text-[#5f6170]">
                    NOT ATTENDING
                  </div>
                  <div className="rounded-full bg-[#cb7a56]/85 py-3 text-sm font-bold tracking-[0.18em] text-white">
                    INDIVIDUAL
                  </div>
                  <div className="rounded-full border border-[#e9dbc9] bg-white/60 py-3 text-sm font-bold tracking-[0.18em] text-[#cb7a56]">
                    FAMILY
                  </div>
                </div>
              </div>
            </CardShell>
          }
          back={
            <CardShell>
              <div className="flex h-full flex-col justify-center px-10 text-[#7c5c4c]">
                <h3 className="text-center font-serif text-[2.8rem] text-[#cb7a56]">
                  RSVP Details
                </h3>
                <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
                  <input
                    className="rounded-2xl border border-[#e5d7c7] bg-white/70 px-4 py-3 outline-none"
                    placeholder="Your name"
                  />
                  <input
                    className="rounded-2xl border border-[#e5d7c7] bg-white/70 px-4 py-3 outline-none"
                    placeholder="Phone number"
                  />
                  <select className="rounded-2xl border border-[#e5d7c7] bg-white/70 px-4 py-3 outline-none">
                    <option>Attending</option>
                    <option>Not Attending</option>
                  </select>
                  <select className="rounded-2xl border border-[#e5d7c7] bg-white/70 px-4 py-3 outline-none">
                    <option>Individual</option>
                    <option>Family</option>
                  </select>
                </div>
                <button className="mx-auto mt-8 rounded-full bg-[#cb7a56] px-8 py-3 text-sm font-bold tracking-[0.18em] text-white shadow-[0_12px_26px_rgba(183,116,80,0.24)]">
                  SUBMIT RSVP
                </button>
              </div>
            </CardShell>
          }
        />

        <FlipCard
          className="h-[300px] md:col-span-3"
          front={
            <CardShell className="bg-white/90">
              <div className="flex h-full items-center justify-center">
                <div className="flex h-[220px] w-[220px] items-center justify-center rounded-full bg-[#cb7a56] text-center text-white shadow-[0_18px_40px_rgba(183,116,80,0.26)]">
                  <div>
                    <p className="font-serif text-lg italic opacity-90">
                      Curious?
                    </p>
                    <p className="mt-2 font-serif text-[3rem] tracking-[0.08em]">
                      FAQS
                    </p>
                    <p className="mt-3 text-3xl">?</p>
                  </div>
                </div>
              </div>
            </CardShell>
          }
          back={
            <CardShell>
              <div className="flex h-full flex-col justify-center px-8 text-center text-[#7c5c4c]">
                <h3 className="font-serif text-[2.6rem] text-[#cb7a56]">
                  FAQs
                </h3>
                <div className="mt-6 space-y-4 text-sm leading-6 text-[#a38673]">
                  <p>
                    <span className="font-semibold text-[#7c5c4c]">
                      Dress code:
                    </span>{" "}
                    Elegant formal.
                  </p>
                  <p>
                    <span className="font-semibold text-[#7c5c4c]">
                      Parking:
                    </span>{" "}
                    Available at the venue.
                  </p>
                  <p>
                    <span className="font-semibold text-[#7c5c4c]">
                      Arrival:
                    </span>{" "}
                    Please arrive 20 minutes early.
                  </p>
                </div>
              </div>
            </CardShell>
          }
        />

        <FlipCard
          className="h-[340px] md:col-span-6"
          front={
            <CardShell className="overflow-hidden">
              <div className="relative h-full w-full">
                <img
                  src="/images/venue.jpg"
                  alt="Venue"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-black/12" />
                <div className="absolute inset-y-10 left-[38%] right-10 rounded-[2rem] bg-white/82 p-8 shadow-[0_16px_34px_rgba(114,88,68,0.16)] backdrop-blur-sm">
                  <p className="text-sm tracking-[0.34em] text-[#d4b29d]">
                    THE LOCATION
                  </p>
                  <h3 className="mt-4 font-serif text-[3.4rem] leading-tight text-[#cb7a56]">
                    Waters Edge
                    <br />
                    Grand Ballroom
                  </h3>
                  <button className="mt-8 rounded-full bg-[#cb7a56] px-7 py-3 text-sm font-bold tracking-[0.16em] text-white">
                    VIEW MAP
                  </button>
                </div>
                <div className="absolute bottom-8 left-8 rounded-full bg-white/90 px-5 py-3 text-sm font-bold tracking-[0.24em] text-[#d09b82] shadow-[0_10px_24px_rgba(117,88,65,0.18)]">
                  WATERS EDGE
                </div>
              </div>
            </CardShell>
          }
          back={
            <CardShell>
              <div className="flex h-full flex-col items-center justify-center px-10 text-center text-[#7c5c4c]">
                <h3 className="font-serif text-[3rem] text-[#cb7a56]">
                  Venue Details
                </h3>
                <p className="mt-5 max-w-[480px] text-lg leading-8 text-[#a38673]">
                  Waters Edge Grand Ballroom offers an elegant indoor setting
                  with spacious seating, easy parking, and a beautiful
                  waterfront atmosphere.
                </p>
                <button className="mt-8 rounded-full bg-[#cb7a56] px-8 py-3 text-sm font-bold tracking-[0.18em] text-white">
                  OPEN MAP
                </button>
              </div>
            </CardShell>
          }
        />

        <FlipCard
          className="h-[340px] md:col-span-6"
          front={
            <CardShell className="overflow-hidden bg-black">
              <div className="relative h-full w-full">
                <img
                  src="/images/ceremony-couple.jpg"
                  alt="Event Timeline"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white">
                  <p className="font-serif text-[4rem] italic drop-shadow-lg">
                    Event Timeline
                  </p>
                  <p className="mt-2 text-4xl">...</p>
                </div>
              </div>
            </CardShell>
          }
          back={
            <CardShell>
              <div className="flex h-full flex-col justify-center px-10 text-[#7c5c4c]">
                <h3 className="text-center font-serif text-[2.8rem] text-[#cb7a56]">
                  Event Timeline
                </h3>
                <div className="mx-auto mt-8 w-full max-w-[420px] space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="w-24 text-right text-sm font-bold tracking-[0.18em] text-[#cb7a56]">
                      6:30 PM
                    </div>
                    <div className="mt-1 h-3 w-3 rounded-full bg-[#cb7a56]" />
                    <div className="text-sm text-[#a38673]">
                      Guest arrival and welcome drinks
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-24 text-right text-sm font-bold tracking-[0.18em] text-[#cb7a56]">
                      7:15 PM
                    </div>
                    <div className="mt-1 h-3 w-3 rounded-full bg-[#cb7a56]" />
                    <div className="text-sm text-[#a38673]">
                      Ceremony begins
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-24 text-right text-sm font-bold tracking-[0.18em] text-[#cb7a56]">
                      8:00 PM
                    </div>
                    <div className="mt-1 h-3 w-3 rounded-full bg-[#cb7a56]" />
                    <div className="text-sm text-[#a38673]">
                      Dinner and celebration
                    </div>
                  </div>
                </div>
              </div>
            </CardShell>
          }
        />
      </div>
    </div>
  );
}