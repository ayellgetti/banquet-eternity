import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { AppShell, STAFF_TOOLS } from "@/components/banquet/app-shell";
import { useI18n } from "@/lib/banquet/i18n";

export const Route = createFileRoute("/custom/index")({
  head: () => ({
    meta: [
      { title: "Staff Tools — Eternity Banquet" },
      { name: "description", content: "Eternity Banquet staff tools." },
      { name: "robots", content: "noindex" },
      { name: "theme-color", content: "#fbf8f3" },
    ],
  }),
  component: StaffHome,
});

function StaffHome() {
  const { t } = useI18n();
  return (
    <AppShell title="Eternity Banquet" showBack={false}>
      <div className="px-4 py-6 sm:px-0">
        <h1 className="font-display text-2xl font-semibold tracking-tight text-stone-800">
          {t("What do you want to do?")}
        </h1>
        <p className="mt-1 text-sm text-stone-500">{t("Choose a tool to get started.")}</p>

        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {STAFF_TOOLS.map(({ to, title, description, icon: Icon }) => (
            <li key={to}>
              <Link
                to={to}
                className="flex items-center gap-4 rounded-2xl border border-amber-100 bg-white p-4 shadow-[0_8px_24px_-16px_rgba(120,90,40,0.35)] transition active:scale-[0.98] sm:flex-col sm:items-start sm:p-6"
              >
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-amber-100 text-amber-700">
                  <Icon className="h-7 w-7" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-lg font-semibold text-stone-800">{t(title)}</span>
                  <span className="mt-0.5 block text-sm text-stone-500">{t(description)}</span>
                </span>
                <ChevronRight className="h-5 w-5 shrink-0 text-stone-400 sm:hidden" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </AppShell>
  );
}
