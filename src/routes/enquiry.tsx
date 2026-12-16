import { createFileRoute } from "@tanstack/react-router";
import { canonicalLinks, shareImageMeta } from "@/lib/site";
import { Section } from "@/components/Section";
import { EnquiryForm } from "@/components/banquet/enquiry-form";
import { I18nProvider } from "@/lib/banquet/i18n";

export const Route = createFileRoute("/enquiry")({
  head: () => ({
    meta: [
      { title: "Book Your Event — Eternity Banquet, Mumbai" },
      {
        name: "description",
        content:
          "Send an event enquiry for Eternity Banquet in Kandivali West or Borivali, Mumbai. Share your date, guests and budget and we'll respond within 24 hours.",
      },
      { property: "og:title", content: "Send an Enquiry — Eternity Banquet" },
      { property: "og:description", content: "Book your date with Mumbai's finest banquet." },
      ...shareImageMeta("/decor/hero.webp"),
    ],
    links: canonicalLinks("/enquiry"),
  }),
  component: Enquiry,
});

function Enquiry() {
  return (
    <Section
      h1
      eyebrow="Get in Touch"
      title="Send an enquiry"
      subtitle="Tell us about your event and we'll respond within 24 hours."
      center
    >
      <div className="text-left">
        <I18nProvider>
          <EnquiryForm isPublic />
        </I18nProvider>
      </div>
    </Section>
  );
}
