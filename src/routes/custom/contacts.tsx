import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Phone, Search } from "lucide-react";
import { AppShell } from "@/components/banquet/app-shell";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { Input } from "@/components/ui/input";
import { whatsAppChatDigits } from "@/lib/banquet/checklist";
import { STAFF_CONTACTS, contactGroups, type StaffContact } from "@/lib/banquet/contacts";
import { translate, useI18n } from "@/lib/banquet/i18n";

export const Route = createFileRoute("/custom/contacts")({
  head: () => ({
    meta: [
      { title: "Contacts — Eternity Banquet" },
      { name: "description", content: "Banquet staff and vendor contacts." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Contacts,
});

function matches(contact: StaffContact, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return [contact.category, translate(contact.category, "hi"), contact.name, contact.phone].some(
    (value) => value.toLowerCase().includes(q),
  );
}

const slug = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, "-");

/** 98212 20992 */
function formatPhone(phone: string): string {
  return phone.length === 10 ? `${phone.slice(0, 5)} ${phone.slice(5)}` : phone;
}

function Contacts() {
  const { t } = useI18n();
  const [query, setQuery] = useState("");
  const groups = contactGroups(STAFF_CONTACTS.filter((contact) => matches(contact, query)));

  return (
    <AppShell title="Contacts">
      <div className="px-4 py-6 sm:px-0">
        <h1 className="font-display text-2xl font-semibold tracking-tight text-stone-800">
          {t("Contacts")}
        </h1>
        <p className="mt-1 text-sm text-stone-500">{t("Tap to call or WhatsApp.")}</p>

        <div className="relative mt-4">
          <Search
            aria-hidden
            className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400"
          />
          <Input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t("Search name, work or number")}
            aria-label={t("Search contacts")}
            className="h-11 rounded-full border-stone-200 bg-white pl-10 pr-4 text-stone-800"
          />
        </div>

        {groups.length === 0 ? (
          <p className="mt-8 text-center text-sm text-stone-500">{t("No contact found.")}</p>
        ) : null}

        <div className="mt-5 grid grid-cols-1 items-start gap-5 md:grid-cols-2">
          {groups.map((group) => (
            <section key={group.category} aria-labelledby={`contacts-${slug(group.category)}`}>
              <h2
                id={`contacts-${slug(group.category)}`}
                className="mb-2 text-xs font-semibold uppercase tracking-wide text-amber-800"
              >
                {t(group.category)}
              </h2>
              <ul className="divide-y divide-amber-100 overflow-hidden rounded-2xl border border-amber-100 bg-white">
                {group.contacts.map((contact, index) => (
                  <li key={`${contact.phone}-${index}`} className="flex items-center gap-3 p-3">
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-medium text-stone-800">
                        {contact.name || t(contact.category)}
                      </p>
                      <p className="text-sm text-stone-500">
                        {contact.phone ? formatPhone(contact.phone) : t("No number saved")}
                      </p>
                    </div>
                    {contact.phone ? (
                      <>
                        <a
                          href={`https://wa.me/${whatsAppChatDigits(contact.phone)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${t("WhatsApp")} ${contact.name || t(contact.category)}`}
                          className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#25D366]/10 text-[#128C7E] active:scale-95"
                        >
                          <WhatsAppIcon className="h-5 w-5" />
                        </a>
                        <a
                          href={`tel:+91${contact.phone}`}
                          aria-label={`${t("Call")} ${contact.name || t(contact.category)}`}
                          className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-amber-400 text-stone-900 active:scale-95"
                        >
                          <Phone className="h-5 w-5" />
                        </a>
                      </>
                    ) : null}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
