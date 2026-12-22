import { useLanguage } from "../i18n/LanguageContext";

export function ThinkingRing() {
  const { t } = useLanguage();

  return (
    <div
      className="mt-6 flex items-center gap-4 rounded-xl border border-indigo-500/30 bg-slate-950/85 px-4 py-3.5"
      role="status"
      aria-live="polite"
    >
      <div className="relative flex h-11 w-11 shrink-0 items-center justify-center">
        <svg
          className="h-11 w-11 animate-spin motion-reduce:animate-none text-indigo-400 drop-shadow-[0_0_8px_rgba(129,140,248,0.55)]"
          viewBox="0 0 48 48"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="24"
            cy="24"
            r="20"
            stroke="currentColor"
            strokeOpacity="0.2"
            strokeWidth="2.5"
          />
          <circle
            cx="24"
            cy="24"
            r="20"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray="28 98"
          />
        </svg>
        <span className="absolute h-2.5 w-2.5 rounded-full bg-emerald-400/90 shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
      </div>

      <div className="min-w-0">
        <p className="text-sm font-semibold text-white">{t("thinking")}</p>
        <p className="text-xs text-slate-400">{t("thinkingHint")}</p>
      </div>
    </div>
  );
}
