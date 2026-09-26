import { ArrowRight, BedDouble, Users } from "lucide-react";
import { rooms } from "@/data/site";
import { Reveal } from "./Reveal";

export function Rooms() {
  return (
    <section id="rooms" className="scroll-mt-20 border-t border-border">
      <div className="mx-auto max-w-[1280px] px-6 py-24 lg:px-10 lg:py-32">
        <Reveal className="max-w-xl">
          <p className="label-eyebrow">Rooms</p>
          <h2 className="display mt-5 text-3xl sm:text-[2.6rem]">Rooms designed for rest.</h2>
          <p className="mt-5 text-[15px] leading-relaxed text-muted-foreground">
            Simple, comfortable spaces with everything you need for a relaxed stay in Tashkent.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-2 lg:gap-x-10 lg:gap-y-16">
          {rooms.map((room, i) => (
            <Reveal as="article" key={room.id} delay={(i % 2) * 100} className="group">
              <div className="overflow-hidden rounded-[12px] border border-border">
                <img
                  src={room.image}
                  alt={room.name}
                  width={1280}
                  height={960}
                  loading="lazy"
                  className="h-[260px] w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] sm:h-[340px]"
                />
              </div>

              <div className="mt-6 flex items-start justify-between gap-6">
                <div>
                  <h3 className="text-[18px] font-semibold tracking-tight">{room.name}</h3>
                  <p className="mt-2 max-w-sm text-[14px] leading-relaxed text-muted-foreground">
                    {room.description}
                  </p>
                </div>
                <div className="shrink-0 text-right">
                  <span className="font-mono text-[13px] text-muted-foreground">{room.price}</span>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <Users className="size-3.5" /> {room.guests}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <BedDouble className="size-3.5" /> {room.bed}
                </span>
              </div>

              <ul className="mt-4 flex flex-wrap gap-2">
                {room.amenities.map((a) => (
                  <li
                    key={a}
                    className="rounded-md border border-border px-2.5 py-1 text-[12px] text-muted-foreground"
                  >
                    {a}
                  </li>
                ))}
              </ul>

              <a
                href="#book"
                className="mt-6 inline-flex items-center gap-2 text-[14px] font-medium text-foreground"
              >
                Book this room
                <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
