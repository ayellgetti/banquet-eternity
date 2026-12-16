import { createFileRoute } from "@tanstack/react-router";
import { Copy, FileText, Link2 } from "lucide-react";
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

const MENU_PDF_PATH = "/Eternity-Menu.pdf";
const MENU_PDF_NAME = "Eternity Banquet Menu.pdf";

/** Sends the PDF file itself through the phone's share sheet (pick WhatsApp); falls back to a link. */
async function shareMenuPdf() {
  const url = new URL(MENU_PDF_PATH, window.location.origin).href;
  try {
    const blob = await (await fetch(MENU_PDF_PATH)).blob();
    const file = new File([blob], MENU_PDF_NAME, { type: "application/pdf" });
    if (navigator.canShare?.({ files: [file] })) {
      await navigator.share({ files: [file], title: "Eternity Banquet Menu" });
      return;
    }
  } catch (error) {
    if ((error as Error).name === "AbortError") return; // user closed the share sheet
  }
  // Desktop browsers cannot attach files to WhatsApp: send the link instead.
  window.open(
    `https://wa.me/?text=${encodeURIComponent(`Eternity Banquet Menu: ${url}`)}`,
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

  const copyMenuLink = async () => {
    const url = new URL(MENU_PDF_PATH, window.location.origin).href;
    if (await copyToClipboard(url)) toast.success(t("Menu link copied"));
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

        <section
          aria-labelledby="menu-pdf-title"
          className="flex flex-col gap-3 rounded-2xl border border-amber-200 bg-amber-50/60 p-4 sm:flex-row sm:items-center"
        >
          <a
            href={MENU_PDF_PATH}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-w-0 flex-1 items-center gap-3"
          >
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white text-amber-700">
              <FileText className="h-5 w-5" />
            </span>
            <span className="min-w-0">
              <span id="menu-pdf-title" className="block font-semibold text-amber-800">
                {t("Menu PDF")}
              </span>
              <span className="block text-sm text-stone-500">{t("Tap to view · 2 pages")}</span>
            </span>
          </a>
          <div className="flex gap-2">
            <Button
              type="button"
              variant="outline"
              className="h-11 flex-1 rounded-full border-amber-200 px-4 sm:flex-none"
              onClick={() => void copyMenuLink()}
            >
              <Link2 className="h-4 w-4" />
              {t("Copy link")}
            </Button>
            <Button
              type="button"
              className="h-11 flex-1 rounded-full bg-amber-400 px-4 font-semibold text-stone-900 hover:bg-amber-500 sm:flex-none"
              onClick={() => void shareMenuPdf()}
            >
              <FileText className="h-4 w-4" />
              {t("Send PDF")}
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
