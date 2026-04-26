// components/engagement/EngagementPage.tsx
"use client";

import Header from "./Header";
import HeroInvite from "./HeroInvite";
import OurStory from "./OurStory";
import Countdown from "./Countdown";
import EventDetails from "./EventDetails";
import Timeline from "./Timeline";
import RSVP from "./RSVP";
import Footer from "./Footer";

export default function EngagementPage() {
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