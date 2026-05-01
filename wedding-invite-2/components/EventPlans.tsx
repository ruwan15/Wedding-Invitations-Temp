"use client";

import { CalendarDays, MapPin } from "lucide-react";

export default function EventPlans() {
  return (
    <section className="relative overflow-hidden py-16 px-3 md:py-24 md:px-5">
      {/* 🌿 Background inside this section only */}
      <div className="absolute inset-0 z-0">
        <div className="w-full h-full bg-[url('/green-bg.jpg')] bg-cover bg-center blur-[6px] scale-110 opacity-70" />
        <div className="absolute inset-0 bg-white/25" />
      </div>

      {/* Card */}
      <div className="relative z-10 flex justify-center">
        <div className="bg-white rounded-[20px] shadow-[0_20px_60px_rgba(0,0,0,0.12)] p-5 md:p-6 w-[340px] md:w-[380px]">
          {/* Map */}
          <div className="w-full h-[180px] rounded-[12px] overflow-hidden mb-5">
            <img
              src="/map.jpg"
              alt="map"
              className="w-full h-full object-cover"
            />
          </div>

          <h4 className="text-xl font-serif text-center text-[#1f3d2b]">
            Wedding Ceremony
          </h4>

          <p className="text-center text-sm text-gray-500 mt-1">10:00 AM</p>

          <p className="text-center text-sm text-gray-500 mb-6">
            Hilton Colombo
          </p>

          <div className="flex gap-2 md:gap-3">
            <a
              href="https://maps.google.com"
              target="_blank"
              className="flex-1 flex items-center justify-center gap-2 bg-[#1f3d2b] text-white py-3 rounded-[10px] text-sm font-medium"
            >
              <MapPin size={16} />
              Google Maps
            </a>

            <button className="flex-1 flex items-center justify-center gap-2 border border-gray-300 py-3 rounded-[10px] text-sm font-medium">
              <CalendarDays size={16} />
              Add to Calendar
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}