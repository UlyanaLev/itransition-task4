import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { TRANSLATIONS, type Locale, type TranslationKey } from "./translations";

const STORAGE_KEY = "rps-arena-locale";

interface LanguageContextValue {
  locale: Locale;
  toggleLocale: () => void;
  t: (key: TranslationKey) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function getInitialLocale(): Locale {
  if (typeof window === "undefined") return "en";
  const saved = window.localStorage.getItem(STORAGE_KEY);
  return saved === "ru" || saved === "en" ? saved : "en";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>(getInitialLocale);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, locale);
  }, [locale]);

  const toggleLocale = () => {
    setLocale((previousLocale) =>
      previousLocale === "en" ? "ru" : "en",
    );
  };

  const t = (key: TranslationKey) => TRANSLATIONS[locale][key];

  return (
    <LanguageContext.Provider value={{ locale, toggleLocale, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const languageContext = useContext(LanguageContext);
  if (!languageContext)
    throw new Error("useLanguage must be used within LanguageProvider");
  return languageContext;
}
