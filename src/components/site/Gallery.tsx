import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { gallery } from "@/data/site";
import { Reveal } from "./Reveal";
import { cn } from "@/lib/utils";

const spanClass: Record<string, string> = {
  wide: "md:col-span-2 md:row-span-1 h-[240px] md:h-[320px]",
  tall: "md:col-span-1 md:row-span-2 h-[280px] md:h-[664px]",
  square: "md:col-span-1 md:row-span-1 h-[240px] md:h-[320px]",
};

export function Gallery() {
  const [active, setActive] = useState<number | null>(null);
  const activeItem = active !== null ? gallery[active] : undefined;

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active]);

  return (
    <section id="gallery" className="scroll-mt-20 border-t border-border">
      <div className="mx-auto max-w-[1280px] px-6 py-24 lg:px-10 lg:py-32">
        <Reveal className="max-w-xl">
          <p className="label-eyebrow">Gallery</p>
          <h2 className="display mt-5 text-3xl sm:text-[2.6rem]">A look inside.</h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-3 md:grid-rows-[repeat(3,320px)]">
          {gallery.map((item, i) => (
            <Reveal key={item.src} delay={(i % 3) * 80} className={cn(spanClass[item.span])}>
              <button
                type="button"
                onClick={() => setActive(i)}
                className="group size-full overflow-hidden rounded-[12px] border border-border"
                aria-label={`Open image: ${item.alt}`}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
                />
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4 duration-200 animate-in fade-in"
          onClick={() => setActive(null)}
        >
          <button
            type="button"
            onClick={() => setActive(null)}
            aria-label="Close"
            className="absolute top-5 right-5 inline-flex size-10 items-center justify-center rounded-md text-primary-foreground transition-colors hover:bg-white/10"
          >
            <X className="size-5" />
          </button>
          <img
            src={activeItem.src}
            alt={activeItem.alt}
            className="max-h-[85vh] max-w-[92vw] rounded-[12px] object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
}
