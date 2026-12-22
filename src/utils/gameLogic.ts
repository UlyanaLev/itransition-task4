import type { MoveItem, RoundOutcome } from "../types/game";
import {
    adjectives,
    animals,
    uniqueNamesGenerator,
} from "unique-names-generator";

const MAX_NAME_GENERATION_ATTEMPTS = 10;

export const DEFAULT_MOVES: MoveItem[] = [
    { id: "rock", name: "Rock" },
    { id: "paper", name: "Paper" },
    { id: "scissors", name: "Scissors" },
];

export function resolveRound(
    moves: MoveItem[],
    userMoveId: string,
    computerMoveId: string,
): RoundOutcome {
    const totalMoves = moves.length;
    const userIndex = moves.findIndex((moveItem) => moveItem.id === userMoveId);
    const computerIndex = moves.findIndex(
        (moveItem) => moveItem.id === computerMoveId,
    );
    if (
        userIndex === -1 ||
        computerIndex === -1 ||
        totalMoves < 3 ||
        totalMoves % 2 === 0
    ) {
        return "draw";
    }
    const halfSpan = (totalMoves - 1) / 2;
    const clockwiseDistance =
        (computerIndex - userIndex + totalMoves) % totalMoves;
    if (clockwiseDistance === 0) return "draw";
    return clockwiseDistance <= halfSpan ? "win" : "lose";
}

export function generateNiceMoveName(existingNames: string[]): string {
    const normalizedExistingNames = new Set(
        existingNames.map((name) => name.trim().toLowerCase()),
    );
    for (
        let attempt = 0;
        attempt < MAX_NAME_GENERATION_ATTEMPTS;
        attempt += 1
    ) {
        const candidate = uniqueNamesGenerator({
            dictionaries: [adjectives, animals],
            length: 2,
            separator: " ",
            style: "capital",
        });
        if (!normalizedExistingNames.has(candidate.trim().toLowerCase())) {
            return candidate;
        }
    }
    for (
        let fallbackIndex = 1;
        fallbackIndex <= existingNames.length + 1;
        fallbackIndex += 1
    ) {
        const candidate = `Move ${fallbackIndex}`;
        if (!normalizedExistingNames.has(candidate.toLowerCase())) {
            return candidate;
        }
    }
    throw new Error("Unable to generate a unique move name.");
}
