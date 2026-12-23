import { useCallback, useEffect, useRef, useState } from "react";
import { Header } from "./components/Header";
import { HelpBot } from "./components/HelpBot";
import { HmacVerifier } from "./components/HmacVerifier";
import { MoveGrid } from "./components/MoveGrid";
import { RoundResult } from "./components/RoundResult";
import { SettingsModal } from "./components/SettingsModal";
import { SparkleTrail } from "./components/SparkleTrail";
import { useLanguage } from "./i18n/LanguageContext";
import type { HmacCommitment, MoveItem, RoundOutcome } from "./types/game";
import { DEFAULT_MOVES, resolveRound } from "./utils/gameLogic";
import { createCommitment } from "./utils/hmac";

export function App() {
  const [moves, setMoves] = useState<MoveItem[]>(DEFAULT_MOVES);
  const [commitment, setCommitment] = useState<HmacCommitment | null>(null);
  const [userMove, setUserMove] = useState<MoveItem | null>(null);
  const [outcome, setOutcome] = useState<RoundOutcome | null>(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const roundTokenRef = useRef(0);
  const isMountedRef = useRef(false);
  const { locale } = useLanguage();

  const requestCommitment = useCallback(
    async (activeMoves: MoveItem[]) => {
      roundTokenRef.current += 1;
      const token = roundTokenRef.current;
      const nextCommitment = await createCommitment(activeMoves);
      if (!isMountedRef.current || roundTokenRef.current !== token) return;
      setCommitment(nextCommitment);
    },
    [],
  );

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      roundTokenRef.current += 1;
    };
  }, []);

  useEffect(() => {
    void requestCommitment(moves);
  }, [moves, requestCommitment]);

  useEffect(() => {
    if (!isHelpOpen && !isSettingsOpen) return;
    const previousOverflow = document.body.style.overflow;
    const mobileViewport = window.matchMedia("(width < 640px)");
    function updateScrollLock() {
      document.body.style.overflow =
        isSettingsOpen || (isHelpOpen && mobileViewport.matches)
          ? "hidden"
          : previousOverflow;
    }
    updateScrollLock();
    mobileViewport.addEventListener("change", updateScrollLock);
    return () => {
      mobileViewport.removeEventListener("change", updateScrollLock);
      document.body.style.overflow = previousOverflow;
    };
  }, [isHelpOpen, isSettingsOpen]);

  function handleSelectMove(move: MoveItem) {
    if (!commitment || outcome || moves.length === 0) return;
    const computerMove =
      moves.find(
        (candidate) => candidate.name === commitment.computerMoveName,
      ) ?? moves[0];
    setUserMove(move);
    setOutcome(resolveRound(moves, move.id, computerMove.id));
  }

  function resetRound() {
    roundTokenRef.current += 1;
    setCommitment(null);
    setUserMove(null);
    setOutcome(null);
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
            disabled={!commitment || revealed}
            onSelect={handleSelectMove}
          />
          {revealed && userMove && commitment && (
            <RoundResult
              outcome={outcome}
              userMoveName={userMove.name}
              computerMoveName={commitment.computerMoveName}
              onPlayAgain={() => {
                resetRound();
                void requestCommitment(moves);
              }}
            />
          )}
        </section>
        {commitment && (
          <HmacVerifier
            key={`${commitment.hmacHex}-${revealed}`}
            commitment={commitment}
            revealed={revealed}
          />
        )}
        <HelpBot
          key={locale}
          isOpen={isHelpOpen}
          moves={moves}
          onClose={() => setIsHelpOpen(false)}
        />
        {isSettingsOpen && (
          <SettingsModal
            moves={moves}
            onClose={() => setIsSettingsOpen(false)}
            onSave={(nextMoves) => {
              resetRound();
              setMoves(nextMoves);
            }}
          />
        )}
      </div>
    </main>
  );
}

export default App;
