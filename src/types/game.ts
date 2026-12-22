export type RoundOutcome = "win" | "lose" | "draw";

export interface MoveItem {
  id: string;
  name: string;
}

export interface HmacCommitment {
  secretKeyHex: string;
  computerMoveName: string;
  hmacHex: string;
}
