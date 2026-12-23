import {
  RULES_ASSISTANT_PATTERNS,
  TRANSLATIONS,
  type Locale,
} from "../i18n/translations";
import type { MoveItem } from "../types/game";
import { resolveRound } from "./gameLogic";

type ListKind = "movesThatBeat" | "movesBeaten";

export const OPENSSL_VERIFICATION_COMMAND =
  "openssl dgst -sha256 -mac HMAC -macopt hexkey:<secret_key> <(echo -n <move>)";

export function getTerminalAnswer(language: Locale): string {
  return TRANSLATIONS[language].helpHmacTerminal;
}

function formatCopy(
  template: string,
  values: Record<string, string> = {},
): string {
  return template.replace(
    /\{([a-z]+)\}/g,
    (placeholder, key: string) => values[key] ?? placeholder,
  );
}

function findMove(moves: MoveItem[], name: string): MoveItem | undefined {
  const normalized = name.trim().toLowerCase();
  return moves.find((move) => move.name.trim().toLowerCase() === normalized);
}

function matchPattern(
  question: string,
  patterns: readonly string[],
): RegExpMatchArray | null {
  for (const pattern of patterns) {
    const match = question.match(new RegExp(pattern, "i"));
    if (match) return match;
  }
  return null;
}

function matchesAny(question: string, patterns: readonly string[]): boolean {
  return matchPattern(question, patterns) !== null;
}

function extractCapture(match: RegExpMatchArray, indices: number[]): string {
  for (const index of indices) {
    const value = match[index]?.trim();
    if (value) return value;
  }
  return "";
}

function formatUnknownMoves(
  moves: MoveItem[],
  language: Locale,
  names: string[],
): string {
  const copy = TRANSLATIONS[language];
  return formatCopy(copy.helpMoveNotFound, {
    move: names.join(", "),
    moves: moves.map((move) => move.name).join(", "),
  });
}

export function getRulesAssistantQuickQuestions(
  moves: MoveItem[],
  language: Locale,
): string[] {
  const copy = TRANSLATIONS[language];
  const firstMove = moves[0]?.name ?? "Move A";
  const secondMove = moves[1]?.name ?? "Move B";
  return [
    formatCopy(copy.helpQuickCompare, { first: firstMove, second: secondMove }),
    formatCopy(copy.helpQuickBeats, { move: firstMove }),
    copy.helpQuickStrategy,
    copy.helpQuickHmac,
    copy.helpQuickTerminal,
  ];
}

function answerPair(
  moves: MoveItem[],
  language: Locale,
  firstName: string,
  secondName: string,
): string {
  const firstMove = findMove(moves, firstName);
  const secondMove = findMove(moves, secondName);
  if (!firstMove || !secondMove) {
    const missing = [
      !firstMove ? firstName : "",
      !secondMove ? secondName : "",
    ].filter(Boolean);
    return formatUnknownMoves(moves, language, missing);
  }
  const copy = TRANSLATIONS[language];
  const outcome = resolveRound(moves, firstMove.id, secondMove.id);
  const key =
    outcome === "win"
      ? "helpCompareWin"
      : outcome === "lose"
        ? "helpCompareLose"
        : "helpCompareDraw";
  return formatCopy(copy[key], {
    first: firstMove.name,
    second: secondMove.name,
  });
}

function answerMoveList(
  moves: MoveItem[],
  language: Locale,
  moveName: string,
  kind: ListKind,
): string {
  const focusMove = findMove(moves, moveName);
  if (!focusMove) return formatUnknownMoves(moves, language, [moveName]);
  const matchingMoves = moves.filter((candidate) => {
    if (candidate.id === focusMove.id) return false;
    const outcome =
      kind === "movesThatBeat"
        ? resolveRound(moves, candidate.id, focusMove.id)
        : resolveRound(moves, focusMove.id, candidate.id);
    return outcome === "win";
  });
  const copy = TRANSLATIONS[language];
  const key =
    kind === "movesThatBeat" ? "helpMovesThatBeat" : "helpMovesBeaten";
  return formatCopy(copy[key], {
    move: focusMove.name,
    moves: matchingMoves.map((move) => move.name).join(", "),
  });
}

function answerStrategy(moves: MoveItem[], language: Locale): string {
  const copy = TRANSLATIONS[language];
  if (moves.length < 3 || moves.length % 2 === 0)
    return copy.helpInvalidMoveCount;
  return formatCopy(copy.helpStrategyAnswer, {
    count: String(moves.length),
    half: String((moves.length - 1) / 2),
  });
}

export function answerRulesQuestion(
  moves: MoveItem[],
  language: Locale,
  question: string,
): string {
  const normalized = question
    .trim()
    .replace(/[?!.]+$/g, "")
    .trim();
  const patterns = RULES_ASSISTANT_PATTERNS[language];
  const copy = TRANSLATIONS[language];
  const pairMatch = matchPattern(normalized, patterns.pair);
  if (pairMatch) {
    return answerPair(
      moves,
      language,
      extractCapture(pairMatch, [1, 3]),
      extractCapture(pairMatch, [2, 4]),
    );
  }
  const beatsMatch = matchPattern(normalized, patterns.movesThatBeat);
  if (beatsMatch)
    return answerMoveList(
      moves,
      language,
      extractCapture(beatsMatch, [1, 2]),
      "movesThatBeat",
    );
  const beatenMatch = matchPattern(normalized, patterns.movesBeaten);
  if (beatenMatch)
    return answerMoveList(
      moves,
      language,
      extractCapture(beatenMatch, [1, 2]),
      "movesBeaten",
    );
  if (matchesAny(normalized, [patterns.terminal]))
    return getTerminalAnswer(language);
  if (matchesAny(normalized, [patterns.hmac])) return copy.helpHmacAnswer;
  if (matchesAny(normalized, [patterns.strategy]))
    return answerStrategy(moves, language);
  return formatCopy(copy.helpFallback, {
    examples: getRulesAssistantQuickQuestions(moves, language).join("; "),
  });
}
