import Image from "next/image";
import EventPlans from "../EventPlans";

export default function EventDetails() {
  return (
    <section id="events" className="py-24 px-5">

      <div className="max-w-[1000px] mx-auto rounded-[30px] overflow-hidden relative shadow-xl">
        <Image src="/event-cover.jpg" alt="" width={1200} height={300} className="object-cover grayscale w-full h-[260px]" />
        
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
          <p className="text-xs tracking-[0.4em]">MARK YOUR CALENDAR</p>
          <h2 className="text-5xl font-serif mt-3">Event Details</h2>
        </div>
      </div>

            <EventPlans />

    </section>
  );
}