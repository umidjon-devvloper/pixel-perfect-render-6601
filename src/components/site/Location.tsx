import { ArrowUpRight, MapPin } from "lucide-react";
import { distances, site } from "@/data/site";
import { Reveal } from "./Reveal";

export function Location() {
  return (
    <section id="location" className="scroll-mt-20 border-t border-border bg-surface">
      <div className="mx-auto max-w-[1280px] px-6 py-24 lg:px-10 lg:py-32">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <p className="label-eyebrow">Location</p>
            <h2 className="display mt-5 text-3xl sm:text-[2.6rem]">Tashkent, within easy reach.</h2>
            <p className="mt-5 text-[15px] leading-relaxed text-muted-foreground">
              Near Tashkent International Airport — convenient for early departures, late arrivals
              and short city visits.
            </p>

            <dl className="mt-10 border-t border-border">
              {distances.map((d) => (
                <div
                  key={d.place}
                  className="flex items-center justify-between border-b border-border py-4"
                >
                  <dt className="text-[14px]">{d.place}</dt>
                  <dd className="font-mono text-[13px] text-muted-foreground">{d.time}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-[12px] text-muted-foreground">
              Travel times are approximate placeholders.
            </p>

            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="group mt-8 inline-flex items-center gap-2 border-b border-foreground pb-1 text-[14px] font-medium"
            >
              View on Google Maps
              <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-8">
            <div className="relative h-[360px] overflow-hidden rounded-[14px] border border-border bg-background sm:h-[520px]">
              <div className="absolute inset-0 grid-lines opacity-90" aria-hidden />
              <svg
                className="absolute inset-0 size-full text-border"
                viewBox="0 0 800 520"
                fill="none"
                aria-hidden
              >
                <path d="M-20 400 L300 250 L520 330 L840 180" stroke="currentColor" strokeWidth="14" />
                <path d="M120 -20 L220 240 L180 540" stroke="currentColor" strokeWidth="10" />
                <path d="M600 -20 L560 300 L700 540" stroke="currentColor" strokeWidth="8" />
                <path d="M-20 140 L360 90 L820 130" stroke="currentColor" strokeWidth="6" />
              </svg>

              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                <span className="relative mx-auto flex size-3 items-center justify-center">
                  <span className="absolute size-9 animate-ping rounded-full bg-accent/25" />
                  <span className="size-3 rounded-full bg-accent" />
                </span>
                <p className="mt-4 inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-3 py-1.5 text-[12px] font-medium shadow-soft">
                  <MapPin className="size-3.5" /> Fayzli Guesthouse
                </p>
              </div>

              <p className="absolute bottom-4 left-4 font-mono text-[11px] text-muted-foreground">
                Map placeholder — replace with Google Maps embed
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
