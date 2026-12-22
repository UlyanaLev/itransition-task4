import { useLanguage } from "../i18n/LanguageContext";
import type { MoveItem } from "../types/game";

interface MoveGridProps {
    moves: MoveItem[];
    selectedMoveId: string | null;
    disabled: boolean;
    onSelect: (move: MoveItem) => void;
}

export function MoveGrid({
    moves,
    selectedMoveId,
    disabled,
    onSelect,
}: MoveGridProps) {
    const { t } = useLanguage();
    return (
        <div>
            <h2 className="text-xs font-medium leading-relaxed text-slate-300">
                {t("chooseMove")}
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-500">
                {t("moveOrderHint")}
            </p>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {moves.map((move) => {
                    const isSelected = selectedMoveId === move.id;
                    return (
                        <button
                            key={move.id}
                            type="button"
                            disabled={disabled}
                            onClick={() => onSelect(move)}
                            className={`rounded-xl border px-4 py-4 text-center font-semibold transition duration-150 cursor-pointer disabled:cursor-default enabled:hover:-translate-y-0.5 enabled:active:translate-y-0 ${
                                isSelected
                                    ? "border-indigo-400 bg-indigo-500/20 text-white shadow-[0_0_16px_rgba(99,102,241,0.28)]"
                                    : "border-slate-700 bg-slate-800/80 text-slate-100 hover:border-indigo-500/70 hover:bg-slate-800 disabled:opacity-60"
                            }`}
                        >
                            {move.name}
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
