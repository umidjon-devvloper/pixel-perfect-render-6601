import { whyFayzli } from "@/data/site";
import { Reveal } from "./Reveal";

export function WhyFayzli() {
  return (
    <section className="border-t border-border">
      <div className="mx-auto max-w-[1280px] px-6 py-24 lg:px-10 lg:py-32">
        <Reveal>
          <p className="label-eyebrow">Why Fayzli</p>
        </Reveal>

        <div className="mt-12 border-t border-border">
          {whyFayzli.map((item, i) => (
            <Reveal
              key={item.title}
              delay={i * 60}
              className="grid grid-cols-1 gap-4 border-b border-border py-10 md:grid-cols-12 md:items-baseline md:gap-8 md:py-14"
            >
              <span className="font-mono text-[12px] text-muted-foreground md:col-span-1">
                0{i + 1}
              </span>
              <h3 className="display text-2xl md:col-span-6 md:text-[2rem]">{item.title}</h3>
              <p className="max-w-md text-[15px] leading-relaxed text-muted-foreground md:col-span-5">
                {item.body}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
