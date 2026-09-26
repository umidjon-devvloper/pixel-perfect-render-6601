import { useState, type FormEvent } from "react";
import { ArrowRight, Check } from "lucide-react";

/**
 * Frontend-only booking interaction.
 * Replace `submitBooking` with a PMS / booking engine / Telegram / WhatsApp call.
 */
async function submitBooking(values: { checkIn: string; checkOut: string; guests: string }) {
  return { ok: true, values };
}

export function BookingBar() {
  const [sent, setSent] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    await submitBooking({
      checkIn: String(fd.get("checkIn") ?? ""),
      checkOut: String(fd.get("checkOut") ?? ""),
      guests: String(fd.get("guests") ?? ""),
    });
    setSent(true);
  }

  return (
    <section id="book" className="relative z-10 -mt-10 scroll-mt-24 sm:-mt-12">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <form
          onSubmit={onSubmit}
          className="rounded-[14px] border border-border bg-card p-4 shadow-panel sm:p-5"
          aria-label="Check availability"
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-[1fr_1fr_1fr_auto] md:items-end">
            <Field label="Check-in">
              <input
                type="date"
                name="checkIn"
                required
                className="w-full bg-transparent text-[14px] text-foreground outline-none"
              />
            </Field>
            <Field label="Check-out">
              <input
                type="date"
                name="checkOut"
                required
                className="w-full bg-transparent text-[14px] text-foreground outline-none"
              />
            </Field>
            <Field label="Guests">
              <select
                name="guests"
                defaultValue="2"
                className="w-full bg-transparent text-[14px] text-foreground outline-none"
              >
                {["1", "2", "3", "4", "5+"].map((g) => (
                  <option key={g} value={g}>
                    {g} {g === "1" ? "guest" : "guests"}
                  </option>
                ))}
              </select>
            </Field>

            <button
              type="submit"
              className="group inline-flex h-[52px] items-center justify-center gap-2 rounded-md bg-primary px-6 text-[14px] font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              {sent ? (
                <>
                  <Check className="size-4" /> Request sent
                </>
              ) : (
                <>
                  Check Availability
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </>
              )}
            </button>
          </div>

          {sent && (
            <p className="mt-4 border-t border-border pt-4 text-[13px] text-muted-foreground">
              Thank you — we'll confirm availability by email. (Demo interaction: connect a booking
              engine to make this live.)
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block rounded-md border border-border px-4 py-2.5 transition-colors focus-within:border-foreground">
      <span className="label-eyebrow block">{label}</span>
      <span className="mt-1.5 block">{children}</span>
    </label>
  );
}
