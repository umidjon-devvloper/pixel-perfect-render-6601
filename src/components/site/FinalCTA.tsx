import { ArrowRight } from "lucide-react";
import { Reveal } from "./Reveal";

export function FinalCTA() {
  return (
    <section className="bg-ink">
      <div className="mx-auto max-w-[1280px] px-6 py-28 lg:px-10 lg:py-40">
        <Reveal className="max-w-2xl">
          <h2 className="display text-4xl text-primary-foreground sm:text-6xl">
            Your stay in Tashkent
            <br />
            starts here.
          </h2>
          <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-primary-foreground/70">
            Comfortable rooms, a convenient location and a calm place to rest.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href="#book"
              className="group inline-flex items-center gap-2 rounded-md bg-primary-foreground px-5 py-3 text-[14px] font-medium text-primary transition-opacity hover:opacity-90"
            >
              Book Your Stay
              <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
            <a
              href="#rooms"
              className="inline-flex items-center rounded-md border border-primary-foreground/25 px-5 py-3 text-[14px] font-medium text-primary-foreground transition-colors hover:bg-primary-foreground/10"
            >
              Explore Rooms
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
