"use client";

import Hero from "@/components/ui/Hero";
import BookingBar from "@/components/ui/BookingBar";
import { RestaurantSection } from "@/components/ui/RestaurantSection";
import { ExperiencesSection } from "@/components/ui/ExperiencesSection";
import TangalleMap from "@/components/ui/TangalleMap";
import GalleryMasonry from "@/components/ui/GalleryMasonry";
import ContactForm from "@/components/ui/ContactForm";
import Footer from "@/components/ui/Footer";
import LaCascadeLocation from "@/components/ui/LaCascadeLocation";
import { useState } from "react";
import { ScrollProgress } from "@/components/ui/Scrollprogress";
import { FloatingActions } from "@/components/ui/Floatingactions";
import { LoadingScreen } from "@/components/ui/Loadingscreen ";
import FloatingMenuButton from "@/components/ui/FloatingMenuButton";
//import { WhatsAppButton } from "@/components/ui/Whatsappbutton";
//import { WeatherWidget } from "@/components/ui/WeatherWidget";

export default function Home() {
  const [loaded, setLoaded] = useState(false);
  return (
    <>
      {!loaded && <LoadingScreen onComplete={() => setLoaded(true)} />}
      <main className="relative bg-black">
        <Hero />

        <div className="relative z-10 -mt-32 pb-32">
          {/*<BookingBar />*/}
          <RestaurantSection />
          <ExperiencesSection />
          <GalleryMasonry />
          <LaCascadeLocation />
          <ContactForm />
          <ScrollProgress />
          {/*<WhatsAppButton />
          <WeatherWidget />*/}
          <FloatingActions />
          <FloatingMenuButton />
        </div>

        {/* Footer spacer */}
        <Footer />
        {/*<div className="h-32" />*/}
      </main>
    </>
  );
}
