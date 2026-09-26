import { ArrowRight, Star } from "lucide-react";
import heroImage from "@/assets/hero.jpg";

const facts = [
  { label: "Tashkent International Airport", value: "Nearby" },
  { label: "Wi-Fi & Parking", value: "Included" },
  { label: "Google Rating", value: "4.6" },
];

export function Hero() {
  return (
    <section id="top" className="relative min-h-[100svh] w-full overflow-hidden bg-ink">
      <img
        src={heroImage}
        alt="Fayzli Guesthouse exterior at dusk"
        width={1920}
        height={1280}
        fetchPriority="high"
        className="absolute inset-0 size-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/35" />

      <div className="relative mx-auto flex min-h-[100svh] max-w-[1280px] flex-col justify-end px-6 pt-28 pb-10 lg:px-10 lg:pb-14">
        <div className="max-w-2xl">
          <p className="text-[11px] font-medium tracking-[0.18em] text-primary-foreground/70 uppercase">
            Tashkent · Uzbekistan
          </p>
          <h1 className="display mt-5 text-[2.6rem] text-primary-foreground sm:text-6xl lg:text-7xl">
            A quiet stay,
            <br />
            close to everything.
          </h1>
          <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-primary-foreground/75">
            A comfortable and modern guesthouse near Tashkent International Airport — designed for
            travelers who value simplicity, comfort and convenience.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#book"
              className="group inline-flex items-center gap-2 rounded-md bg-primary-foreground px-5 py-3 text-[14px] font-medium text-primary transition-opacity hover:opacity-90"
            >
              Book Your Stay
              <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
            <a
              href="#rooms"
              className="inline-flex items-center gap-2 rounded-md border border-primary-foreground/30 px-5 py-3 text-[14px] font-medium text-primary-foreground transition-colors hover:bg-primary-foreground/10"
            >
              Explore Rooms
            </a>
          </div>
        </div>

        <dl className="mt-14 grid grid-cols-1 gap-px overflow-hidden border-t border-primary-foreground/15 pt-6 sm:grid-cols-3 sm:gap-8">
          {facts.map((f) => (
            <div key={f.label} className="flex items-baseline gap-3 py-1.5 sm:block">
              <dt className="text-[11px] tracking-[0.14em] text-primary-foreground/55 uppercase">
                {f.label}
              </dt>
              <dd className="flex items-center gap-1.5 text-[14px] text-primary-foreground sm:mt-1.5">
                {f.value}
                {f.value === "4.6" && <Star className="size-3.5 fill-accent text-accent" />}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
