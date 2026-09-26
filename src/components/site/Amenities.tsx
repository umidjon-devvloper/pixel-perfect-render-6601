import {
  Accessibility,
  Bell,
  Car,
  Coffee,
  PlaneTakeoff,
  Snowflake,
  Waves,
  Wifi,
  type LucideIcon,
} from "lucide-react";
import { amenities } from "@/data/site";
import { Reveal } from "./Reveal";

const icons: Record<string, LucideIcon> = {
  wifi: Wifi,
  parking: Car,
  ac: Snowflake,
  pool: Waves,
  breakfast: Coffee,
  accessible: Accessibility,
  reception: Bell,
  airport: PlaneTakeoff,
};

export function Amenities() {
  return (
    <section id="amenities" className="relative scroll-mt-20 border-t border-border bg-surface">
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-60" aria-hidden />
      <div className="relative mx-auto max-w-[1280px] px-6 py-24 lg:px-10 lg:py-32">
        <Reveal className="max-w-xl">
          <p className="label-eyebrow">Amenities</p>
          <h2 className="display mt-5 text-3xl sm:text-[2.6rem]">
            Everything you need.
            <br />
            Nothing you don't.
          </h2>
        </Reveal>

        <ul className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-[12px] border border-border bg-border md:grid-cols-4">
          {amenities.map((a, i) => {
            const Icon = icons[a.icon] ?? Wifi;
            return (
              <Reveal
                as="li"
                key={a.label}
                delay={i * 40}
                className="bg-background p-6 transition-colors duration-200 hover:bg-muted sm:p-8"
              >
                <Icon className="size-5 text-foreground" strokeWidth={1.5} />
                <p className="mt-6 text-[14px] font-medium">{a.label}</p>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
