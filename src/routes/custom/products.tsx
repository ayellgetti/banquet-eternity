import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { ActionBar, AppShell } from "@/components/banquet/app-shell";
import {
  PROCUREMENT_CATEGORIES,
  PROCUREMENT_ITEMS,
  procurementDisplayName,
  procurementItemsByCategory,
} from "@/lib/banquet/procurement";
import { useI18n } from "@/lib/banquet/i18n";

export const Route = createFileRoute("/custom/products")({
  head: () => ({
    meta: [
      { title: "Product List — Eternity Banquet" },
      { name: "description", content: "All products available in the banquet order." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ProductList,
});

/** Every product of the order page; prints as a 3-column sheet sized to fit two A4 pages. */
function ProductList() {
  const { t, lang } = useI18n();
  return (
    <AppShell title="Product List" className="product-sheet">
      <div className="mx-auto w-full rounded-2xl border border-amber-100 bg-white p-4 sm:p-6 max-sm:rounded-none max-sm:border-0 max-sm:pb-0 print:rounded-none print:border-0 print:p-0">
        <h1 className="font-display text-xl font-semibold tracking-tight text-amber-700 sm:text-2xl print:text-sm print:leading-tight">
          {t("Product List")}
        </h1>
        <p className="mt-1 text-xs text-stone-500 print:mt-0 print:text-[7px] print:leading-tight">
          {lang === "hi"
            ? `${PROCUREMENT_ITEMS.length} प्रोडक्ट, ${PROCUREMENT_CATEGORIES.length} श्रेणियाँ`
            : `${PROCUREMENT_ITEMS.length} products in ${PROCUREMENT_CATEGORIES.length} categories`}
        </p>

        <div className="mt-4 gap-6 sm:columns-2 lg:columns-3 print:mt-2 print:columns-3 print:gap-5">
          {PROCUREMENT_CATEGORIES.map((category) => {
            const items = procurementItemsByCategory(category);
            return (
              <section key={category} className="mb-4 print:mb-2.5">
                <h2 className="break-after-avoid border-b border-amber-200 pb-1 text-sm font-semibold text-amber-800 print:pb-0 print:text-[10.5px] print:leading-snug">
                  {t(category)} <span className="font-normal text-stone-400">({items.length})</span>
                </h2>
                <ul className="mt-1 print:mt-0.5">
                  {items.map((entry) => (
                    <li
                      key={entry.id}
                      className="flex items-baseline gap-2 break-inside-avoid py-1 text-sm text-stone-700 print:gap-1 print:py-0 print:text-[9.5px] print:leading-[1.4]"
                    >
                      <span className="min-w-0 flex-1">{procurementDisplayName(entry, lang)}</span>
                      <span className="shrink-0 text-xs text-stone-400 print:text-[8px] print:leading-[1.4]">
                        {t(entry.unit)}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>

        <ActionBar>
          <Button
            type="button"
            className="rounded-full bg-amber-400 font-semibold text-stone-900 hover:bg-amber-500"
            onClick={() => window.print()}
          >
            {t("Print list")}
          </Button>
        </ActionBar>
      </div>
    </AppShell>
  );
}
