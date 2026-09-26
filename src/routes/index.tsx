import { createFileRoute } from "@tanstack/react-router";

import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { BookingBar } from "@/components/site/BookingBar";
import { Intro } from "@/components/site/Intro";
import { Rooms } from "@/components/site/Rooms";
import { Amenities } from "@/components/site/Amenities";
import { WhyFayzli } from "@/components/site/WhyFayzli";
import { Gallery } from "@/components/site/Gallery";
import { Reviews } from "@/components/site/Reviews";
import { Location } from "@/components/site/Location";
import { FinalCTA } from "@/components/site/FinalCTA";

// No head() here: the home route inherits title/description/og/twitter from
// __root.tsx, and ships no og:image so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <BookingBar />
        <Intro />
        <Rooms />
        <Amenities />
        <WhyFayzli />
        <Gallery />
        <Reviews />
        <Location />
        <FinalCTA />
      </main>
    </div>
  );
}
