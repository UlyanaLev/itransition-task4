import { useLanguage } from "../i18n/LanguageContext";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGear, faHatWizard } from "@fortawesome/free-solid-svg-icons";

interface HeaderProps {
  movesCount: number;
  onOpenHelp: () => void;
  onOpenSettings: () => void;
}

export function Header({
  movesCount,
  onOpenHelp,
  onOpenSettings,
}: HeaderProps) {
  const { locale, toggleLocale, t } = useLanguage();

  return (
    <header className="flex flex-col gap-3 rounded-2xl border border-slate-800 bg-slate-900 p-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:p-5">
      <div className="min-w-0">
        <h1 className="flex items-center gap-2.5 text-xl font-bold tracking-tight text-white sm:text-2xl">
          <FontAwesomeIcon icon={faHatWizard} className="text-indigo-400" />
          <span>{t("title")}</span>
        </h1>
        <p className="text-xs text-slate-400">
          {t("activeMoves")}{" "}
          <span className="font-semibold text-slate-200">{movesCount}</span>{" "}
          {t("oddHint")}
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-2 sm:shrink-0">
        <button
          type="button"
          onClick={toggleLocale}
          className="cursor-pointer whitespace-nowrap rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-xs font-semibold uppercase text-slate-200 transition hover:border-indigo-500/60 hover:bg-slate-700"
        >
          {locale === "en" ? "RU" : "EN"}
        </button>
        <button
          type="button"
          onClick={onOpenHelp}
          className="cursor-pointer whitespace-nowrap rounded-xl border border-indigo-500/40 bg-slate-800 px-3 py-2 text-xs font-medium text-indigo-200 transition hover:border-indigo-400 hover:bg-slate-700 hover:text-white"
        >
          {t("helpTitle")}
        </button>
        <button
          type="button"
          onClick={onOpenSettings}
          aria-label={t("settings")}
          title={t("settings")}
          className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-slate-700 bg-slate-800 text-slate-200 transition hover:border-indigo-500/60 hover:bg-slate-700 hover:text-white"
        >
          <FontAwesomeIcon icon={faGear} className="text-sm" />
        </button>
      </div>
    </header>
  );
}
