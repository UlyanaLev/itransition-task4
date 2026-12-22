import { useEffect, useState } from "react";
import { useLanguage } from "../i18n/LanguageContext";
import type { HmacCommitment } from "../types/game";
import { verifyCommitment } from "../utils/hmac";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faKey } from "@fortawesome/free-solid-svg-icons";

interface HmacVerifierProps {
  commitment: HmacCommitment | null;
  revealed: boolean;
}

const INPUT_CLS =
  "mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-slate-200 disabled:opacity-50";

export function HmacVerifier({ commitment, revealed }: HmacVerifierProps) {
  const { t } = useLanguage();
  const [form, setForm] = useState({ hmac: "", key: "", move: "" });
  const [status, setStatus] = useState<"idle" | "valid" | "invalid">("idle");

  useEffect(() => {
    setStatus("idle");
    if (!commitment) return;
    setForm({
      hmac: commitment.hmacHex,
      key: revealed ? commitment.secretKeyHex : "",
      move: revealed ? commitment.computerMoveName : "",
    });
  }, [commitment, revealed]);

  if (!commitment) return null;

  const setField = (field: "hmac" | "key" | "move") => (value: string) => {
    setStatus("idle");
    setForm((previousForm) => ({ ...previousForm, [field]: value }));
  };

  async function handleVerify() {
    const { hmac, key, move } = form;
    if (!hmac.trim() || !key.trim() || !move.trim()) {
      return setStatus("invalid");
    }
    try {
      const isValid = await verifyCommitment(key, move, hmac);
      setStatus(isValid ? "valid" : "invalid");
    } catch {
      setStatus("invalid");
    }
  }

  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900/90 p-5 text-left space-y-4">
      <div className="flex items-center justify-between gap-2">
        <h2 className="flex min-w-0 items-center gap-2 text-sm font-semibold uppercase tracking-wide text-slate-200">
          <FontAwesomeIcon
            icon={faKey}
            className="shrink-0 text-amber-300/90"
          />
          <span className="min-w-0 flex-1 truncate">{t("hmacTitle")}</span>
        </h2>
        <span className="shrink-0 whitespace-nowrap rounded-full border border-slate-700 bg-slate-800 px-2.5 py-1 text-xs text-slate-300">
          {revealed ? t("keyRevealed") : t("locked")}
        </span>
      </div>

      <p className="text-xs leading-relaxed text-slate-400">
        {t("hmacHelpHint")}
      </p>

      <div className="space-y-3 text-xs">
        <label className="block text-slate-400">
          {t("commitment")}
          <input
            value={form.hmac}
            onChange={(event) => setField("hmac")(event.target.value)}
            className={INPUT_CLS}
          />
        </label>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block text-slate-400">
            {t("secretKey")}
            <input
              value={form.key}
              disabled={!revealed}
              placeholder={revealed ? "" : t("secretKeyPlaceholder")}
              onChange={(event) => setField("key")(event.target.value)}
              className={INPUT_CLS}
            />
          </label>
          <label className="block text-slate-400">
            {t("computerMove")}
            <input
              value={form.move}
              disabled={!revealed}
              placeholder={revealed ? "" : t("computerMovePlaceholder")}
              onChange={(event) => setField("move")(event.target.value)}
              className={INPUT_CLS}
            />
          </label>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={handleVerify}
          className="rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-medium text-white hover:bg-indigo-500 cursor-pointer"
        >
          {t("verifyHmac")}
        </button>
        {status !== "idle" && (
          <span
            className={`text-xs font-medium ${status === "valid" ? "text-emerald-400" : "text-rose-400"}`}
          >
            {status === "valid" ? t("verified") : t("mismatch")}
          </span>
        )}
      </div>
    </section>
  );
}
