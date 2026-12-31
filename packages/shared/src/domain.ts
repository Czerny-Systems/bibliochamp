/**
 * Purpose: Bibliochamp shared domain contracts, mirroring the ASP.NET Core
 * API domain (apps/api/Bibliochamp.Api/Domain) and the web domain types.
 * Built by Czerny Systems (https://www.czernysystems.com).
 * Copyright (c) 2026 Czerny Systems. All rights reserved. Proprietary.
 */

// ===== Types / Interfaces =====
export type Testament = "old" | "new";
export type Difficulty = "foundation" | "disciple" | "scholar" | "champion";
export type Category =
  | "people"
  | "places"
  | "events"
  | "teachings"
  | "miracles"
  | "prophecy"
  | "parables"
  | "letters"
  | "worship"
  | "history";
export type MatchMode = "duel" | "solo" | "championship" | "daily";
export type MatchPhase =
  | "lobby"
  | "awaiting-answer"
  | "steal-available"
  | "resolved"
  | "finished"
  | "forfeited";
export type ChampionshipStatus = "registration" | "active" | "finished";

/** The nine-part explanation shown only after a question is resolved/revealed. */
export interface Explanation {
  who: string;
  what: string;
  when: string;
  where: string;
  why: string;
  how: string;
  spiritualTruth: string;
  pointsToJesus: string;
  cultureToday: string;
}

/** Full bank question. The correct index never ships in public payloads. */
export interface Question {
  id: string;
  book: string;
  testament: Testament;
  reference: string;
  category: Category | string;
  difficulty: Difficulty;
  prompt: string;
  choices: [string, string, string, string];
  correctIndex: number;
  verse: string;
  explanation: Explanation;
  isDemo?: boolean;
}

/** Question as players see it: no correct index, no explanation. */
export interface QuestionPublic {
  id: string;
  book: string;
  testament: Testament;
  reference: string;
  category: string;
  difficulty: Difficulty;
  prompt: string;
  choices: string[];
  isDemo: boolean;
  answerHidden: true;
}

/** Question after resolution/reveal. */
export interface QuestionRevealed extends Omit<QuestionPublic, "answerHidden"> {
  correctIndex: number;
  correctChoice: string;
  verse: string;
  explanation: Explanation;
}

export interface Player {
  id: string;
  displayName: string;
  email?: string | null;
  avatarColor: string;
  title: string;
  isDemo: boolean;
  isSuspended: boolean;
  totalPoints: number;
  matchesPlayed: number;
  matchesWon: number;
  questionsAnswered: number;
  questionsCorrect: number;
  accuracyPercent: number;
  bestStreak: number;
  currentStreak: number;
  stealsWon: number;
  championshipsWon: number;
  createdAtUtc: string;
}

export interface TurnRecord {
  sequence: number;
  questionId: string;
  playerId: string;
  action: "answer" | "pass" | "steal" | "steal-decline" | string;
  choiceIndex: number | null;
  wasCorrect: boolean | null;
  pointsAwarded: number;
  attemptNumber: number;
  atUtc: string;
}

export interface Match {
  id: string;
  playerIds: string[];
  mode: MatchMode | string;
  phase: MatchPhase;
  currentIndex: number;
  questionCount: number;
  currentPlayerId: string | null;
  stealPlayerId: string | null;
  attemptsUsed: number;
  attemptsRemaining: number;
  scores: Record<string, number>;
  streaks: Record<string, number>;
  bestStreaks: Record<string, number>;
  winnerId: string | null;
  isTie: boolean;
  currentQuestion: QuestionPublic | null;
  resolvedQuestion: QuestionRevealed | null;
  history: TurnRecord[];
  championshipId: string | null;
  bracketMatchId: string | null;
  createdAtUtc: string;
  finishedAtUtc: string | null;
}

/** Result of one server-authoritative match action. */
export interface MatchActionResult {
  matchId: string;
  action: string;
  playerId: string;
  wasCorrect: boolean | null;
  pointsAwarded: number;
  attemptsUsed: number;
  attemptsRemaining: number;
  phase: MatchPhase;
  nextPlayerId: string | null;
  questionResolved: boolean;
  /** Populated only once the question is resolved; never before. */
  correctIndex: number | null;
  explanation: Explanation | null;
  scores: Record<string, number>;
  streaks: Record<string, number>;
  idempotentReplay: boolean;
  message: string;
}

export interface DailyContent {
  dateKey: string;
  verseReference: string;
  verseText: string;
  topic: string;
  topicSummary: string;
  reflectionQuestion: string;
  prayerPrompt: string;
  readingReference: string;
  challengeQuestionId: string;
  isDemo: boolean;
}

export interface BracketMatch {
  id: string;
  round: number;
  slot: number;
  playerAId: string | null;
  playerBId: string | null;
  winnerId: string | null;
  nextMatchId: string | null;
  nextSlot: "A" | "B" | null;
  isBye: boolean;
}

export interface Championship {
  id: string;
  name: string;
  status: ChampionshipStatus;
  entrantIds: string[];
  bracket: BracketMatch[];
  championId: string | null;
  isDemo: boolean;
  createdAtUtc: string;
}

export interface League {
  id: string;
  name: string;
  season: string;
  isDemo: boolean;
  createdAtUtc: string;
}

export interface Division {
  id: string;
  leagueId: string;
  name: string;
  memberIds: string[];
  isDemo: boolean;
}

export interface AchievementDef {
  id: string;
  name: string;
  description: string;
  metric: string;
  threshold: number;
  icon: string;
}

export interface PlayerAchievementState extends AchievementDef {
  earned: boolean;
  earnedAtUtc: string | null;
}

export interface Bookmark {
  id: string;
  playerId: string;
  questionId: string;
  label: string | null;
  createdAtUtc: string;
}

export interface Note {
  id: string;
  playerId: string;
  questionId: string | null;
  book: string | null;
  title: string;
  body: string;
  createdAtUtc: string;
  updatedAtUtc: string;
}

export interface StudyProgress {
  id?: string;
  playerId?: string;
  book: string;
  testament?: Testament;
  chapters?: number;
  order?: number;
  chaptersRead: number;
  questionsAnswered: number;
  questionsCorrect: number;
  completed: boolean;
  percentRead?: number;
  updatedAtUtc?: string;
}

export interface StudySession {
  id: string;
  playerId: string;
  book: string;
  minutes: number;
  chaptersRead: number;
  atUtc: string;
}

export interface Setting {
  key: string;
  value: string;
  description: string;
}

export interface AuditEntry {
  id: string;
  atUtc: string;
  actor: string;
  action: string;
  entity: string;
  entityId: string;
  details: string;
}

export interface BibleBook {
  name: string;
  testament: Testament;
  chapters: number;
  order: number;
}

export interface LeaderboardRow {
  rank: number;
  playerId: string;
  displayName: string;
  title: string;
  isDemo: boolean;
  totalPoints: number;
  matchesWon: number;
  matchesPlayed: number;
  accuracyPercent: number;
  bestStreak: number;
  stealsWon: number;
  championshipsWon: number;
}

// ===== Constants =====
export const TESTAMENTS: readonly Testament[] = ["old", "new"];
export const DIFFICULTIES: readonly Difficulty[] = [
  "foundation",
  "disciple",
  "scholar",
  "champion",
];
export const CATEGORIES: readonly Category[] = [
  "people",
  "places",
  "events",
  "teachings",
  "miracles",
  "prophecy",
  "parables",
  "letters",
  "worship",
  "history",
];

/** Published scoring rules; the server remains the authority. */
export const GAME_RULES = {
  maxAttempts: 3,
  attemptBasePoints: [100, 60, 30] as readonly number[],
  stealBasePoints: 30,
  difficultyMultipliers: {
    foundation: 1,
    disciple: 1.5,
    scholar: 2,
    champion: 3,
  } as Record<Difficulty, number>,
} as const;

/** Points for a correct answer on attempt 1, 2, or 3 (display only). */
export function pointsForAttempt(attempt: number, difficulty: Difficulty): number {
  const base = GAME_RULES.attemptBasePoints[attempt - 1];
  if (base === undefined) return 0;
  return Math.round(base * GAME_RULES.difficultyMultipliers[difficulty]);
}

/** Points for a successful steal (display only). */
export function pointsForSteal(difficulty: Difficulty): number {
  return Math.round(GAME_RULES.stealBasePoints * GAME_RULES.difficultyMultipliers[difficulty]);
}

/** The 66 books in canonical order. */
export const BOOK_NAMES: readonly string[] = [
  "Genesis", "Exodus", "Leviticus", "Numbers", "Deuteronomy", "Joshua",
  "Judges", "Ruth", "1 Samuel", "2 Samuel", "1 Kings", "2 Kings",
  "1 Chronicles", "2 Chronicles", "Ezra", "Nehemiah", "Esther", "Job",
  "Psalms", "Proverbs", "Ecclesiastes", "Song of Solomon", "Isaiah",
  "Jeremiah", "Lamentations", "Ezekiel", "Daniel", "Hosea", "Joel", "Amos",
  "Obadiah", "Jonah", "Micah", "Nahum", "Habakkuk", "Zephaniah", "Haggai",
  "Zechariah", "Malachi", "Matthew", "Mark", "Luke", "John", "Acts",
  "Romans", "1 Corinthians", "2 Corinthians", "Galatians", "Ephesians",
  "Philippians", "Colossians", "1 Thessalonians", "2 Thessalonians",
  "1 Timothy", "2 Timothy", "Titus", "Philemon", "Hebrews", "James",
  "1 Peter", "2 Peter", "1 John", "2 John", "3 John", "Jude", "Revelation",
];
