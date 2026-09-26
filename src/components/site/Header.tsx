import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/data/site";
import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300",
        scrolled || open
          ? "border-b border-border bg-background/80 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-6 lg:px-10">
        <a
          href="#top"
          className={cn(
            "flex items-baseline gap-2 text-[15px] font-semibold tracking-tight transition-colors",
            scrolled || open ? "text-foreground" : "text-primary-foreground",
          )}
        >
          <span>Fayzli</span>
          <span
            className={cn(
              "text-[11px] font-normal tracking-[0.14em] uppercase transition-colors",
              scrolled || open ? "text-muted-foreground" : "text-primary-foreground/70",
            )}
          >
            Guesthouse
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={cn(
                "text-[13px] transition-colors",
                scrolled
                  ? "text-muted-foreground hover:text-foreground"
                  : "text-primary-foreground/75 hover:text-primary-foreground",
              )}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#book"
            className={cn(
              "hidden rounded-md px-4 py-2 text-[13px] font-medium transition-all duration-200 md:inline-flex",
              scrolled
                ? "bg-primary text-primary-foreground hover:opacity-90"
                : "bg-primary-foreground text-primary hover:opacity-90",
            )}
          >
            Book Your Stay
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className={cn(
              "inline-flex size-10 items-center justify-center rounded-md transition-colors md:hidden",
              scrolled || open ? "text-foreground" : "text-primary-foreground",
            )}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-border bg-background md:hidden">
          <nav className="mx-auto flex max-w-[1280px] flex-col px-6 py-2" aria-label="Mobile">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="border-b border-border py-4 text-[15px] text-foreground last:border-0"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#book"
              onClick={() => setOpen(false)}
              className="mt-4 mb-4 rounded-md bg-primary px-4 py-3 text-center text-[14px] font-medium text-primary-foreground"
            >
              Book Your Stay
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
