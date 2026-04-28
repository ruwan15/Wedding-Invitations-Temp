"use client";

import Header from "./Header";
import HeroInvite from "./HeroInvite";
import OurStory from "./OurStory";
import Countdown from "./Countdown";
import EventDetails from "./EventDetails";
import Timeline from "./Timeline";
import RSVP from "./RSVP";
import Footer from "./Footer";
import GallerySection from "../GallerySection";

export default function EngagementPage() {
  return (
    <main className=" text-[#17251b]">
      <Header />
      <HeroInvite />
       {/* <OurStory /> */}
       <GallerySection />
      <Countdown />
      <EventDetails />
      <Timeline />
      <RSVP />
      <Footer />
    </main>
  );
}