import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import {
  ChevronLeft,
  ClipboardCheck,
  House,
  ListChecks,
  Megaphone,
  MessageSquarePlus,
  Phone,
  ShoppingCart,
} from "lucide-react";
import { useI18n } from "@/lib/banquet/i18n";
import { cn } from "@/lib/utils";

export const STAFF_TOOLS = [
  {
    to: "/custom/enquiry",
    label: "Enquiry",
    title: "Enquiry",
    description: "Add a new customer event enquiry",
    icon: MessageSquarePlus,
  },
  {
    to: "/custom/checklist",
    label: "Checklist",
    title: "Event Checklist",
    description: "Event day manager handover checklist",
    icon: ClipboardCheck,
  },
  {
    to: "/custom/order",
    label: "Order",
    title: "Product Order",
    description: "Product order list for suppliers",
    icon: ShoppingCart,
  },
  {
    to: "/custom/messages",
    label: "Messages",
    title: "Ready Messages",
    description: "Offers and texts to copy for WhatsApp",
    icon: Megaphone,
  },
  {
    to: "/custom/products",
    label: "Products",
    title: "Product List",
    description: "All product list",
    icon: ListChecks,
    inTabs: false,
  },
  {
    to: "/custom/contacts",
    label: "Contacts",
    title: "Contacts",
    description: "Call or WhatsApp staff and vendors",
    icon: Phone,
  },
] as const;

// Six tabs fit a 320px phone; extra tools stay on the menu page only.
const TABS = [
  { to: "/custom/index", label: "Home", icon: House },
  ...STAFF_TOOLS.filter((tool) => !("inTabs" in tool)),
] as const;

/** Mobile-app style frame for the staff tools: sticky top bar, bottom tab bar on phones. */
export function AppShell({
  title,
  showBack = true,
  className,
  children,
}: {
  title: string;
  showBack?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const { t, lang, setLang } = useI18n();
  return (
    <div
      className={cn(
        "banquet-app min-h-dvh bg-[#fbf8f3] text-stone-800 print:min-h-0 print:bg-white",
        className,
      )}
    >
      <header className="sticky top-0 z-30 border-b border-amber-100 bg-white/95 pt-[env(safe-area-inset-top)] backdrop-blur print:hidden">
        <div className="mx-auto flex h-14 w-full max-w-5xl items-center gap-1 px-2">
          {showBack ? (
            <Link
              to="/custom/index"
              aria-label={t("Back to menu")}
              className="grid h-11 w-11 place-items-center rounded-full text-amber-700 hover:bg-amber-50"
            >
              <ChevronLeft className="h-6 w-6" />
            </Link>
          ) : (
            <span className="w-3" />
          )}
          <span className="truncate font-display text-lg font-semibold text-amber-700">
            {t(title)}
          </span>
          <div
            role="group"
            aria-label={t("Language")}
            className="ml-auto inline-flex overflow-hidden rounded-full border border-amber-200 text-xs font-semibold"
          >
            {(["en", "hi"] as const).map((code) => (
              <button
                key={code}
                type="button"
                aria-pressed={lang === code}
                onClick={() => setLang(code)}
                className={cn(
                  "h-8 px-3",
                  lang === code ? "bg-amber-400 text-stone-900" : "bg-white text-stone-600",
                )}
              >
                {code === "en" ? "English" : "हिंदी"}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl pb-[calc(4rem+env(safe-area-inset-bottom))] sm:px-3 sm:py-4 md:pb-8 print:max-w-none print:p-0">
        {children}
      </main>

      <nav
        aria-label={t("Staff tools")}
        className="fixed inset-x-0 bottom-0 z-30 border-t border-amber-100 bg-white pb-[env(safe-area-inset-bottom)] md:hidden print:hidden"
      >
        <ul
          className="grid h-16"
          style={{ gridTemplateColumns: `repeat(${TABS.length}, minmax(0, 1fr))` }}
        >
          {TABS.map(({ to, label, icon: Icon }) => (
            <li key={to}>
              <Link
                to={to}
                className="flex h-full flex-col items-center justify-center gap-0.5 text-[10px] font-medium text-stone-500"
                activeProps={{ className: "text-amber-700", "aria-current": "page" }}
              >
                <Icon className="h-5 w-5" />
                {t(label)}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}

/** Page actions: pinned above the tab bar on phones, inline on larger screens. */
export function ActionBar({ children }: { children: ReactNode }) {
  return (
    <div className="sticky bottom-[calc(4rem+env(safe-area-inset-bottom))] z-20 -mx-4 mt-4 flex gap-2 border-t border-amber-100 bg-white/95 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6 md:static md:mx-0 md:justify-end md:border-0 md:bg-transparent md:px-0 md:py-0 md:backdrop-blur-none print:hidden [&>button]:h-11 [&>button]:min-w-0 [&>button]:flex-1 [&>button]:px-2 md:[&>button]:h-9 md:[&>button]:flex-none md:[&>button]:px-5">
      {children}
    </div>
  );
}

/**
 * "+ Add" row of a section: sticks just above the ActionBar while that section is on screen.
 * Offset = tab bar (4rem) + ActionBar (h-11 + py-3 + 1px border) + 0.5rem gap.
 */
export const STICKY_ADD_CLASS =
  "sticky bottom-[calc(8.75rem+1px+env(safe-area-inset-bottom))] z-10 mt-2 flex justify-end md:bottom-3 print:hidden";
