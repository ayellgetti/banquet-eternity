import { MSG_LANG_OPTIONS, useI18n, type MsgLang } from "@/lib/banquet/i18n";
import { cn } from "@/lib/utils";

/** English / English (हिंदी) / हिंदी choice for the text that goes out on WhatsApp. */
export function MessageLangPicker({ onChange }: { onChange?: (mode: MsgLang) => void }) {
  const { msgLang, setMsgLang, t } = useI18n();
  return (
    <div
      role="radiogroup"
      aria-label={t("Message language")}
      className="flex flex-wrap items-center gap-2"
    >
      <span className="text-xs font-medium text-stone-600">{t("Message language")}:</span>
      <div className="inline-flex overflow-hidden rounded-full border border-amber-200 bg-white">
        {MSG_LANG_OPTIONS.map((option) => (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={msgLang === option.value}
            onClick={() => {
              setMsgLang(option.value);
              onChange?.(option.value);
            }}
            className={cn(
              "h-8 px-3 text-xs font-medium",
              msgLang === option.value ? "bg-amber-400 text-stone-900" : "text-stone-600",
            )}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}
