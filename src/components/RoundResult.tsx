import type { CSSProperties } from "react";
import { useLanguage } from "../i18n/LanguageContext";
import type { RoundOutcome } from "../types/game";

interface RoundResultProps {
    outcome: RoundOutcome;
    userMoveName: string;
    computerMoveName: string;
    onPlayAgain: () => void;
}

const OUTCOME_BADGE_STYLE: Record<RoundOutcome, string> = {
    win: "border-emerald-400/50 bg-emerald-500/15 text-emerald-300",
    lose: "border-rose-400/50 bg-rose-500/15 text-rose-300",
    draw: "border-amber-400/50 bg-amber-500/15 text-amber-300",
};

const OUTCOME_CARD_STYLE: Record<RoundOutcome, string> = {
    win: "border-emerald-500/40 shadow-[0_0_28px_rgba(16,185,129,0.22)] animate-arena-pop motion-reduce:animate-none",
    lose: "border-rose-500/40 shadow-[0_0_24px_rgba(244,63,94,0.18)] animate-arena-shake motion-reduce:animate-none",
    draw: "border-amber-500/40 shadow-[0_0_22px_rgba(245,158,11,0.15)] animate-arena-pop motion-reduce:animate-none",
};

const WIN_SPARKS: Array<{ x: string; y: string }> = [
    { x: "-28px", y: "-22px" },
    { x: "28px", y: "-24px" },
    { x: "-34px", y: "6px" },
    { x: "34px", y: "8px" },
    { x: "-14px", y: "-32px" },
    { x: "16px", y: "-30px" },
];

export function RoundResult({
    outcome,
    userMoveName,
    computerMoveName,
    onPlayAgain,
}: RoundResultProps) {
    const { t } = useLanguage();
    const outcomeLabel: Record<RoundOutcome, string> = {
        win: t("win"),
        lose: t("lose"),
        draw: t("draw"),
    };
    return (
        <div
            className={`relative mt-6 overflow-hidden rounded-xl border bg-slate-950/85 p-4 space-y-3 ${OUTCOME_CARD_STYLE[outcome]}`}
        >
            <div className="relative inline-flex items-center">
                <div
                    className={`relative z-10 rounded-lg border px-3 py-1 text-sm font-bold ${OUTCOME_BADGE_STYLE[outcome]}`}
                >
                    {outcomeLabel[outcome]}
                </div>
                {outcome === "win" &&
                    WIN_SPARKS.map((spark, index) => (
                        <span
                            key={index}
                            aria-hidden="true"
                            style={
                                {
                                    "--spark-x": spark.x,
                                    "--spark-y": spark.y,
                                } as CSSProperties
                            }
                            className="pointer-events-none absolute left-1/2 top-1/2 h-1.5 w-1.5 rounded-full bg-emerald-300 shadow-[0_0_8px_rgba(110,231,183,0.9)] animate-arena-spark motion-reduce:hidden"
                        />
                    ))}
            </div>
            <div className="grid gap-2 text-sm sm:grid-cols-2">
                <div className="rounded-lg bg-slate-900 px-3 py-2">
                    <span className="text-slate-400">{t("yourMove")} </span>
                    <span className="font-semibold text-white">{userMoveName}</span>
                </div>
                <div className="rounded-lg bg-slate-900 px-3 py-2">
                    <span className="text-slate-400">{t("computerMove")} </span>
                    <span className="font-semibold text-white">{computerMoveName}</span>
                </div>
            </div>
            <p className="text-xs leading-relaxed text-slate-400">
                {t("resultOrderHint")}
            </p>
            <button
                type="button"
                onClick={onPlayAgain}
                className="mt-1 rounded-xl bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-500 transition cursor-pointer"
            >
                {t("playAgain")}
            </button>
        </div>
    );
}
