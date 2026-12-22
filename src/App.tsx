import { useCallback, useEffect, useRef, useState } from "react";
import { Header } from "./components/Header";
import { HelpBot } from "./components/HelpBot";
import { HmacVerifier } from "./components/HmacVerifier";
import { MoveGrid } from "./components/MoveGrid";
import { RoundResult } from "./components/RoundResult";
import { SettingsModal } from "./components/SettingsModal";
import { SparkleTrail } from "./components/SparkleTrail";
import { ThinkingRing } from "./components/ThinkingRing";
import { useLanguage } from "./i18n/LanguageContext";
import type { HmacCommitment, MoveItem, RoundOutcome } from "./types/game";
import { DEFAULT_MOVES, resolveRound } from "./utils/gameLogic";
import { createCommitment } from "./utils/hmac";

const THINKING_DELAY_MS = 1000;

export function App() {
  const [moves, setMoves] = useState<MoveItem[]>(DEFAULT_MOVES);
  const [commitment, setCommitment] = useState<HmacCommitment | null>(null);
  const [userMove, setUserMove] = useState<MoveItem | null>(null);
  const [outcome, setOutcome] = useState<RoundOutcome | null>(null);
  const [isThinking, setIsThinking] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const timerRef = useRef<number | null>(null);
  const roundTokenRef = useRef(0);
  const isMountedRef = useRef(false);
  const { locale } = useLanguage();

  const clearThinkingTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setIsThinking(false);
  }, []);

  const prepareNewCommitment = useCallback(
    async (activeMoves: MoveItem[]) => {
      roundTokenRef.current += 1;
      const token = roundTokenRef.current;
      clearThinkingTimer();
      setUserMove(null);
      setOutcome(null);
      const nextCommitment = await createCommitment(activeMoves);
      if (!isMountedRef.current || roundTokenRef.current !== token) return;
      setCommitment(nextCommitment);
    },
    [clearThinkingTimer],
  );

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      roundTokenRef.current += 1;
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    void prepareNewCommitment(moves);
  }, [moves, prepareNewCommitment]);

  useEffect(() => {
    if (!isHelpOpen && !isSettingsOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isHelpOpen, isSettingsOpen]);

  function handleSelectMove(move: MoveItem) {
    if (!commitment || outcome || isThinking || moves.length === 0) return;
    const token = roundTokenRef.current;
    const computerMove =
      moves.find(
        (candidate) => candidate.name === commitment.computerMoveName,
      ) ?? moves[0];
    clearThinkingTimer();
    setUserMove(move);
    setIsThinking(true);
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      if (roundTokenRef.current !== token) return;
      setOutcome(resolveRound(moves, move.id, computerMove.id));
      setIsThinking(false);
    }, THINKING_DELAY_MS);
  }

  const revealed = outcome !== null;

  return (
    <main
      className={`min-h-screen bg-slate-950 px-4 py-8 text-slate-100 transition-[padding] duration-200 ${
        isHelpOpen ? "sm:pr-96" : ""
      }`}
    >
      <SparkleTrail disabled={isHelpOpen || isSettingsOpen} />
      <div className="mx-auto max-w-2xl space-y-6">
        <Header
          movesCount={moves.length}
          onOpenHelp={() => setIsHelpOpen(true)}
          onOpenSettings={() => setIsSettingsOpen(true)}
        />
        <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <MoveGrid
            moves={moves}
            selectedMoveId={userMove?.id ?? null}
            disabled={revealed || isThinking}
            onSelect={handleSelectMove}
          />
          {isThinking && <ThinkingRing />}
          {!isThinking && revealed && userMove && commitment && (
            <RoundResult
              outcome={outcome}
              userMoveName={userMove.name}
              computerMoveName={commitment.computerMoveName}
              onPlayAgain={() => void prepareNewCommitment(moves)}
            />
          )}
        </section>
        <HmacVerifier commitment={commitment} revealed={revealed} />
        <HelpBot
          key={locale}
          isOpen={isHelpOpen}
          moves={moves}
          onClose={() => setIsHelpOpen(false)}
        />
        <SettingsModal
          isOpen={isSettingsOpen}
          moves={moves}
          onClose={() => setIsSettingsOpen(false)}
          onSave={(nextMoves) => {
            clearThinkingTimer();
            setMoves(nextMoves);
          }}
        />
      </div>
    </main>
  );
}

export default App;
