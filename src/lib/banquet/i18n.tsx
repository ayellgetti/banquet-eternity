import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { HI } from "./hi";

/** Language of the staff screens. */
export type UiLang = "en" | "hi";
/** Language of the WhatsApp texts: English only, "English (हिंदी)", or Hindi only. */
export type MsgLang = "en" | "both" | "hi";

export const MSG_LANG_OPTIONS: readonly { value: MsgLang; label: string }[] = [
  { value: "en", label: "English" },
  { value: "both", label: "English (हिंदी)" },
  { value: "hi", label: "हिंदी" },
];

const DEVANAGARI_PAREN = /\(\s*[ऀ-ॿ]/;

/**
 * Splits "English (हिंदी)" into its parts. The Hindi is the bracket that starts with Devanagari;
 * anything after it (e.g. "(A/S/K)") stays with both languages.
 */
export function splitBilingual(text: string): { en: string; hi: string } | undefined {
  const start = text.search(DEVANAGARI_PAREN);
  if (start < 0) return undefined;
  let depth = 0;
  let end = -1;
  for (let index = start; index < text.length; index += 1) {
    if (text[index] === "(") depth += 1;
    else if (text[index] === ")") {
      depth -= 1;
      if (depth === 0) {
        end = index;
        break;
      }
    }
  }
  if (end < 0) return undefined;
  const before = text.slice(0, start).trim();
  const after = text.slice(end + 1).trim();
  const hi = text.slice(start + 1, end).trim();
  return {
    en: [before, after].filter(Boolean).join(" "),
    hi: [hi, after].filter(Boolean).join(" "),
  };
}

/** Text in the wanted language: dictionary first, then an embedded "English (हिंदी)"; otherwise unchanged. */
export function translate(text: string, mode: MsgLang): string {
  if (mode === "en" && !DEVANAGARI_PAREN.test(text)) return text;
  const hindi = HI[text];
  if (hindi) return mode === "en" ? text : mode === "hi" ? hindi : `${text} (${hindi})`;
  const parts = splitBilingual(text);
  if (!parts) return text;
  return mode === "en" ? parts.en : mode === "hi" ? parts.hi : text;
}

/** Everything translate() can match, so a search box finds an item by either language. */
export function searchText(text: string): string {
  return `${translate(text, "en")} ${translate(text, "hi")}`.toLowerCase();
}

export function messageTranslator(mode: MsgLang): (text: string) => string {
  return (text) => translate(text, mode);
}

const STORAGE_KEY = "banquet-lang";

type Stored = { ui: UiLang; msg: MsgLang };

type I18n = {
  lang: UiLang;
  setLang: (lang: UiLang) => void;
  msgLang: MsgLang;
  setMsgLang: (lang: MsgLang) => void;
  /** Screen text in the chosen language. */
  t: (text: string) => string;
};

const I18nContext = createContext<I18n | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<Stored>({ ui: "en", msg: "both" });

  // Read after mount so the server and first client render agree.
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null") as Stored | null;
      if (saved) setState((current) => ({ ...current, ...saved }));
    } catch {
      // private mode or bad value: keep defaults
    }
  }, []);

  const update = useCallback((patch: Partial<Stored>) => {
    setState((current) => {
      const next = { ...current, ...patch };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // storage unavailable: choice lasts for this visit only
      }
      return next;
    });
  }, []);

  const value = useMemo<I18n>(
    () => ({
      lang: state.ui,
      setLang: (ui) => update({ ui }),
      msgLang: state.msg,
      setMsgLang: (msg) => update({ msg }),
      t: (text) => translate(text, state.ui),
    }),
    [state, update],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18n {
  const context = useContext(I18nContext);
  if (!context) throw new Error("useI18n must be used inside I18nProvider");
  return context;
}
