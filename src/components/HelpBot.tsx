import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../i18n/LanguageContext";
import type { MoveItem } from "../types/game";
import {
        answerRulesQuestion,
        getRulesAssistantQuickQuestions,
} from "../utils/rulesAssistant";

interface HelpBotProps {
        isOpen: boolean;
        moves: MoveItem[];
        onClose: () => void;
}

interface HelpMessage {
        id: number;
        role: "user" | "assistant";
        text: string;
}

export function HelpBot({ isOpen, moves, onClose }: HelpBotProps) {
        const { locale, t } = useLanguage();
        const [question, setQuestion] = useState("");
        const [messages, setMessages] = useState<HelpMessage[]>([]);
        const nextMessageId = useRef(0);
        const messagesEndRef = useRef<HTMLDivElement>(null);
        const quickQuestions = getRulesAssistantQuickQuestions(moves, locale);

        useEffect(() => {
                if (!isOpen) return;
                function handleKeyDown(event: KeyboardEvent) {
                        if (event.key === "Escape") onClose();
                }
                window.addEventListener("keydown", handleKeyDown);
                return () => window.removeEventListener("keydown", handleKeyDown);
        }, [isOpen, onClose]);

        useEffect(() => {
                messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
        }, [messages]);

        if (!isOpen) return null;

        function submitQuestion(submittedQuestion: string) {
                const trimmedQuestion = submittedQuestion.trim();
                if (!trimmedQuestion) return;
                const answer = answerRulesQuestion(moves, locale, trimmedQuestion);
                const userId = nextMessageId.current++;
                const assistantId = nextMessageId.current++;
                const newMessages: HelpMessage[] = [
                        { id: userId, role: "user", text: trimmedQuestion },
                        { id: assistantId, role: "assistant", text: answer },
                ];
                setMessages((previousMessages) =>
                        [...previousMessages, ...newMessages].slice(-8),
                );
                setQuestion("");
        }

        return (
                <>
                        <div
                                onClick={onClose}
                                aria-hidden="true"
                                className="fixed inset-0 z-30 bg-slate-950/65 sm:hidden"
                        />
                        <aside
                                aria-label={t("helpTitle")}
                                className="fixed inset-x-3 bottom-3 top-20 z-40 flex flex-col overflow-hidden rounded-2xl border border-indigo-500/35 bg-slate-900/95 p-4 text-slate-100 shadow-2xl sm:inset-x-auto sm:bottom-4 sm:top-4 sm:right-4 sm:w-88"
                        >
                                <div className="flex items-start justify-between gap-2 border-b border-slate-800 pb-3">
                                        <div className="min-w-0 flex-1">
                                                <h2 className="text-sm font-semibold text-white">
                                                        {t("helpTitle")}
                                                </h2>
                                                <p className="mt-0.5 text-xs text-slate-400">
                                                        {t("helpToggleHint")}
                                                </p>
                                        </div>
                                        <button
                                                type="button"
                                                onClick={onClose}
                                                aria-label={t("helpClose")}
                                                className="shrink-0 cursor-pointer whitespace-nowrap rounded-lg border border-slate-700 bg-slate-950 px-2 py-1 text-xs text-slate-300 transition hover:border-slate-500 hover:text-white"
                                        >
                                                ✕
                                        </button>
                                </div>
                                <div className="mt-3 flex min-h-0 flex-1 flex-col gap-3">
                                        <div className="min-w-0">
                                                <h3 className="mb-1.5 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                                                        {t("helpQuickQuestions")}
                                                </h3>
                                                <div className="flex flex-wrap gap-1.5">
                                                        {quickQuestions.map((quickQuestion) => (
                                                                <button
                                                                        key={quickQuestion}
                                                                        type="button"
                                                                        onClick={() => submitQuestion(quickQuestion)}
                                                                        className="max-w-full cursor-pointer whitespace-normal rounded-lg border border-slate-700 bg-slate-950 px-2 py-1 text-left text-[11px] text-slate-300 transition hover:border-indigo-400 hover:text-white [overflow-wrap:anywhere]"
                                                                >
                                                                        {quickQuestion}
                                                                </button>
                                                        ))}
                                                </div>
                                        </div>
                                        <div
                                                className="min-h-0 min-w-0 flex-1 space-y-2 overflow-x-hidden overflow-y-auto rounded-xl border border-slate-800 bg-slate-950/70 p-2.5"
                                                aria-live="polite"
                                        >
                                                {messages.length === 0 ? (
                                                        <p className="text-xs leading-relaxed text-slate-400">
                                                                {t("helpIntro")}
                                                        </p>
                                                ) : (
                                                        messages.map((message) => (
                                                                <p
                                                                        key={message.id}
                                                                        className={`min-w-0 rounded-lg px-2.5 py-2 text-xs leading-relaxed [overflow-wrap:anywhere] ${
                                                                                message.role === "user"
                                                                                        ? "ml-4 bg-indigo-500/15 text-indigo-100"
                                                                                        : "mr-4 bg-slate-800 text-slate-200"
                                                                        }`}
                                                                >
                                                                        {message.text}
                                                                </p>
                                                        ))
                                                )}
                                                <div ref={messagesEndRef} />
                                        </div>
                                        <form
                                                className="flex min-w-0 gap-2"
                                                onSubmit={(event) => {
                                                        event.preventDefault();
                                                        submitQuestion(question);
                                                }}
                                        >
                                                <label className="sr-only" htmlFor="rules-assistant-question">
                                                        {t("helpQuestionLabel")}
                                                </label>
                                                <input
                                                        id="rules-assistant-question"
                                                        value={question}
                                                        onChange={(event) => setQuestion(event.target.value)}
                                                        placeholder={t("helpQuestionPlaceholder")}
                                                        className="min-w-0 flex-1 rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:border-indigo-400 focus:outline-none"
                                                />
                                                <button
                                                        type="submit"
                                                        className="shrink-0 cursor-pointer whitespace-nowrap rounded-lg bg-emerald-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-emerald-500"
                                                >
                                                        {t("helpAsk")}
                                                </button>
                                        </form>
                                </div>
                        </aside>
                </>
        );
}
