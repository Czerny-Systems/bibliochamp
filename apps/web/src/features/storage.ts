/**
 * Purpose: Bibliochamp local persistence — profile, match history, bookmarks,
 * notes, study progress, championship bracket, daily completion, settings —
 * plus clearly-labelled demo leaderboard/bracket entrants.
 * Why: the arena works fully offline on one device; demo data is always
 * labelled demo and never mixed silently with the player's real results.
 * Built by Czerny Systems (https://www.czernysystems.com).
 */
// ===== Imports =====
import type { Bracket, BracketEntrant, CareerStats, LeaderboardEntry } from "../engine/matchEngine";

// ===== Constants =====
const PREFIX = "bibliochamp."; // Namespace for every stored key.
export const STORAGE_KEYS = {
  profile: `${PREFIX}profile`, history: `${PREFIX}history`, bookmarks: `${PREFIX}bookmarks`,
  notes: `${PREFIX}notes`, progress: `${PREFIX}progress`, bracket: `${PREFIX}bracket`,
  dailyDone: `${PREFIX}dailyDone`, championships: `${PREFIX}championships`,
} as const;
/** Demo leaderboard seed — always displayed with a Demo label. */
export const DEMO_LEADERBOARD: LeaderboardEntry[] = [
  { id: "demo-miriam", name: "Miriam (Demo)", points: 24, wins: 8, draws: 0, losses: 1, totalScore: 6120, isDemo: true },
  { id: "demo-elijah", name: "Elijah (Demo)", points: 21, wins: 7, draws: 0, losses: 2, totalScore: 5480, isDemo: true },
  { id: "demo-esther", name: "Esther (Demo)", points: 18, wins: 6, draws: 0, losses: 3, totalScore: 4975, isDemo: true },
  { id: "demo-josiah", name: "Josiah (Demo)", points: 15, wins: 5, draws: 0, losses: 4, totalScore: 4310, isDemo: true },
  { id: "demo-ruth", name: "Ruth (Demo)", points: 12, wins: 4, draws: 0, losses: 5, totalScore: 3890, isDemo: true },
  { id: "demo-caleb", name: "Caleb (Demo)", points: 9, wins: 3, draws: 0, losses: 6, totalScore: 3125, isDemo: true },
  { id: "demo-deborah", name: "Deborah (Demo)", points: 6, wins: 2, draws: 0, losses: 7, totalScore: 2640, isDemo: true },
];
const DEMO_ENTRANT_NAMES = ["Miriam", "Elijah", "Esther", "Josiah", "Ruth", "Caleb", "Deborah"]; // Seven demo rivals.

// ===== Types / Interfaces =====
export interface Profile { name: string }
export interface MatchRecord {
  id: string; date: string; mode: string; playerName: string; opponentName: string;
  playerScore: number; opponentScore: number; result: "win" | "draw" | "loss";
  correctAnswers: number; wrongAttempts: number; bestStreak: number; stealsWon: number;
  leaguePoints: number; books: string[];
}
export interface StudyProgress { seenIds: string[]; correctIds: string[] }

// ===== Core Logic =====
/** Read JSON from localStorage with a safe fallback. */
export function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch { return fallback; }
}
/** Write JSON to localStorage, ignoring quota/privacy failures. */
export function saveJson(key: string, value: unknown): void {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* Non-fatal. */ }
}
export const loadProfile = (): Profile => loadJson(STORAGE_KEYS.profile, { name: "Champion" });
export const saveProfile = (profile: Profile): void => saveJson(STORAGE_KEYS.profile, profile);
export const loadHistory = (): MatchRecord[] => loadJson(STORAGE_KEYS.history, []);
export function appendHistory(record: MatchRecord): MatchRecord[] {
  const history = [record, ...loadHistory()]; // Newest first.
  saveJson(STORAGE_KEYS.history, history);
  return history;
}
export const clearHistory = (): void => saveJson(STORAGE_KEYS.history, []);
export const loadBookmarks = (): string[] => loadJson(STORAGE_KEYS.bookmarks, []);
export function toggleBookmark(questionId: string): string[] {
  const current = loadBookmarks();
  const next = current.includes(questionId) ? current.filter((id) => id !== questionId) : [...current, questionId];
  saveJson(STORAGE_KEYS.bookmarks, next);
  return next;
}
export const loadNotes = (): Record<string, string> => loadJson(STORAGE_KEYS.notes, {});
export function saveNote(questionId: string, note: string): Record<string, string> {
  const notes = { ...loadNotes(), [questionId]: note };
  saveJson(STORAGE_KEYS.notes, notes);
  return notes;
}
export const loadProgress = (): StudyProgress => loadJson(STORAGE_KEYS.progress, { seenIds: [], correctIds: [] });
/** Merge newly seen/correct question ids into stored study progress. */
export function recordProgress(seenIds: string[], correctIds: string[]): StudyProgress {
  const current = loadProgress();
  const next: StudyProgress = {
    seenIds: [...new Set([...current.seenIds, ...seenIds])],
    correctIds: [...new Set([...current.correctIds, ...correctIds])],
  };
  saveJson(STORAGE_KEYS.progress, next);
  return next;
}
export const loadBracket = (): Bracket | null => loadJson<Bracket | null>(STORAGE_KEYS.bracket, null);
export const saveBracket = (bracket: Bracket | null): void => saveJson(STORAGE_KEYS.bracket, bracket);
export const loadDailyDone = (): string[] => loadJson(STORAGE_KEYS.dailyDone, []);
export function markDailyDone(dateKey: string): string[] {
  const next = [...new Set([...loadDailyDone(), dateKey])];
  saveJson(STORAGE_KEYS.dailyDone, next);
  return next;
}
export const loadChampionshipsWon = (): number => loadJson(STORAGE_KEYS.championships, 0);
export const saveChampionshipsWon = (count: number): void => saveJson(STORAGE_KEYS.championships, count);
/** Eight championship entrants: the player plus seven labelled demo rivals. */
export function championshipEntrants(playerName: string): BracketEntrant[] {
  return [
    { id: "player", name: playerName, seed: 1, isDemo: false, isPlayer: true },
    ...DEMO_ENTRANT_NAMES.map((name, i) => ({
      id: `demo-${name.toLowerCase()}`, name: `${name} (Demo)`, seed: i + 2, isDemo: true, isPlayer: false,
    })),
  ];
}
/** Aggregate career stats from local history and progress. */
export function careerStats(history: MatchRecord[], booksCovered: number): CareerStats {
  return {
    matchesPlayed: history.length,
    wins: history.filter((h) => h.result === "win").length,
    draws: history.filter((h) => h.result === "draw").length,
    losses: history.filter((h) => h.result === "loss").length,
    totalScore: history.reduce((sum, h) => sum + h.playerScore, 0),
    correctAnswers: history.reduce((sum, h) => sum + h.correctAnswers, 0),
    wrongAttempts: history.reduce((sum, h) => sum + h.wrongAttempts, 0),
    bestStreak: history.reduce((best, h) => Math.max(best, h.bestStreak), 0),
    stealsWon: history.reduce((sum, h) => sum + h.stealsWon, 0),
    championshipsWon: loadChampionshipsWon(),
    dailyChallengesCompleted: loadDailyDone().length,
    booksCovered,
  };
}
/** Player's leaderboard row aggregated from local results. */
export function localLeaderboardEntry(name: string, history: MatchRecord[]): LeaderboardEntry {
  return {
    id: "local-player", name, isDemo: false,
    points: history.reduce((sum, h) => sum + h.leaguePoints, 0),
    wins: history.filter((h) => h.result === "win").length,
    draws: history.filter((h) => h.result === "draw").length,
    losses: history.filter((h) => h.result === "loss").length,
    totalScore: history.reduce((sum, h) => sum + h.playerScore, 0),
  };
}

// ===== Exports =====
// Storage helpers and demo seeds are exported inline above.
