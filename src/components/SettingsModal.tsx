import { useEffect, useState } from "react";
import { useLanguage } from "../i18n/LanguageContext";
import type { MoveItem } from "../types/game";
import { DEFAULT_MOVES, generateNiceMoveName } from "../utils/gameLogic";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWandMagicSparkles } from "@fortawesome/free-solid-svg-icons";

interface SettingsModalProps {
        isOpen: boolean;
        moves: MoveItem[];
        onClose: () => void;
        onSave: (nextMoves: MoveItem[]) => void;
}

const makeId = () =>
        `move-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;

export function SettingsModal({
        isOpen,
        moves,
        onClose,
        onSave,
}: SettingsModalProps) {
        const { t } = useLanguage();
        const [draft, setDraft] = useState<MoveItem[]>(moves);
        const [drag, setDrag] = useState<{
                from: number | null;
                over: number | null;
        }>({ from: null, over: null });
        const [error, setError] = useState<string | null>(null);

        useEffect(() => {
                if (isOpen) {
                        setDraft(moves.map((move) => ({ ...move })));
                        setError(null);
                        setDrag({ from: null, over: null });
                }
        }, [isOpen, moves]);

        if (!isOpen) return null;

        const addPair = () => {
                setError(null);
                setDraft((previousDraft) => {
                        const names = previousDraft.map((move) => move.name);
                        const firstName = generateNiceMoveName(names);
                        const secondName = generateNiceMoveName([...names, firstName]);
                        return [
                                ...previousDraft,
                                { id: makeId(), name: firstName },
                                { id: makeId(), name: secondName },
                        ];
                });
        };

        const removePair = (moveIndex: number) => {
                if (draft.length <= 3) return setError(t("errMinMoves"));
                setError(null);
                setDraft((previousDraft) => {
                        const remainingMoves = [...previousDraft];
                        remainingMoves.splice(
                                moveIndex + 1 < remainingMoves.length
                                        ? moveIndex
                                        : Math.max(0, moveIndex - 1),
                                2,
                        );
                        return remainingMoves.length >= 3 ? remainingMoves : previousDraft;
                });
        };

        const dropOn = (target: number) => {
                const sourceIndex = drag.from;
                if (sourceIndex === null || sourceIndex === target)
                        return setDrag({ from: null, over: null });
                setDraft((previousDraft) => {
                        if (
                                sourceIndex >= previousDraft.length ||
                                target >= previousDraft.length
                        ) {
                                return previousDraft;
                        }
                        const reorderedMoves = [...previousDraft];
                        const [draggedMove] = reorderedMoves.splice(sourceIndex, 1);
                        if (!draggedMove) return previousDraft;
                        const insertionIndex = sourceIndex < target ? target - 1 : target;
                        reorderedMoves.splice(insertionIndex, 0, draggedMove);
                        return reorderedMoves;
                });
                setDrag({ from: null, over: null });
        };

        const save = () => {
                const normalizedMoves = draft.map((move) => ({
                        ...move,
                        name: move.name.trim(),
                }));
                if (normalizedMoves.some((move) => !move.name))
                        return setError(t("errEmptyName"));
                if (
                        new Set(normalizedMoves.map((move) => move.name.toLowerCase())).size !==
                        normalizedMoves.length
                ) {
                        return setError(t("errDuplicateName"));
                }
                if (normalizedMoves.length < 3 || normalizedMoves.length % 2 === 0) {
                        return setError(t("errOddCount"));
                }
                onSave(normalizedMoves);
                onClose();
        };

        return (
                <div
                        className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4"
                        role="dialog"
                        aria-modal="true"
                >
                        <div className="w-full max-w-lg rounded-2xl border border-slate-800 bg-slate-900 p-6 text-slate-100">
                                <div className="flex items-start justify-between gap-4">
                                        <div>
                                                <h2 className="text-lg font-bold text-white">
                                                        {t("moveSettings")}
                                                </h2>
                                                <p className="mt-1 text-xs text-slate-400">{t("settingsHint")}</p>
                                        </div>
                                        <button
                                                type="button"
                                                onClick={onClose}
                                                className="rounded-lg px-2 py-1 text-slate-400 hover:bg-slate-800 cursor-pointer"
                                        >
                                                ✕
                                        </button>
                                </div>

                                <div className="mt-4 max-h-80 space-y-2 overflow-x-hidden overflow-y-auto pr-1">
                                        {draft.map((move, rowIndex) => (
                                                <div
                                                        key={move.id}
                                                        draggable
                                                        onDragStart={() => setDrag({ from: rowIndex, over: null })}
                                                        onDragOver={(event) => {
                                                                event.preventDefault();
                                                                if (drag.over !== rowIndex)
                                                                        setDrag((currentDrag) => ({
                                                                                ...currentDrag,
                                                                                over: rowIndex,
                                                                        }));
                                                        }}
                                                        onDrop={() => dropOn(rowIndex)}
                                                        onDragEnd={() => setDrag({ from: null, over: null })}
                                                        className={`flex min-w-0 flex-wrap items-center gap-2 rounded-xl border px-3 py-2 sm:flex-nowrap ${
                                                                drag.over === rowIndex && drag.from !== rowIndex
                                                                        ? "border-indigo-400 bg-indigo-500/15"
                                                                        : "border-slate-800 bg-slate-950/70"
                                                        }`}
                                                >
                                                        <span className="shrink-0 cursor-grab text-slate-500">⋮⋮</span>
                                                        <span className="w-5 shrink-0 font-mono text-xs text-slate-500">
                                                                {rowIndex + 1}.
                                                        </span>
                                                        <input
                                                                type="text"
                                                                value={move.name}
                                                                onChange={(event) => {
                                                                        setError(null);
                                                                        setDraft((previousDraft) =>
                                                                                previousDraft.map((draftMove) =>
                                                                                        draftMove.id === move.id
                                                                                                ? { ...draftMove, name: event.target.value }
                                                                                                : draftMove,
                                                                                ),
                                                                        );
                                                                }}
                                                                className="min-w-0 flex-1 basis-28 rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-sm text-white"
                                                        />
                                                        <button
                                                                type="button"
                                                                disabled={draft.length <= 3}
                                                                onClick={() => removePair(rowIndex)}
                                                                className="shrink-0 whitespace-nowrap rounded-lg border border-slate-700 px-2.5 py-1.5 text-xs text-slate-300 disabled:opacity-35 cursor-pointer"
                                                        >
                                                                {t("removePair")}
                                                        </button>
                                                </div>
                                        ))}
                                </div>

                                {error && (
                                        <p className="mt-3 rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-300">
                                                {error}
                                        </p>
                                )}

                                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800 pt-4">
                                        <div className="flex gap-2">
                                                <button
                                                        type="button"
                                                        onClick={addPair}
                                                        className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-medium text-white cursor-pointer transition hover:bg-indigo-500"
                                                >
                                                        <FontAwesomeIcon icon={faWandMagicSparkles} />
                                                        <span>{t("addTwoMoves")}</span>
                                                </button>
                                                <button
                                                        type="button"
                                                        onClick={() => {
                                                                setError(null);
                                                                setDraft(DEFAULT_MOVES.map((move) => ({ ...move })));
                                                        }}
                                                        className="rounded-xl border border-slate-700 px-3 py-2 text-xs text-slate-300 cursor-pointer"
                                                >
                                                        {t("reset")}
                                                </button>
                                        </div>
                                        <div className="flex gap-2">
                                                <button
                                                        type="button"
                                                        onClick={onClose}
                                                        className="rounded-xl border border-slate-700 px-3.5 py-2 text-xs text-slate-300 cursor-pointer"
                                                >
                                                        {t("cancel")}
                                                </button>
                                                <button
                                                        type="button"
                                                        onClick={save}
                                                        className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-medium text-white cursor-pointer"
                                                >
                                                        {t("save")}
                                                </button>
                                        </div>
                                </div>
                        </div>
                </div>
        );
}
