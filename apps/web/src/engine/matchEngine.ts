/**
 * Purpose: Bibliochamp pure game logic — match flow (3 attempts per player,
 * steal after 3 fails, reveal when both fail), scoring, CPU opponent,
 * championship bracket, league points, achievements, leaderboard, daily
 * deterministic selection, question filtering/validation, book progress.
 * Why: backend-style truth for the client; every rule lives here, tested,
 * with no React, DOM, storage, or audio dependencies.
 * Built by Czerny Systems (https://www.czernysystems.com).
 */
// ===== Imports =====
import type { Difficulty, Explanation, Question, Testament } from "../domain/types"; // Shared domain contract.

// ===== Constants =====
export const MAX_ATTEMPTS_PER_PLAYER = 3; // Attempts each player gets per question.
export const ATTEMPT_BASE_POINTS: readonly number[] = [100, 60, 30]; // Points by attempt number (1st/2nd/3rd).
export const DIFFICULTY_MULTIPLIER: Record<Difficulty, number> = {
  foundation: 1, // Baseline questions score at face value.
  disciple: 1.5, // A step up in depth.
  scholar: 2, // Serious study rewarded double.
  champion: 3, // Championship-grade questions triple.
};
export const STREAK_BONUS_THRESHOLD = 2; // Streak length (before this answer) that starts earning a bonus.
export const STREAK_BONUS_PER_STEP = 10; // Extra points per streak step beyond the threshold.
export const STREAK_BONUS_CAP = 50; // Maximum streak bonus on a single answer.
export const CPU_CORRECT_PROBABILITY: Record<Difficulty, number> = {
  foundation: 0.45, // CPU at Foundation level answers correctly 45% of attempts.
  disciple: 0.6, // Disciple CPU: 60%.
  scholar: 0.75, // Scholar CPU: 75%.
  champion: 0.9, // Champion CPU: 90% — beatable, barely.
};
export const CPU_THINK_DELAY_MS: Record<Difficulty, number> = {
  foundation: 1400, // Slower, more human hesitation at lower levels.
  disciple: 1100,
  scholar: 850,
  champion: 600, // Champion CPU snaps answers off quickly.
};
export const LEAGUE_POINTS_WIN = 3; // League points for a match win.
export const LEAGUE_POINTS_DRAW = 1; // League points for a draw.
export const LEAGUE_POINTS_LOSS = 0; // League points for a loss.
export const LEAGUE_BLOWOUT_MARGIN = 300; // Score margin that earns a bonus league point.
export const LEAGUE_BLOWOUT_BONUS = 1; // Bonus league point for a blowout win.
export const BRACKET_ENTRANT_COUNT = 8; // Championship is an 8-entrant single-elimination bracket.
export const DAILY_CHALLENGE_QUESTION_COUNT = 5; // Questions in the daily challenge set.
/** The 66 books in canonical order with their testament. */
export const BOOKS: readonly { name: string; testament: Testament }[] = [
  ...["Genesis", "Exodus", "Leviticus", "Numbers", "Deuteronomy", "Joshua", "Judges", "Ruth",
    "1 Samuel", "2 Samuel", "1 Kings", "2 Kings", "1 Chronicles", "2 Chronicles", "Ezra", "Nehemiah",
    "Esther", "Job", "Psalms", "Proverbs", "Ecclesiastes", "Song of Solomon", "Isaiah", "Jeremiah",
    "Lamentations", "Ezekiel", "Daniel", "Hosea", "Joel", "Amos", "Obadiah", "Jonah", "Micah",
    "Nahum", "Habakkuk", "Zephaniah", "Haggai", "Zechariah", "Malachi",
  ].map((name) => ({ name, testament: "old" as Testament })),
  ...["Matthew", "Mark", "Luke", "John", "Acts", "Romans", "1 Corinthians", "2 Corinthians",
    "Galatians", "Ephesians", "Philippians", "Colossians", "1 Thessalonians", "2 Thessalonians",
    "1 Timothy", "2 Timothy", "Titus", "Philemon", "Hebrews", "James", "1 Peter", "2 Peter",
    "1 John", "2 John", "3 John", "Jude", "Revelation",
  ].map((name) => ({ name, testament: "new" as Testament })),
];
/** The nine explanation sections, in reading order, with display labels. */
export const EXPLANATION_SECTIONS: readonly { key: keyof Explanation; label: string }[] = [
  { key: "who", label: "Who" },
  { key: "what", label: "What" },
  { key: "when", label: "When" },
  { key: "where", label: "Where" },
  { key: "why", label: "Why" },
  { key: "how", label: "How" },
  { key: "spiritualTruth", label: "Spiritual Truth" },
  { key: "pointsToJesus", label: "Points to Jesus" },
  { key: "cultureToday", label: "Culture Today" },
];

// ===== Types / Interfaces =====
export interface PlayerSetup {
  id: string; // Stable player identifier.
  name: string; // Display name.
  isCpu: boolean; // True when the CPU drives this seat.
  cpuDifficulty: Difficulty; // CPU strength (ignored for humans).
}
export interface PlayerState extends PlayerSetup {
  score: number; // Accumulated match points.
  streak: number; // Current consecutive correct answers.
  bestStreak: number; // Longest streak this match.
  correctCount: number; // Questions answered correctly.
  wrongAttempts: number; // Individual wrong attempts.
  stealsWon: number; // Questions won on a steal turn.
}
export type MatchPhase = "answering" | "steal" | "revealed" | "finished";
export interface QuestionResult {
  questionId: string; // Which question this records.
  scorerIndex: number | null; // Player index who scored, or null if both failed.
  pointsAwarded: number; // Points the scorer received (0 if none).
  attemptsUsed: [number, number]; // Attempts consumed by each player.
  wasSteal: boolean; // True when the scorer was the stealing player.
  wasTiebreak: boolean; // True when this was a sudden-death tiebreak question.
}
export interface MatchState {
  players: [PlayerState, PlayerState]; // The two seats.
  queue: Question[]; // Questions still to be asked, current first.
  reserve: Question[]; // Extra questions held for tiebreaks.
  totalRounds: number; // Regulation question count.
  questionNumber: number; // 1-based number of the current question.
  starterIndex: number; // Player who starts the current question.
  activeIndex: number; // Player whose turn it is right now.
  attemptsUsed: [number, number]; // Attempts consumed this question, per player.
  eliminated: [number[], number[]]; // Choices eliminated per player (each player sees a fresh board on steal).
  phase: MatchPhase; // Current flow phase.
  isTiebreak: boolean; // Current question is sudden-death.
  timerSeconds: number; // Per-turn timer length; 0 disables the timer.
  timerRemaining: number; // Seconds left on the active turn.
  lastPoints: number; // Points awarded on the most recent correct answer.
  results: QuestionResult[]; // Completed question records.
  winnerIndex: number | null; // Set when finished; null while playing or on a draw.
  isDraw: boolean; // Finished level with no tiebreak questions left.
}
export interface MatchConfig {
  players: [PlayerSetup, PlayerSetup]; // Seat setups.
  questions: Question[]; // Ordered pool; first `rounds` are regulation, rest are tiebreak reserve.
  rounds: number; // Regulation question count.
  timerSeconds?: number; // Optional per-turn timer; 0/omitted disables.
}
export interface QuestionFilter {
  testament?: Testament | "all";
  category?: string;
  book?: string;
  difficulty?: Difficulty | "all";
  search?: string;
}
export interface BracketEntrant { id: string; name: string; seed: number; isDemo: boolean; isPlayer: boolean }
export interface BracketMatch {
  id: string; round: string; // e.g. "Quarterfinal".
  slotA: string | null; slotB: string | null; // Entrant ids, null until decided.
  winnerId: string | null; scoreA: number | null; scoreB: number | null;
}
export interface Bracket { entrants: BracketEntrant[]; matches: BracketMatch[]; championId: string | null }
export interface LeaderboardEntry {
  id: string; name: string; points: number; wins: number; draws: number;
  losses: number; totalScore: number; isDemo: boolean;
}
export interface CareerStats {
  matchesPlayed: number; wins: number; draws: number; losses: number;
  totalScore: number; correctAnswers: number; wrongAttempts: number;
  bestStreak: number; stealsWon: number; championshipsWon: number;
  dailyChallengesCompleted: number; booksCovered: number;
}
export interface Achievement {
  id: string; title: string; description: string; icon: string;
  target: number; progress: number; unlocked: boolean;
}

// ===== Core Logic =====
/** Deterministic string hash (FNV-1a) so seeds are stable across devices. */
export function hashSeed(text: string): number {
  let hash = 0x811c9dc5; // FNV offset basis.
  for (let i = 0; i < text.length; i += 1) {
    hash ^= text.charCodeAt(i); // Mix in the character.
    hash = Math.imul(hash, 0x01000193); // Multiply by the FNV prime.
  }
  return hash >>> 0; // Return an unsigned 32-bit integer.
}
/** Small deterministic PRNG (mulberry32) returning values in [0, 1). */
export function seededRandom(seed: number): () => number {
  let state = seed >>> 0; // Normalize the seed.
  return () => {
    state = (state + 0x6d2b79f5) >>> 0; // Advance the state.
    let t = state; // Working value.
    t = Math.imul(t ^ (t >>> 15), t | 1); // Scramble bits.
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61); // Scramble further.
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296; // Scale to [0, 1).
  };
}
/** Shuffle a copy of the list; with a seed the order is reproducible. */
export function shuffleQuestions<T>(items: readonly T[], seed?: number): T[] {
  const copy = [...items]; // Never mutate the caller's array.
  const random = seed === undefined ? Math.random : seededRandom(seed); // Seeded or live randomness.
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1)); // Pick a swap partner.
    [copy[i], copy[j]] = [copy[j], copy[i]]; // Swap.
  }
  return copy;
}
/** Filter questions by testament, category, book, difficulty, and search text. */
export function filterQuestions(questions: readonly Question[], filter: QuestionFilter): Question[] {
  const needle = (filter.search ?? "").trim().toLowerCase(); // Normalized search text.
  return questions.filter((q) => {
    if (filter.testament && filter.testament !== "all" && q.testament !== filter.testament) return false;
    if (filter.category && filter.category !== "all" && q.category !== filter.category) return false;
    if (filter.book && filter.book !== "all" && q.book !== filter.book) return false;
    if (filter.difficulty && filter.difficulty !== "all" && q.difficulty !== filter.difficulty) return false;
    if (needle) {
      const haystack = `${q.prompt} ${q.book} ${q.reference} ${q.category} ${q.verse}`.toLowerCase();
      if (!haystack.includes(needle)) return false;
    }
    return true;
  });
}
/** Points for a correct answer: attempt base × difficulty multiplier + streak bonus. */
export function scoreForAttempt(attemptIndex: number, difficulty: Difficulty, streakBefore: number): number {
  const base = ATTEMPT_BASE_POINTS[Math.min(attemptIndex, ATTEMPT_BASE_POINTS.length - 1)] ?? 0; // 100/60/30.
  const scaled = Math.round(base * DIFFICULTY_MULTIPLIER[difficulty]); // Difficulty scaling.
  const bonusSteps = Math.max(0, streakBefore - STREAK_BONUS_THRESHOLD + 1); // Steps past the threshold.
  const bonus = Math.min(STREAK_BONUS_CAP, bonusSteps * STREAK_BONUS_PER_STEP); // Capped streak bonus.
  return scaled + bonus;
}
function freshPlayer(setup: PlayerSetup): PlayerState {
  return { ...setup, score: 0, streak: 0, bestStreak: 0, correctCount: 0, wrongAttempts: 0, stealsWon: 0 };
}
/** Create a new match. Regulation questions come first; extras become tiebreak reserve. */
export function createMatch(config: MatchConfig): MatchState {
  const rounds = Math.max(1, Math.min(config.rounds, config.questions.length)); // Clamp to the pool.
  const timerSeconds = Math.max(0, config.timerSeconds ?? 0); // Timer is optional.
  return {
    players: [freshPlayer(config.players[0]), freshPlayer(config.players[1])],
    queue: config.questions.slice(0, rounds),
    reserve: config.questions.slice(rounds),
    totalRounds: rounds,
    questionNumber: 1,
    starterIndex: 0,
    activeIndex: 0,
    attemptsUsed: [0, 0],
    eliminated: [[], []],
    phase: config.questions.length === 0 ? "finished" : "answering",
    isTiebreak: false,
    timerSeconds,
    timerRemaining: timerSeconds,
    lastPoints: 0,
    results: [],
    winnerIndex: null,
    isDraw: config.questions.length === 0,
  };
}
/** The question currently on the board, or null when the match is over. */
export function currentQuestion(state: MatchState): Question | null {
  return state.queue[0] ?? null;
}
/** Attempts the active player has left on this question. */
export function attemptsLeft(state: MatchState): number {
  return MAX_ATTEMPTS_PER_PLAYER - state.attemptsUsed[state.activeIndex];
}
function cloneState(state: MatchState): MatchState {
  return {
    ...state,
    players: [{ ...state.players[0] }, { ...state.players[1] }] as [PlayerState, PlayerState],
    queue: [...state.queue], reserve: [...state.reserve],
    attemptsUsed: [...state.attemptsUsed] as [number, number],
    eliminated: [[...state.eliminated[0]], [...state.eliminated[1]]] as [number[], number[]],
    results: [...state.results],
  };
}
/** Hand the turn to the opponent as a steal, or reveal if the steal also failed. */
function exhaustTurn(state: MatchState): MatchState {
  if (state.phase === "answering") {
    state.phase = "steal"; // Opponent gets their own 3 attempts.
    state.activeIndex = 1 - state.starterIndex; // Steal goes to the non-starter.
    state.timerRemaining = state.timerSeconds; // Fresh clock for the steal.
  } else {
    state.phase = "revealed"; // Both players failed: reveal the answer.
    state.results.push({
      questionId: state.queue[0]?.id ?? "", scorerIndex: null, pointsAwarded: 0,
      attemptsUsed: [...state.attemptsUsed] as [number, number],
      wasSteal: false, wasTiebreak: state.isTiebreak,
    });
  }
  return state;
}
/**
 * Answer the current question with a choice index.
 * Correct: score by attempt/difficulty/streak, reveal. Wrong: eliminate the
 * choice for this player; after 3 fails the steal passes to the opponent
 * with their own 3 attempts on a fresh board; if both fail, reveal.
 */
export function answerQuestion(state: MatchState, choiceIndex: number): MatchState {
  const question = currentQuestion(state);
  if (!question || (state.phase !== "answering" && state.phase !== "steal")) return state; // No live turn.
  if (state.eliminated[state.activeIndex].includes(choiceIndex)) return state; // Already eliminated.
  if (choiceIndex < 0 || choiceIndex > 3) return state; // Out of range guard.
  const next = cloneState(state);
  const me = next.players[next.activeIndex]; // Active player record.
  const attemptIndex = next.attemptsUsed[next.activeIndex]; // 0-based attempt number.
  next.attemptsUsed[next.activeIndex] += 1; // Consume the attempt.
  if (choiceIndex === question.correctIndex) {
    const points = scoreForAttempt(attemptIndex, question.difficulty, me.streak); // Score the answer.
    me.score += points; me.streak += 1; me.bestStreak = Math.max(me.bestStreak, me.streak);
    me.correctCount += 1; next.lastPoints = points;
    if (next.phase === "steal") me.stealsWon += 1; // Credit the steal.
    next.results.push({
      questionId: question.id, scorerIndex: next.activeIndex, pointsAwarded: points,
      attemptsUsed: [...next.attemptsUsed] as [number, number],
      wasSteal: next.phase === "steal", wasTiebreak: next.isTiebreak,
    });
    next.phase = "revealed"; // Show the explanation panel.
    return next;
  }
  me.wrongAttempts += 1; me.streak = 0; // A miss breaks the streak.
  next.eliminated[next.activeIndex].push(choiceIndex); // Eliminate this choice for this player.
  next.lastPoints = 0;
  if (next.attemptsUsed[next.activeIndex] >= MAX_ATTEMPTS_PER_PLAYER) return exhaustTurn(next);
  next.timerRemaining = next.timerSeconds; // Fresh clock per attempt.
  return next;
}
/** Voluntarily pass: counts as exhausting the turn (steal or reveal). */
export function passQuestion(state: MatchState): MatchState {
  if (state.phase !== "answering" && state.phase !== "steal") return state;
  const next = cloneState(state);
  next.attemptsUsed[next.activeIndex] = MAX_ATTEMPTS_PER_PLAYER; // Passing spends the turn.
  next.players[next.activeIndex].streak = 0; // Passing breaks the streak.
  return exhaustTurn(next);
}
/** Advance the turn timer; hitting zero exhausts the turn like a pass. */
export function tickTimer(state: MatchState, elapsedSeconds = 1): MatchState {
  if (state.timerSeconds <= 0 || (state.phase !== "answering" && state.phase !== "steal")) return state;
  const next = cloneState(state);
  next.timerRemaining = Math.max(0, next.timerRemaining - elapsedSeconds); // Count down.
  if (next.timerRemaining <= 0) {
    next.attemptsUsed[next.activeIndex] = MAX_ATTEMPTS_PER_PLAYER; // Time out = turn spent.
    next.players[next.activeIndex].streak = 0;
    return exhaustTurn(next);
  }
  return next;
}
/** Winner by score: 0, 1, or null for a tie. */
export function determineWinner(state: MatchState): number | null {
  const [a, b] = state.players;
  if (a.score === b.score) return null;
  return a.score > b.score ? 0 : 1;
}
/**
 * Move to the next question after a reveal. Starters alternate. A tied
 * regulation finish draws sudden-death tiebreak questions from the reserve
 * until someone leads or the reserve runs out (then it is a draw).
 */
export function nextQuestion(state: MatchState): MatchState {
  if (state.phase !== "revealed") return state; // Only advance from a reveal.
  const next = cloneState(state);
  next.queue = next.queue.slice(1); // Retire the finished question.
  next.attemptsUsed = [0, 0]; next.eliminated = [[], []]; next.lastPoints = 0;
  next.timerRemaining = next.timerSeconds;
  if (next.queue.length === 0) {
    const leader = determineWinner(next);
    if (leader === null && next.reserve.length > 0) {
      next.queue = [next.reserve[0]]; next.reserve = next.reserve.slice(1); // Sudden death.
      next.isTiebreak = true;
    } else {
      next.phase = "finished"; next.winnerIndex = leader; next.isDraw = leader === null;
      return next;
    }
  } else if (!next.isTiebreak) {
    next.questionNumber += 1; // Regulation counter only.
  }
  if (next.isTiebreak && next.queue.length > 0 && next.results.length >= next.totalRounds) {
    next.questionNumber = next.totalRounds + 1; // Display tiebreaks past regulation.
  }
  next.starterIndex = 1 - next.starterIndex; // Alternate who starts.
  next.activeIndex = next.starterIndex;
  next.phase = "answering";
  return next;
}
/** CPU decision: correct with difficulty-based probability, else a live wrong choice. */
export function cpuChooseChoice(state: MatchState, random: () => number = Math.random): number {
  const question = currentQuestion(state);
  if (!question) return 0;
  const cpu = state.players[state.activeIndex];
  const eliminated = state.eliminated[state.activeIndex];
  const liveWrong = [0, 1, 2, 3].filter((i) => i !== question.correctIndex && !eliminated.includes(i));
  const knowsIt = random() < CPU_CORRECT_PROBABILITY[cpu.cpuDifficulty]; // Difficulty-based knowledge roll.
  if (knowsIt || liveWrong.length === 0) return question.correctIndex;
  return liveWrong[Math.floor(random() * liveWrong.length)]; // Guess among live wrong choices.
}
/** League points for one match from one player's perspective. */
export function leaguePoints(myScore: number, opponentScore: number): number {
  if (myScore === opponentScore) return LEAGUE_POINTS_DRAW;
  if (myScore < opponentScore) return LEAGUE_POINTS_LOSS;
  const blowout = myScore - opponentScore >= LEAGUE_BLOWOUT_MARGIN ? LEAGUE_BLOWOUT_BONUS : 0;
  return LEAGUE_POINTS_WIN + blowout;
}
/** Sort leaderboard: points, then wins, then total score, then name. */
export function sortLeaderboard(entries: readonly LeaderboardEntry[]): LeaderboardEntry[] {
  return [...entries].sort((a, b) =>
    b.points - a.points || b.wins - a.wins || b.totalScore - a.totalScore || a.name.localeCompare(b.name));
}
/** Build an 8-entrant bracket with standard seeding (1v8, 4v5, 2v7, 3v6). */
export function buildBracket(entrants: readonly BracketEntrant[]): Bracket {
  const seeded = [...entrants].sort((a, b) => a.seed - b.seed).slice(0, BRACKET_ENTRANT_COUNT);
  const pairings: [number, number][] = [[0, 7], [3, 4], [1, 6], [2, 5]]; // Standard seed pairings.
  const matches: BracketMatch[] = pairings.map(([a, b], i) => ({
    id: `qf${i + 1}`, round: "Quarterfinal",
    slotA: seeded[a]?.id ?? null, slotB: seeded[b]?.id ?? null,
    winnerId: null, scoreA: null, scoreB: null,
  }));
  matches.push(
    { id: "sf1", round: "Semifinal", slotA: null, slotB: null, winnerId: null, scoreA: null, scoreB: null },
    { id: "sf2", round: "Semifinal", slotA: null, slotB: null, winnerId: null, scoreA: null, scoreB: null },
    { id: "final", round: "Championship Final", slotA: null, slotB: null, winnerId: null, scoreA: null, scoreB: null },
  );
  return { entrants: seeded, matches, championId: null };
}
const BRACKET_FEED: Record<string, { matchId: string; slot: "slotA" | "slotB" }> = {
  qf1: { matchId: "sf1", slot: "slotA" }, qf2: { matchId: "sf1", slot: "slotB" },
  qf3: { matchId: "sf2", slot: "slotA" }, qf4: { matchId: "sf2", slot: "slotB" },
  sf1: { matchId: "final", slot: "slotA" }, sf2: { matchId: "final", slot: "slotB" },
};
/** Record a bracket result and advance the winner (or crown the champion). */
export function advanceBracket(bracket: Bracket, matchId: string, winnerId: string,
  scoreA: number | null = null, scoreB: number | null = null): Bracket {
  const matches = bracket.matches.map((m) => ({ ...m })); // Immutable update.
  const match = matches.find((m) => m.id === matchId);
  if (!match || match.winnerId) return bracket; // Unknown or already decided.
  if (winnerId !== match.slotA && winnerId !== match.slotB) return bracket; // Winner must be a participant.
  match.winnerId = winnerId; match.scoreA = scoreA; match.scoreB = scoreB;
  const feed = BRACKET_FEED[matchId];
  let championId = bracket.championId;
  if (feed) {
    const target = matches.find((m) => m.id === feed.matchId);
    if (target) target[feed.slot] = winnerId; // Advance into the next round.
  } else if (matchId === "final") {
    championId = winnerId; // Crown the champion.
  }
  return { entrants: bracket.entrants, matches, championId };
}
/** Simulate a demo-vs-demo bracket match deterministically from a seed. */
export function simulateBracketMatch(bracket: Bracket, matchId: string, seedText: string): Bracket {
  const match = bracket.matches.find((m) => m.id === matchId);
  if (!match || !match.slotA || !match.slotB || match.winnerId) return bracket;
  const random = seededRandom(hashSeed(`${seedText}:${matchId}`)); // Reproducible simulation.
  const scoreA = 200 + Math.floor(random() * 600); // Plausible match score range.
  let scoreB = 200 + Math.floor(random() * 600);
  if (scoreB === scoreA) scoreB += 10; // Bracket matches cannot draw.
  return advanceBracket(bracket, matchId, scoreA > scoreB ? match.slotA : match.slotB, scoreA, scoreB);
}
/** Achievement catalogue evaluated against career stats. */
export function evaluateAchievements(stats: CareerStats): Achievement[] {
  const defs: { id: string; title: string; description: string; icon: string; target: number; progress: number }[] = [
    { id: "first-match", title: "Enter the Arena", description: "Play your first match", icon: "⚔", target: 1, progress: stats.matchesPlayed },
    { id: "first-win", title: "First Victory", description: "Win a match", icon: "♕", target: 1, progress: stats.wins },
    { id: "ten-wins", title: "Seasoned Contender", description: "Win 10 matches", icon: "⛨", target: 10, progress: stats.wins },
    { id: "century", title: "Century of Light", description: "Answer 100 questions correctly", icon: "✦", target: 100, progress: stats.correctAnswers },
    { id: "streak-5", title: "On Fire", description: "Reach a 5-answer streak", icon: "★", target: 5, progress: stats.bestStreak },
    { id: "streak-10", title: "Unquenchable", description: "Reach a 10-answer streak", icon: "♨", target: 10, progress: stats.bestStreak },
    { id: "steal-10", title: "Thief in the Night", description: "Win 10 questions on a steal", icon: "☾", target: 10, progress: stats.stealsWon },
    { id: "score-5000", title: "Treasury", description: "Score 5,000 career points", icon: "♛", target: 5000, progress: stats.totalScore },
    { id: "champion", title: "Bibliochamp", description: "Win the Championship bracket", icon: "★", target: 1, progress: stats.championshipsWon },
    { id: "daily-7", title: "Daily Bread", description: "Complete 7 daily challenges", icon: "✦", target: 7, progress: stats.dailyChallengesCompleted },
    { id: "books-33", title: "Half the Canon", description: "Answer correctly from 33 books", icon: "☰", target: 33, progress: stats.booksCovered },
    { id: "books-66", title: "Whole Counsel", description: "Answer correctly from all 66 books", icon: "☰", target: 66, progress: stats.booksCovered },
  ];
  return defs.map((d) => ({ ...d, progress: Math.min(d.progress, d.target), unlocked: d.progress >= d.target }));
}
/** Local-date key like 2026-12-31, used for daily determinism. */
export function dateKeyFor(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, "0"); // Two-digit fields.
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}
/** Deterministic daily question set: same date, same questions, every device. */
export function dailyQuestions(questions: readonly Question[], dateKey: string,
  count = DAILY_CHALLENGE_QUESTION_COUNT): Question[] {
  return shuffleQuestions(questions, hashSeed(`bibliochamp-daily:${dateKey}`)).slice(0, count);
}
/** Deterministic single daily question (the verse-of-the-day companion). */
export function dailyQuestion(questions: readonly Question[], dateKey: string): Question | null {
  return dailyQuestions(questions, dateKey, 1)[0] ?? null;
}
/** Validate one question; returns human-readable issues (empty = valid). */
export function validateQuestion(question: Question): string[] {
  const issues: string[] = [];
  if (!question.id.trim()) issues.push("missing id");
  if (!BOOKS.some((b) => b.name === question.book)) issues.push(`unknown book "${question.book}"`);
  if (!question.prompt.trim()) issues.push("empty prompt");
  if (question.choices.length !== 4) issues.push("must have exactly 4 choices");
  if (new Set(question.choices.map((c) => c.trim().toLowerCase())).size !== question.choices.length) {
    issues.push("duplicate choices");
  }
  if (question.choices.some((c) => !c.trim())) issues.push("empty choice");
  if (question.correctIndex < 0 || question.correctIndex > 3) issues.push("correctIndex out of range");
  if (!question.reference.trim()) issues.push("missing reference");
  if (!question.verse.trim()) issues.push("missing verse");
  for (const section of EXPLANATION_SECTIONS) {
    if (!question.explanation[section.key]?.trim()) issues.push(`explanation missing "${section.label}"`);
  }
  return issues;
}
/** Validate a whole bank: per-question issues plus duplicate ids. */
export function validateBank(questions: readonly Question[]): { id: string; issues: string[] }[] {
  const seen = new Set<string>(); // Track ids for duplicates.
  const report: { id: string; issues: string[] }[] = [];
  for (const q of questions) {
    const issues = validateQuestion(q);
    if (seen.has(q.id)) issues.push("duplicate id in bank");
    seen.add(q.id);
    if (issues.length > 0) report.push({ id: q.id || "(no id)", issues });
  }
  return report;
}
export interface BookProgress {
  book: string; testament: Testament; total: number; seen: number; correct: number; percent: number;
}
/** Per-book progress across all 66 books from seen/correct question id sets. */
export function bookProgress(questions: readonly Question[], seenIds: ReadonlySet<string>,
  correctIds: ReadonlySet<string>): BookProgress[] {
  return BOOKS.map(({ name, testament }) => {
    const inBook = questions.filter((q) => q.book === name); // Questions for this book.
    const seen = inBook.filter((q) => seenIds.has(q.id)).length;
    const correct = inBook.filter((q) => correctIds.has(q.id)).length;
    return {
      book: name, testament, total: inBook.length, seen, correct,
      percent: inBook.length === 0 ? 0 : Math.round((correct / inBook.length) * 100),
    };
  });
}
/** Count questions grouped by a key extractor, sorted by count descending. */
export function countBy(questions: readonly Question[], key: (q: Question) => string): [string, number][] {
  const counts = new Map<string, number>();
  for (const q of questions) counts.set(key(q), (counts.get(key(q)) ?? 0) + 1);
  return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}

// ===== Exports =====
// All public API is exported inline above.
