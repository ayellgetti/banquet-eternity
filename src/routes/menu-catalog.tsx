import { createFileRoute } from "@tanstack/react-router";
import { Section } from "@/components/Section";
import { canonicalLinks } from "@/lib/site";
import { BANQUET_CHECKLIST_CATEGORIES, checklistItemGroups } from "@/lib/banquet/checklist";
import { translate } from "@/lib/banquet/i18n";

export const Route = createFileRoute("/menu-catalog")({
  head: () => ({
    meta: [
      { title: "Menu Catalog — Eternity Banquet" },
      { name: "description", content: "All vegetarian dishes served at Eternity Banquet." },
    ],
    links: canonicalLinks("/menu-catalog"),
  }),
  component: MenuCatalog,
});

function MenuCatalog() {
  return (
    <Section h1 eyebrow="Our Menu" title="Menu catalog" subtitle="Every dish, by category." center>
      <div className="mx-auto max-w-5xl space-y-6 text-left">
        {BANQUET_CHECKLIST_CATEGORIES.map((category) => (
          <section key={category.slug} className="rounded-2xl border border-border bg-card p-5">
            <h2 className="font-display text-2xl font-bold text-primary">{category.name}</h2>
            {checklistItemGroups(category)
              .filter((group) => !group.name?.startsWith("Non-Veg"))
              .map((group) => (
                <div key={group.name ?? category.slug} className="mt-3">
                  {group.name && (
                    <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-gold-text">
                      {group.name}
                    </h3>
                  )}
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {group.items
                      // the staff checklist also lists non-veg dishes
                      .filter((item) => !item.startsWith("Chicken"))
                      .map((item) => (
                        <li
                          key={item}
                          className="rounded-full border border-border px-3 py-1 text-sm"
                        >
                          {translate(item, "en")}
                        </li>
                      ))}
                  </ul>
                </div>
              ))}
          </section>
        ))}
      </div>
    </Section>
  );
}
