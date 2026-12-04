import { createFileRoute } from "@tanstack/react-router";
import { FormEvent, useState, type ReactNode } from "react";
import { Check, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ActionBar, AppShell } from "@/components/banquet/app-shell";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { NativeSelect } from "@/components/banquet/selects";
import { ApiError } from "@/lib/banquet/api";
import {
  BANQUET_BUDGETS,
  BANQUET_DECORATIONS,
  BANQUET_EVENT_TYPES,
  BANQUET_MENUS,
  BANQUET_SOURCES,
  BANQUET_TIME_SLOTS,
  BANQUET_VENUES,
  MENU_MIN_GUESTS,
  buildWhatsAppEnquiryMessage,
} from "@/lib/banquet/enquiry";
import { whatsAppHandoverUrl } from "@/lib/banquet/checklist";
import { copyToClipboard } from "@/lib/banquet/clipboard";
import {
  EVENT_SLOT_LABELS,
  MOBILE_PATTERN,
  formatDate,
  toLocalDateKey,
} from "@/lib/banquet/common";
import { submitPublicEnquiry } from "@/lib/banquet/api";
import type { CrmEventSlot } from "@/lib/banquet/common";

export const Route = createFileRoute("/custom/enquiry")({
  head: () => ({
    meta: [
      { title: "Banquet Enquiry — Eternity Banquet" },
      { name: "description", content: "Send a banquet enquiry to Eternity Banquet." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: BanquetEnquiry,
});

type FormState = {
  name: string;
  mobile: string;
  eventType: string;
  eventDate: string;
  timeSlot: string;
  guestCount: string;
  venue: string;
  source: string;
  budget: string;
  menu: string;
  decoration: string;
  notes: string;
};

const EMPTY_FORM: FormState = {
  name: "",
  mobile: "",
  eventType: "",
  eventDate: "",
  timeSlot: "",
  guestCount: "",
  venue: "",
  source: "",
  budget: "",
  menu: "",
  decoration: "",
  notes: "",
};

function Field({
  id,
  label,
  required,
  error,
  className,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <Label htmlFor={id} className="text-sm font-medium text-stone-700">
        {label}
        {required ? <span className="text-amber-600">*</span> : null}
      </Label>
      <div className="mt-1.5">{children}</div>
      {error ? (
        <p className="mt-1 text-sm text-destructive" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

type CardOption = {
  value: string;
  badge: string;
  title: string;
  aside?: string;
  items: readonly string[];
};

/** Single-choice cards that show each option's details; tapping the selected card clears it. */
function OptionCards({
  id,
  label,
  options,
  value,
  onChange,
}: {
  id: string;
  label: string;
  options: readonly CardOption[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div id={id} role="radiogroup" aria-label={label} className="grid gap-3 lg:grid-cols-3">
      {options.map((option) => {
        const selected = value === option.value;
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(selected ? "" : option.value)}
            className={cn(
              "relative rounded-2xl border-2 p-3 text-left transition-colors",
              selected
                ? "border-amber-400 bg-amber-50"
                : "border-stone-200 bg-white hover:border-amber-200",
            )}
          >
            <span className="flex items-center justify-between gap-2 pr-7">
              <span className="text-base font-semibold text-stone-800">
                <span aria-hidden>{option.badge}</span> {option.title}
              </span>
              {option.aside ? (
                <span className="shrink-0 text-sm font-semibold text-amber-700">
                  {option.aside}
                </span>
              ) : null}
            </span>
            <span
              aria-hidden
              className={cn(
                "absolute right-3 top-3 grid h-5 w-5 place-items-center rounded-full border-2",
                selected ? "border-amber-500 bg-amber-500 text-white" : "border-stone-300",
              )}
            >
              {selected ? <Check className="h-3 w-3" strokeWidth={3} /> : null}
            </span>
            <span className="mt-2 flex flex-wrap gap-1.5">
              {option.items.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-amber-100 bg-white px-2.5 py-1 text-xs text-stone-700"
                >
                  {item}
                </span>
              ))}
            </span>
          </button>
        );
      })}
    </div>
  );
}

const inputClass =
  "h-11 rounded-full border-stone-200 bg-stone-50 px-4 text-stone-800 placeholder:text-stone-400 focus-visible:ring-amber-400";
const selectClass = "h-11 rounded-full border-stone-200 bg-stone-50 px-4 text-stone-800";

function BanquetEnquiry() {
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [busy, setBusy] = useState(false);
  const [whatsAppOpen, setWhatsAppOpen] = useState(false);
  const [whatsAppDraft, setWhatsAppDraft] = useState("");

  const guests = Number(form.guestCount);
  const lowGuests = form.guestCount !== "" && guests > 0 && guests < MENU_MIN_GUESTS;

  const readable = {
    eventDate: form.eventDate ? formatDate(form.eventDate) : "",
    timeSlot: form.timeSlot ? (EVENT_SLOT_LABELS[form.timeSlot as CrmEventSlot] ?? "") : "",
  };

  const openWhatsApp = () => {
    setWhatsAppDraft(
      buildWhatsAppEnquiryMessage(
        [
          ["Name", form.name],
          ["Mobile", form.mobile],
          ["Event", form.eventType],
          ["Date", readable.eventDate],
          ["Time", readable.timeSlot],
          ["Guests", form.guestCount],
          ["Venue", form.venue],
          ["Source", form.source],
          ["Budget", form.budget],
          ["Menu", form.menu],
          ["Decoration", form.decoration],
          ["Notes", form.notes],
        ],
        form.venue,
      ),
    );
    setWhatsAppOpen(true);
  };

  const copyWhatsApp = async () => {
    if (!(await copyToClipboard(whatsAppDraft))) {
      toast.error("Unable to copy message");
      return;
    }
    toast.success("Message copied");
  };

  const set = (key: keyof FormState, value: string) => {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  };

  const validate = (): boolean => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) next.name = "Customer name is required";
    if (!MOBILE_PATTERN.test(form.mobile.trim())) next.mobile = "Enter a valid phone number";
    if (!form.eventType) next.eventType = "Select an event type";
    if (!form.eventDate) next.eventDate = "Event date is required";
    else if (form.eventDate < toLocalDateKey(new Date())) {
      next.eventDate = "Event date must be today or in the future";
    }
    if (!form.timeSlot) next.timeSlot = "Select a time slot";
    const guests = Number(form.guestCount);
    if (!Number.isInteger(guests) || guests < 1) next.guestCount = "Enter the number of guests";
    if (!form.source) next.source = "Tell us how you found us";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!validate()) return;
    setBusy(true);
    try {
      await submitPublicEnquiry({
        kind: "banquet",
        name: form.name.trim(),
        mobile: form.mobile.trim(),
        eventType: form.eventType,
        eventDate: form.eventDate,
        timeSlot: form.timeSlot as CrmEventSlot,
        guestCount: Number(form.guestCount),
        source: form.source,
        venue: form.venue || undefined,
        budget: form.budget || undefined,
        menu: form.menu || undefined,
        decoration: form.decoration || undefined,
        notes: form.notes.trim() || undefined,
      });
      toast.success("Enquiry submitted. Our team will contact you shortly.");
      setForm(EMPTY_FORM);
    } catch (error) {
      const message = error instanceof ApiError ? error.message : "Could not submit the enquiry";
      toast.error(message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <AppShell title="Enquiry">
      <div className="mx-auto w-full max-w-5xl rounded-[2rem] border border-amber-100 bg-white p-4 shadow-[0_16px_48px_-24px_rgba(120,90,40,0.35)] sm:p-6 md:p-10 max-sm:rounded-none max-sm:border-0 max-sm:pb-0 max-sm:shadow-none">
        <h1 className="font-display text-2xl font-semibold tracking-tight text-amber-700 sm:text-3xl">
          Quick Event Enquiry<span className="text-amber-600">*</span>
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-stone-500">
          Fill in customer and event details, then choose a menu package and time slot.
        </p>

        <form onSubmit={onSubmit} className="mt-8 space-y-6" noValidate>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field id="customer-name" label="Customer name" required error={errors.name}>
              <Input
                id="customer-name"
                value={form.name}
                onChange={(e) => set("name", e.target.value)}
                placeholder="Full name"
                className={inputClass}
                autoComplete="name"
              />
            </Field>
            <Field id="phone-number" label="Phone number" required error={errors.mobile}>
              <Input
                id="phone-number"
                value={form.mobile}
                onChange={(e) => set("mobile", e.target.value)}
                placeholder="9876543210"
                inputMode="tel"
                className={inputClass}
                autoComplete="tel"
              />
            </Field>
          </div>

          <Field id="venue" label="Venue">
            <OptionCards
              id="venue"
              label="Venue"
              value={form.venue}
              onChange={(value) => set("venue", value)}
              options={BANQUET_VENUES.map((venue) => ({
                value: venue.value,
                badge: "📍",
                title: venue.name,
                items: [
                  venue.airConditioned ? "❄️ AC hall" : "🌳 Non-AC (open lawn)",
                  `🪑 ${venue.seated} seated`,
                  `👥 Up to ${venue.maxGuests} guests`,
                ],
              }))}
            />
          </Field>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <Field id="event-type" label="Event type" required error={errors.eventType}>
              <NativeSelect
                id="event-type"
                value={form.eventType}
                onChange={(value) => set("eventType", value)}
                className={selectClass}
              >
                <option value="">Select event</option>
                {BANQUET_EVENT_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </NativeSelect>
            </Field>
            <Field id="event-date" label="Event date" required error={errors.eventDate}>
              <Input
                id="event-date"
                type="date"
                min={toLocalDateKey(new Date())}
                value={form.eventDate}
                onChange={(e) => set("eventDate", e.target.value)}
                className={inputClass}
              />
            </Field>
            <Field id="time-slot" label="Time slot" required error={errors.timeSlot}>
              <NativeSelect
                id="time-slot"
                value={form.timeSlot}
                onChange={(value) => set("timeSlot", value)}
                className={selectClass}
              >
                <option value="">Select time slot</option>
                {BANQUET_TIME_SLOTS.map((slot) => (
                  <option key={slot} value={slot}>
                    {EVENT_SLOT_LABELS[slot]}
                  </option>
                ))}
              </NativeSelect>
            </Field>
            <Field id="guest-count" label="Number of guests" required error={errors.guestCount}>
              <Input
                id="guest-count"
                type="number"
                min={1}
                value={form.guestCount}
                onChange={(e) => set("guestCount", e.target.value)}
                placeholder="100"
                className={inputClass}
              />
            </Field>
          </div>

          <Field id="menu" label="Menu">
            <OptionCards
              id="menu"
              label="Menu package"
              value={form.menu}
              onChange={(value) => set("menu", value)}
              options={BANQUET_MENUS.map((menu) => ({
                value: menu.value,
                badge: menu.badge,
                title: menu.name,
                aside: `${menu.price}/plate`,
                items: menu.items,
              }))}
            />
            <p
              className={cn(
                "mt-2 text-xs",
                lowGuests ? "font-medium text-amber-700" : "text-stone-500",
              )}
            >
              Minimum {MENU_MIN_GUESTS} pax required. For fewer guests, the price may vary.
            </p>
          </Field>

          <div className="grid gap-5 sm:grid-cols-3">
            <Field id="source" label="How did they find us?" required error={errors.source}>
              <NativeSelect
                id="source"
                value={form.source}
                onChange={(value) => set("source", value)}
                className={selectClass}
              >
                <option value="">Select source</option>
                {BANQUET_SOURCES.map((source) => (
                  <option key={source} value={source}>
                    {source}
                  </option>
                ))}
              </NativeSelect>
            </Field>
            <Field id="decoration" label="Decoration">
              <NativeSelect
                id="decoration"
                value={form.decoration}
                onChange={(value) => set("decoration", value)}
                className={selectClass}
              >
                <option value="">Select decoration option</option>
                {BANQUET_DECORATIONS.map((decoration) => (
                  <option key={decoration} value={decoration}>
                    {decoration}
                  </option>
                ))}
              </NativeSelect>
            </Field>
            <Field id="budget" label="Approximate budget">
              <NativeSelect
                id="budget"
                value={form.budget}
                onChange={(value) => set("budget", value)}
                className={selectClass}
              >
                <option value="">Select budget range</option>
                {BANQUET_BUDGETS.map((budget) => (
                  <option key={budget} value={budget}>
                    {budget}
                  </option>
                ))}
              </NativeSelect>
            </Field>
          </div>

          <Field id="notes" label="Notes">
            <Textarea
              id="notes"
              value={form.notes}
              onChange={(e) => set("notes", e.target.value)}
              placeholder="Any extra details for the banquet team"
              className="min-h-[96px] rounded-2xl border-stone-200 bg-stone-50 px-4 text-stone-800"
            />
          </Field>

          <ActionBar>
            <Button
              type="button"
              variant="outline"
              className="h-11 rounded-full border-stone-200 px-5"
              onClick={openWhatsApp}
            >
              WhatsApp
            </Button>
            <Button
              type="submit"
              disabled={busy}
              className="h-11 rounded-full bg-amber-400 px-8 font-semibold text-stone-900 hover:bg-amber-500"
            >
              {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
              Submit enquiry
            </Button>
          </ActionBar>
        </form>
      </div>
      <Dialog open={whatsAppOpen} onOpenChange={setWhatsAppOpen}>
        <DialogContent className="p-4 sm:max-w-lg sm:p-6">
          <DialogHeader>
            <DialogTitle>WhatsApp message</DialogTitle>
            <DialogDescription>Edit if needed, then copy or open WhatsApp.</DialogDescription>
          </DialogHeader>
          <Textarea
            value={whatsAppDraft}
            onChange={(event) => setWhatsAppDraft(event.target.value)}
            rows={12}
            aria-label="WhatsApp message"
            className="min-h-[11rem] rounded-xl border-stone-200 font-mono text-sm sm:min-h-[16rem]"
          />
          <DialogFooter className="gap-2">
            <Button
              type="button"
              variant="outline"
              className="h-9 w-full rounded-full sm:w-auto"
              onClick={() => void copyWhatsApp()}
            >
              Copy
            </Button>
            <Button
              type="button"
              variant="outline"
              className="h-9 w-full rounded-full sm:w-auto"
              onClick={() =>
                window.open(whatsAppHandoverUrl("", whatsAppDraft), "_blank", "noopener,noreferrer")
              }
            >
              Forward to anyone
            </Button>
            <Button
              type="button"
              className="h-9 w-full rounded-full bg-amber-400 font-semibold text-stone-900 hover:bg-amber-500 sm:w-auto"
              onClick={() =>
                window.open(
                  whatsAppHandoverUrl(form.mobile, whatsAppDraft),
                  "_blank",
                  "noopener,noreferrer",
                )
              }
            >
              Open WhatsApp
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AppShell>
  );
}
