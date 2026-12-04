import { createFileRoute } from "@tanstack/react-router";
import { Copy } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { AppShell } from "@/components/banquet/app-shell";
import { copyToClipboard } from "@/lib/banquet/clipboard";
import { READY_MESSAGES } from "@/lib/banquet/messages";
import { cn } from "@/lib/utils";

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

function ReadyMessages() {
  const copy = async (text: string) => {
    if (await copyToClipboard(text)) toast.success("Message copied");
    else toast.error("Unable to copy message");
  };

  return (
    <AppShell title="Ready Messages">
      <div className="space-y-4 px-4 py-6 sm:px-0">
        <div>
          <h1 className="font-display text-2xl font-semibold tracking-tight text-stone-800">
            Ready Messages
          </h1>
          <p className="mt-1 text-sm text-stone-500">Copy and paste into WhatsApp.</p>
        </div>

        <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-2">
          {READY_MESSAGES.map((message) => (
            <section
              key={message.id}
              aria-labelledby={`${message.id}-title`}
              className={cn(
                "rounded-2xl border border-amber-200 bg-amber-50/60 p-4",
                message.wide && "md:col-span-2",
              )}
            >
              <div className="flex items-center justify-between gap-3">
                <h2 id={`${message.id}-title`} className="text-base font-semibold text-amber-800">
                  {message.title}
                </h2>
                <Button
                  type="button"
                  className="h-11 shrink-0 rounded-full bg-amber-400 px-5 font-semibold text-stone-900 hover:bg-amber-500"
                  onClick={() => void copy(message.text)}
                >
                  <Copy className="h-4 w-4" />
                  Copy
                </Button>
              </div>
              <p
                className={cn(
                  "mt-3 whitespace-pre-wrap break-words rounded-xl bg-white p-3 text-sm leading-relaxed text-stone-700",
                  message.wide && "md:columns-2 md:gap-8",
                )}
              >
                {message.text}
              </p>
            </section>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
