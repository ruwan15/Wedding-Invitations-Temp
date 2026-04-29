"use client";

import { Calendar, Martini, Utensils, PartyPopper } from "lucide-react";
import { motion } from "motion/react";

const timeline = [
  {
    time: "04:00 PM",
    title: "The Ceremony",
    desc: "Exchange of vows at the main altar",
    icon: <Calendar size={18} />,
  },
  {
    time: "05:30 PM",
    title: "Cocktail Hour",
    desc: "Drinks and appetizers on the lawn",
    icon: <Martini size={18} />,
  },
  {
    time: "07:00 PM",
    title: "Grand Dinner",
    desc: "A gourmet feast followed by toasts",
    icon: <Utensils size={18} />,
  },
  {
    time: "09:00 PM",
    title: "The Party",
    desc: "Dancing and celebration all night long",
    icon: <PartyPopper size={18} />,
  },
];

export default function Timeline() {
  return (
    <section className="relative overflow-hidden px-5 py-20 text-center md:py-24 text-white">
      {/* 🔥 BACKGROUND (same as Footer style) */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(120,45,10,0.45),transparent_45%),linear-gradient(to_bottom,#2a0608_0%,#120006_65%,#0b0004_100%)]" />

      <div className="relative z-10">
        {/* Top label */}
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center sm:mb-14 md:mb-16"
        >
          <motion.div
            animate={{
              scale: [1, 1.035, 1, 1.02, 1],
              boxShadow: [
                "0 0 0 rgba(224,184,79,0)",
                "0 0 20px rgba(224,184,79,0.12)",
                "0 0 0 rgba(224,184,79,0)",
                "0 0 14px rgba(224,184,79,0.08)",
                "0 0 0 rgba(224,184,79,0)",
              ],
            }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="inline-flex items-center rounded-full border border-[#8f6418] bg-[#4b0716] px-5 py-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#e0b84f] backdrop-blur-sm sm:px-6 sm:text-xs"
          >
            ✧ THE BIG DAY
          </motion.div>
                  {/* Title */}
          <h2
            className="mt-4 text-[46px] leading-[0.95] text-[#1f4d2e] sm:text-[60px] md:text-[76px] lg:text-[92px] xl:text-[110px]"
            style={{ fontFamily: "Georgia, serif" }}
          >
            Our <span className=" italic">Gallery</span>
          </h2>
                    <div className="mt-4 flex items-center justify-center gap-4 text-[#e0b84f]">
            <div className="h-[1px] w-10 bg-[#e0b84f]" />
            ♥
            <div className="h-[1px] w-10 bg-[#e0b84f]" />
          </div>
        </motion.div>



        
        <div className="relative mx-auto mt-16 max-w-[900px] md:mt-20">
          {/* desktop center line */}
          <div className="absolute left-1/2 top-0 hidden h-full w-[2px] -translate-x-1/2 bg-[#8b6417]/40 md:block" />

          {/* mobile line */}
          <div className="absolute left-[18px] top-0 h-full w-px bg-[#8b6417]/40 md:hidden" />

          <div className="space-y-10 md:space-y-16">
            {timeline.map((item, index) => (
              <div
                key={index}
                className={`relative flex items-center md:flex-row ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* mobile icon */}
                <div className="absolute left-0 top-6 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[#a97818] bg-[#2a120d] text-[#d4a324] shadow-md md:hidden">
                  {item.icon}
                </div>

                {/* card */}
                <div className="ml-14 w-full md:ml-0 md:w-[45%]">
                  <div className="relative rounded-[14px] bg-white border border-[#e8d8b5] px-5 py-6 text-left shadow-[0_12px_30px_rgba(0,0,0,0.4)] md:rounded-2xl md:p-8">
                    {/* 🔥 INNER DOTTED BORDER */}
                    <div className="pointer-events-none absolute inset-[6px] rounded-[10px] border-[3px] border-dashed border-[#d4a324]" />

                    {/* CONTENT */}
                    <div className="relative z-10">
                      {/* time */}
                      <p className="text-[10px] font-semibold tracking-[0.25em] text-[#a97818]">
                        {item.time}
                      </p>

                      {/* title */}
                      <h3 className="mt-2 font-serif text-[22px] leading-tight text-[#2a0608] md:text-2xl">
                        {item.title}
                      </h3>

                      {/* desc */}
                      <p className="mt-2 text-[12px] italic text-[#6b5b52] md:text-sm">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </div>

                {/* desktop icon */}
                <div className="absolute left-1/2 hidden h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border border-[#a97818] bg-white text-[#a97818] border-[#d4a324] shadow-md md:flex">
                  {item.icon}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
