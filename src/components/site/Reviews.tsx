import { Star } from "lucide-react";
import { reviews, site } from "@/data/site";
import { Reveal } from "./Reveal";

function Stars() {
  return (
    <div className="flex gap-0.5" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="size-3.5 fill-accent text-accent" />
      ))}
    </div>
  );
}

export function Reviews() {
  return (
    <section id="reviews" className="scroll-mt-20 border-t border-border bg-surface">
      <div className="mx-auto max-w-[1280px] px-6 py-24 lg:px-10 lg:py-32">
        <Reveal className="flex flex-wrap items-end justify-between gap-8">
          <div className="max-w-xl">
            <p className="label-eyebrow">Reviews</p>
            <h2 className="display mt-5 text-3xl sm:text-[2.6rem]">Loved by our guests.</h2>
          </div>
          <div className="text-right">
            <p className="display text-5xl">{site.rating}</p>
            <p className="mt-2 text-[12px] text-muted-foreground">
              {site.ratingSource} · based on guest reviews
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-[12px] border border-border bg-border sm:grid-cols-2">
          {reviews.map((r, i) => (
            <Reveal
              key={i}
              delay={(i % 2) * 80}
              className="bg-background p-7 transition-colors duration-200 hover:bg-muted sm:p-9"
            >
              <Stars />
              <p className="mt-5 text-[15px] leading-relaxed text-foreground">"{r.quote}"</p>
              <p className="mt-6 text-[13px] font-medium">{r.name}</p>
              <p className="mt-0.5 text-[12px] text-muted-foreground">{r.type}</p>
            </Reveal>
          ))}
        </div>

        <p className="mt-6 text-[12px] text-muted-foreground">
          Demo review content — replace with real guest reviews.
        </p>
      </div>
    </section>
  );
}

export function RatingBlock() {
  return (
    <section className="border-t border-border">
      <div className="mx-auto flex max-w-[1280px] flex-col items-center px-6 py-24 text-center lg:py-32">
        <Reveal>
          <p className="display text-[5.5rem] leading-none sm:text-[9rem]">{site.rating}</p>
          <div className="mt-6 flex justify-center">
            <Stars />
          </div>
          <p className="mt-5 text-[11px] tracking-[0.18em] text-muted-foreground uppercase">
            Google Reviews
          </p>
        </Reveal>
      </div>
    </section>
  );
}
