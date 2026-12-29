import { createFileRoute } from "@tanstack/react-router";
import { Copy, FileText, Images, Link2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { AppShell } from "@/components/banquet/app-shell";
import { MessageLangPicker } from "@/components/banquet/message-lang-picker";
import { copyToClipboard } from "@/lib/banquet/clipboard";
import { READY_MESSAGES } from "@/lib/banquet/messages";
import { cn } from "@/lib/utils";
import { useI18n } from "@/lib/banquet/i18n";

export const Route = createFileRoute("/custom/messages")({
  head: () => ({
    meta: [
      { title: "Ready Messages — Eternity Banquet" },
      { name: "description", content: "Ready-to-send WhatsApp messages." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ReadyMessages,
});

const MENU_PDFS = [
  {
    id: "menu-pdf",
    title: "Menu PDF",
    hint: "Tap to view · 2 pages",
    path: "/Eternity-Menu.pdf",
    name: "Eternity Banquet Menu",
  },
  {
    id: "nonveg-menu-pdf",
    title: "Non-Veg Menu PDF",
    hint: "Tap to view · 1 page",
    path: "/Eternity-NonVeg-Menu.pdf",
    name: "Eternity Banquet Non-Veg Menu",
  },
  {
    id: "delivery-menu-pdf",
    title: "Delivery Menu PDF",
    hint: "Tap to view · 15 pages",
    path: "/Eternity-Delivery-Menus.pdf",
    name: "Eternity Banquet Delivery Menus",
  },
  {
    id: "delivery-pamphlet-pdf",
    title: "Delivery Pamphlet PDF",
    hint: "Tap to view · 1 page",
    path: "/Eternity-Delivery-Pamphlet.pdf",
    name: "Eternity Banquet Delivery Pamphlet",
  },
  {
    id: "delivery-trifold-pdf",
    title: "Delivery Trifold PDF",
    hint: "Tap to view · 3 pages",
    path: "/Eternity-Delivery-Trifold.pdf",
    name: "Eternity Banquet Delivery Trifold",
  },
  {
    id: "delivery-ads-pdf",
    title: "Delivery Ads PDF",
    hint: "Tap to view · 11 pages",
    path: "/Eternity-Delivery-Ads.pdf",
    name: "Eternity Banquet Delivery Ads",
  },
] as const;

type MenuPdf = (typeof MENU_PDFS)[number];

const MENU_LINKS = [
  { title: "Menu Catalog", url: "/menu-catalog" },
  { title: "Menu Packages", url: "/packages" },
] as const;

const HALL_PHOTOS = ["/hall/eternity-hall-stage.jpg", "/hall/eternity-hall-seating.jpg"];
const GALLERY_PATH = "/gallery";

/** Sends the files themselves through the phone's share sheet (pick WhatsApp); falls back to a link. */
async function shareFiles(paths: readonly string[], title: string, linkPath: string) {
  try {
    const files = await Promise.all(
      paths.map(async (path) => {
        const response = await fetch(path);
        if (!response.ok) throw new Error(`Missing file: ${path}`);
        const blob = await response.blob();
        return new File([blob], path.split("/").pop()!, { type: blob.type });
      }),
    );
    if (navigator.canShare?.({ files })) {
      await navigator.share({ files, title });
      return;
    }
  } catch (error) {
    if ((error as Error).name === "AbortError") return; // user closed the share sheet
  }
  // Desktop browsers cannot attach files to WhatsApp: send the link instead.
  const url = new URL(linkPath, window.location.origin).href;
  window.open(
    `https://wa.me/?text=${encodeURIComponent(`${title}: ${url}`)}`,
    "_blank",
    "noopener,noreferrer",
  );
}

function ReadyMessages() {
  const { t, msgLang } = useI18n();
  const copy = async (text: string) => {
    if (await copyToClipboard(text)) toast.success(t("Message copied"));
    else toast.error(t("Unable to copy message"));
  };

  const copyLink = async (path: string, done: string) => {
    const url = new URL(path, window.location.origin).href;
    if (await copyToClipboard(url)) toast.success(t(done));
    else toast.error(t("Unable to copy link"));
  };

  return (
    <AppShell title="Ready Messages">
      <div className="space-y-4 px-4 py-6 sm:px-0">
        <div>
          <h1 className="font-display text-2xl font-semibold tracking-tight text-stone-800">
            {t("Ready Messages")}
          </h1>
          <p className="mt-1 text-sm text-stone-500">{t("Copy and paste into WhatsApp.")}</p>
          <div className="mt-3">
            <MessageLangPicker />
          </div>
        </div>

        {MENU_PDFS.map((pdf) => (
          <section
            key={pdf.id}
            aria-labelledby={`${pdf.id}-title`}
            className="flex flex-col gap-3 rounded-2xl border border-amber-200 bg-amber-50/60 p-4 sm:flex-row sm:items-center"
          >
            <a
              href={pdf.path}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-w-0 flex-1 items-center gap-3"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white text-amber-700">
                <FileText className="h-5 w-5" />
              </span>
              <span className="min-w-0">
                <span id={`${pdf.id}-title`} className="block font-semibold text-amber-800">
                  {t(pdf.title)}
                </span>
                <span className="block text-sm text-stone-500">{t(pdf.hint)}</span>
              </span>
            </a>
            <div className="flex gap-2">
              <Button
                type="button"
                variant="outline"
                className="h-11 flex-1 rounded-full border-amber-200 px-4 sm:flex-none"
                onClick={() => void copyLink(pdf.path, "Menu link copied")}
              >
                <Link2 className="h-4 w-4" />
                {t("Copy link")}
              </Button>
              <Button
                type="button"
                className="h-11 flex-1 rounded-full bg-amber-400 px-4 font-semibold text-stone-900 hover:bg-amber-500 sm:flex-none"
                onClick={() => void shareFiles([pdf.path], pdf.name, pdf.path)}
              >
                <FileText className="h-4 w-4" />
                {t("Send PDF")}
              </Button>
            </div>
          </section>
        ))}

        {MENU_LINKS.map((link) => (
          <section
            key={link.url}
            aria-label={t(link.title)}
            className="flex items-center gap-3 rounded-2xl border border-amber-200 bg-amber-50/60 p-4"
          >
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 min-w-0 flex-1 items-center font-semibold text-amber-800 underline"
            >
              {t(link.title)}
            </a>
            <Button
              type="button"
              variant="outline"
              className="h-11 shrink-0 rounded-full border-amber-200 px-4"
              onClick={() => void copyLink(link.url, "Menu link copied")}
            >
              <Link2 className="h-4 w-4" />
              {t("Copy link")}
            </Button>
          </section>
        ))}

        <section
          aria-labelledby="hall-photos-title"
          className="flex flex-col gap-3 rounded-2xl border border-amber-200 bg-amber-50/60 p-4 sm:flex-row sm:items-center"
        >
          <a href={GALLERY_PATH} target="_blank" className="flex min-w-0 flex-1 items-center gap-3">
            {HALL_PHOTOS.map((photo) => (
              <img key={photo} src={photo} alt="" className="h-11 w-16 rounded-xl object-cover" />
            ))}
            <span id="hall-photos-title" className="block font-semibold text-amber-800">
              {t("Hall Photos")}
            </span>
          </a>
          <div className="flex gap-2">
            <Button
              type="button"
              variant="outline"
              className="h-11 flex-1 rounded-full border-amber-200 px-4 sm:flex-none"
              onClick={() => void copyLink(GALLERY_PATH, "Gallery link copied")}
            >
              <Link2 className="h-4 w-4" />
              {t("Copy link")}
            </Button>
            <Button
              type="button"
              className="h-11 flex-1 rounded-full bg-amber-400 px-4 font-semibold text-stone-900 hover:bg-amber-500 sm:flex-none"
              onClick={() =>
                void shareFiles(HALL_PHOTOS, "Eternity Banquet Hall Photos", GALLERY_PATH)
              }
            >
              <Images className="h-4 w-4" />
              {t("Send photos")}
            </Button>
          </div>
        </section>

        <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-2">
          {READY_MESSAGES.map((message) => (
            <section
              key={message.id}
              aria-labelledby={`${message.id}-title`}
              className={cn(
                "rounded-2xl border border-amber-200 bg-amber-50/60 p-4",
                message.wide && "md:col-span-2",
                // keeps it under Optional Decorations in the two-column layout
                message.id === "package-includes" && "md:col-start-2",
              )}
            >
              <div className="flex items-center justify-between gap-3">
                <h2 id={`${message.id}-title`} className="text-base font-semibold text-amber-800">
                  {t(message.title)}
                </h2>
                <Button
                  type="button"
                  className="h-11 shrink-0 rounded-full bg-amber-400 px-5 font-semibold text-stone-900 hover:bg-amber-500"
                  onClick={() => void copy(message.text(msgLang))}
                >
                  <Copy className="h-4 w-4" />
                  {t("Copy")}
                </Button>
              </div>
              <p
                className={cn(
                  "mt-3 whitespace-pre-wrap break-words rounded-xl bg-white p-3 text-sm leading-relaxed text-stone-700",
                  message.wide && "md:columns-2 md:gap-8",
                )}
              >
                {message.text(msgLang)}
              </p>
            </section>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
