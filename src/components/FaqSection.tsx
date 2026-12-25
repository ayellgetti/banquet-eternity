import { Link, type LinkProps } from "@tanstack/react-router";
import { Section } from "@/components/Section";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { PACKAGE_INCLUDES } from "@/lib/menuPackages";
import { VENUES } from "@/lib/maps";

function FaqLink({ to, children }: { to: LinkProps["to"]; children: React.ReactNode }) {
  return (
    <Link to={to} className="text-gold-text underline underline-offset-4">
      {children}
    </Link>
  );
}

/** `a` is only needed when the shown answer has links or a list; otherwise `text` is shown. */
const FAQS: { q: string; a?: React.ReactNode; text: string }[] = [
  {
    q: "What types of events can be hosted at Eternity Banquet?",
    text: "Weddings, receptions, engagements, haldi, birthdays, anniversaries, baby showers, corporate events and other celebrations.",
  },
  {
    q: "How many guests can your halls hold?",
    text: VENUES.map((v) => `${v.tagline} (${v.area.split(",")[0]}): ${v.capacity}`).join(". "),
    a: (
      <ul className="list-disc pl-5 space-y-1">
        {VENUES.map((v) => (
          <li key={v.id}>
            {v.tagline} ({v.area.split(",")[0]}): {v.capacity}
          </li>
        ))}
      </ul>
    ),
  },
  {
    q: "How can I check availability and get a quote?",
    text: "Send us an enquiry with your date, event type and guest count, or call or WhatsApp us on 9930413300 / 9930143300. We respond within 24 hours.",
    a: (
      <>
        Send us an <FaqLink to="/enquiry">enquiry</FaqLink> with your date, event type and guest
        count, or call or WhatsApp us on 9930413300 / 9930143300. We respond within 24 hours.
      </>
    ),
  },
  {
    q: "How can I book Eternity Banquet?",
    text: "Visit the venue, choose your package and pay the booking amount of ₹11,000 to confirm your date.",
  },
  {
    q: "Do you provide catering services?",
    text: "Yes. Bronze is ₹700, Silver ₹850 and Gold ₹1,000 per plate, for a minimum of 100 guests. Catering and parcel are also available on order.",
  },
  {
    q: "What is included in the menu packages?",
    text: `Bronze, Silver and Gold include: ${PACKAGE_INCLUDES.join(", ")}. All packages need a minimum of 100 guests. Decoration is not included and is charged separately. Elite is a build-your-own menu, with hall rent also quoted separately.`,
    a: (
      <>
        Bronze, Silver and Gold include: {PACKAGE_INCLUDES.join(", ")}. All packages need a minimum
        of 100 guests. Decoration is not included and is charged separately. Elite is a
        build-your-own menu, with hall rent also quoted separately.
      </>
    ),
  },
  {
    q: "Can we customize the food menu?",
    text: "Yes, as per your taste and budget. See all our dishes in the menu catalog.",
    a: (
      <>
        Yes, as per your taste and budget. See all our dishes in the{" "}
        <FaqLink to="/menu-catalog">menu catalog</FaqLink>.
      </>
    ),
  },
  {
    q: "Can you arrange decoration, DJ and photography?",
    text: "Yes. Decoration is not included with the hall or packages and is charged separately. You can add floral stages, balloon decoration, DJ & sound, photography, an anchor/MC, a projector, a vidhi mandap and more.",
  },
  {
    q: "Is parking available?",
    text: "Packages include 2 parking spaces. Valet parking can be added for ₹8,000.",
  },
  {
    q: "Do you offer packages for different budgets?",
    text: "Yes. Compare our packages, or share your date, guest count and budget and we will suggest the right one.",
    a: (
      <>
        Yes. Compare our <FaqLink to="/packages">packages</FaqLink>, or share your date, guest count
        and budget and we will suggest the right one.
      </>
    ),
  },
  {
    q: "What is the advance payment required for booking?",
    text: "₹11,000 at booking, 50% of the total 15 days before the event, 75% of the total 7 days before, and full payment before the event starts.",
  },
  {
    q: "Can I visit the banquet before making a booking?",
    text: "Absolutely! Tell us a convenient time and we will show you the venue and discuss your event.",
  },
];

/** Question + plain-text answer pairs for FAQPage structured data. */
export const FAQ_PLAIN = FAQS.map(({ q, text }) => ({ q, text }));

export function FaqSection() {
  return (
    <Section eyebrow="Good to Know" title="Frequently asked questions" center>
      <Accordion type="single" collapsible className="max-w-3xl mx-auto">
        {FAQS.map((f, i) => (
          <AccordionItem key={f.q} value={`faq-${i}`}>
            <AccordionTrigger className="text-left text-base md:text-lg">{f.q}</AccordionTrigger>
            <AccordionContent className="text-muted-foreground leading-relaxed">
              {f.a ?? f.text}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </Section>
  );
}
