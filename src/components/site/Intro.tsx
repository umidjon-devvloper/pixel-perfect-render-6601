import { ArrowRight } from "lucide-react";
import introImage from "@/assets/intro.jpg";
import { Reveal } from "./Reveal";

export function Intro() {
  return (
    <section className="mx-auto max-w-[1280px] px-6 py-24 lg:px-10 lg:py-36">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5 lg:pt-10">
          <p className="label-eyebrow">Welcome to Fayzli</p>
          <h2 className="display mt-5 text-3xl sm:text-[2.6rem]">
            Stay close to the city.
            <br />
            Rest close to the airport.
          </h2>
          <p className="mt-6 max-w-md text-[15px] leading-relaxed text-muted-foreground">
            Fayzli Guesthouse combines the comfort of a modern stay with the convenience of being
            close to Tashkent International Airport.
          </p>
          <a
            href="#rooms"
            className="group mt-8 inline-flex items-center gap-2 border-b border-foreground pb-1 text-[14px] font-medium text-foreground"
          >
            Discover Fayzli
            <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </a>
        </Reveal>

        <Reveal delay={120} className="lg:col-span-7 lg:-mt-10">
          <div className="overflow-hidden rounded-[14px] border border-border">
            <img
              src={introImage}
              alt="Quiet terrace at Fayzli Guesthouse in the morning light"
              width={1200}
              height={1504}
              loading="lazy"
              className="h-[380px] w-full object-cover sm:h-[560px] lg:h-[640px]"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
