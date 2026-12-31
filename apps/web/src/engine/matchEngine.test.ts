/**
 * Purpose: unit tests for the Bibliochamp match engine — attempts, steal,
 * scoring, timer, tiebreak, CPU, bracket, league, achievements, daily
 * determinism, filtering, validation, and book progress.
 * Built by Czerny Systems (https://www.czernysystems.com).
 */
// ===== Imports =====
import { describe, expect, it } from "vitest";
import type { Question } from "../domain/types";
import {
  advanceBracket, answerQuestion, attemptsLeft, bookProgress, buildBracket, countBy,
  cpuChooseChoice, createMatch, currentQuestion, dailyQuestion, dailyQuestions, dateKeyFor,
  determineWinner, evaluateAchievements, filterQuestions, hashSeed, leaguePoints, nextQuestion,
  passQuestion, scoreForAttempt, seededRandom, shuffleQuestions, simulateBracketMatch,
  sortLeaderboard, tickTimer, validateBank, validateQuestion, BOOKS,
  type BracketEntrant, type CareerStats, type MatchState, type PlayerSetup,
} from "./matchEngine";

// ===== Constants =====
const explanation = { who: "w", what: "w", when: "w", where: "w", why: "w", how: "w", spiritualTruth: "s", pointsToJesus: "p", cultureToday: "c" };
function makeQuestion(id: string, overrides: Partial<Question> = {}): Question {
  return {
    id, book: "Genesis", testament: "old", reference: "Genesis 1:1", category: "Creation",
    difficulty: "foundation", prompt: `Prompt ${id}?`, choices: ["A", "B", "C", "D"],
    correctIndex: 0, verse: "In the beginning God created the heaven and the earth.",
    explanation, ...overrides,
  };
}
const human = (name: string): PlayerSetup => ({ id: name, name, isCpu: false, cpuDifficulty: "disciple" });
const cpu = (difficulty: PlayerSetup["cpuDifficulty"]): PlayerSetup =>
  ({ id: "cpu", name: "CPU", isCpu: true, cpuDifficulty: difficulty });
function match(questionCount = 3, rounds = 3, timerSeconds = 0): MatchState {
  const questions = Array.from({ length: questionCount }, (_, i) => makeQuestion(`q${i + 1}`));
  return createMatch({ players: [human("Ada"), human("Ben")], questions, rounds, timerSeconds });
}
const wrong = (state: MatchState) => answerQuestion(state, (currentQuestion(state)!.correctIndex + 1) % 4);
const right = (state: MatchState) => answerQuestion(state, currentQuestion(state)!.correctIndex);

// ===== Core Logic =====
describe("scoring", () => {
  it("scores 100/60/30 by attempt at foundation", () => {
    expect(scoreForAttempt(0, "foundation", 0)).toBe(100);
    expect(scoreForAttempt(1, "foundation", 0)).toBe(60);
    expect(scoreForAttempt(2, "foundation", 0)).toBe(30);
  });
  it("scales by difficulty multiplier", () => {
    expect(scoreForAttempt(0, "disciple", 0)).toBe(150);
    expect(scoreForAttempt(0, "scholar", 0)).toBe(200);
    expect(scoreForAttempt(0, "champion", 0)).toBe(300);
    expect(scoreForAttempt(2, "champion", 0)).toBe(90);
  });
  it("adds a capped streak bonus from the threshold", () => {
    expect(scoreForAttempt(0, "foundation", 1)).toBe(100);
    expect(scoreForAttempt(0, "foundation", 2)).toBe(110);
    expect(scoreForAttempt(0, "foundation", 5)).toBe(140);
    expect(scoreForAttempt(0, "foundation", 99)).toBe(150); // Cap applies.
  });
});
describe("match flow: attempts, elimination, steal, reveal", () => {
  it("correct first attempt scores and reveals", () => {
    const s = right(match());
    expect(s.phase).toBe("revealed");
    expect(s.players[0].score).toBe(100);
    expect(s.results[0]).toMatchObject({ scorerIndex: 0, pointsAwarded: 100, wasSteal: false });
  });
  it("wrong attempt eliminates only that choice for that player and keeps the turn", () => {
    const s = wrong(match());
    expect(s.phase).toBe("answering");
    expect(s.activeIndex).toBe(0);
    expect(s.eliminated[0]).toHaveLength(1);
    expect(attemptsLeft(s)).toBe(2);
  });
  it("re-answering an eliminated choice is a no-op", () => {
    const s1 = wrong(match());
    const s2 = answerQuestion(s1, s1.eliminated[0][0]);
    expect(s2.attemptsUsed[0]).toBe(1);
  });
  it("second-attempt correct scores 60, third scores 30", () => {
    expect(right(wrong(match())).players[0].score).toBe(60);
    let s = wrong(match()); s = answerQuestion(s, 2); // Second wrong (choice index 2).
    expect(right(s).players[0].score).toBe(30);
  });
  it("after 3 fails the steal passes to the opponent with 3 fresh attempts", () => {
    let s = match();
    s = answerQuestion(s, 1); s = answerQuestion(s, 2); s = answerQuestion(s, 3);
    expect(s.phase).toBe("steal");
    expect(s.activeIndex).toBe(1);
    expect(attemptsLeft(s)).toBe(3);
    expect(s.eliminated[1]).toEqual([]); // Fresh board for the stealing player.
  });
  it("steal winner scores and is credited a steal", () => {
    let s = match();
    s = answerQuestion(s, 1); s = answerQuestion(s, 2); s = answerQuestion(s, 3);
    s = right(s);
    expect(s.players[1].score).toBe(100);
    expect(s.players[1].stealsWon).toBe(1);
    expect(s.results[0].wasSteal).toBe(true);
  });
  it("if both fail, the answer reveals with no points", () => {
    let s = match();
    s = answerQuestion(s, 1); s = answerQuestion(s, 2); s = answerQuestion(s, 3); // Starter fails out.
    s = answerQuestion(s, 1); s = answerQuestion(s, 2); s = answerQuestion(s, 3); // Steal fails out.
    expect(s.phase).toBe("revealed");
    expect(s.players[0].score + s.players[1].score).toBe(0);
    expect(s.results[0].scorerIndex).toBeNull();
  });
  it("a miss breaks the streak", () => {
    let s = right(match(4, 4)); s = nextQuestion(s); // Ada streak 1, Ben starts.
    s = passQuestion(s); // Ben passes, Ada steals.
    s = wrong(s);
    expect(s.players[0].streak).toBe(0);
  });
  it("pass hands over the steal, and passing the steal reveals", () => {
    let s = passQuestion(match());
    expect(s.phase).toBe("steal"); expect(s.activeIndex).toBe(1);
    s = passQuestion(s);
    expect(s.phase).toBe("revealed");
  });
  it("starters alternate each question", () => {
    let s = right(match()); expect(s.starterIndex).toBe(0);
    s = nextQuestion(s); expect(s.starterIndex).toBe(1); expect(s.activeIndex).toBe(1);
    s = right(s); s = nextQuestion(s); expect(s.starterIndex).toBe(0);
  });
  it("match finishes after regulation with a winner", () => {
    let s = match(2, 2);
    s = right(s); s = nextQuestion(s); s = passQuestion(s); s = passQuestion(s); s = nextQuestion(s);
    expect(s.phase).toBe("finished");
    expect(s.winnerIndex).toBe(0);
    expect(s.isDraw).toBe(false);
  });
  it("tied regulation goes to sudden-death tiebreak from the reserve", () => {
    let s = match(4, 2); // 2 regulation + 2 reserve.
    s = right(s); s = nextQuestion(s); s = right(s); s = nextQuestion(s); // 100-100.
    expect(s.phase).toBe("answering");
    expect(s.isTiebreak).toBe(true);
    s = right(s); s = nextQuestion(s);
    expect(s.phase).toBe("finished");
    expect(s.winnerIndex).not.toBeNull();
  });
  it("tied with no reserve left is a draw", () => {
    let s = match(1, 1);
    s = passQuestion(s); s = passQuestion(s); s = nextQuestion(s);
    expect(s.phase).toBe("finished"); expect(s.isDraw).toBe(true); expect(s.winnerIndex).toBeNull();
  });
  it("empty question pool finishes immediately as a draw", () => {
    const s = createMatch({ players: [human("A"), human("B")], questions: [], rounds: 5 });
    expect(s.phase).toBe("finished"); expect(s.isDraw).toBe(true);
  });
  it("determineWinner handles lead and tie", () => {
    const s = match(); expect(determineWinner(s)).toBeNull();
    expect(determineWinner(right(s))).toBe(0);
  });
  it("state updates are immutable", () => {
    const s = match(); const s2 = wrong(s);
    expect(s.attemptsUsed[0]).toBe(0); expect(s2.attemptsUsed[0]).toBe(1);
  });
});
describe("timer", () => {
  it("counts down and times out into a steal", () => {
    let s = match(3, 3, 10);
    s = tickTimer(s, 4); expect(s.timerRemaining).toBe(6); expect(s.phase).toBe("answering");
    s = tickTimer(s, 6);
    expect(s.phase).toBe("steal"); expect(s.activeIndex).toBe(1); expect(s.timerRemaining).toBe(10);
  });
  it("no timer means tick is a no-op", () => {
    const s = match(); expect(tickTimer(s, 5)).toBe(s);
  });
  it("a fresh clock starts each attempt", () => {
    let s = match(3, 3, 20); s = tickTimer(s, 15); s = wrong(s);
    expect(s.timerRemaining).toBe(20);
  });
});
describe("CPU opponent", () => {
  it("champion CPU is correct far more often than foundation CPU", () => {
    const trial = (difficulty: PlayerSetup["cpuDifficulty"]) => {
      const random = seededRandom(42); let correct = 0; const trials = 400;
      for (let i = 0; i < trials; i += 1) {
        const s = createMatch({ players: [cpu(difficulty), human("H")], questions: [makeQuestion("q")], rounds: 1 });
        if (cpuChooseChoice(s, random) === 0) correct += 1;
      }
      return correct / trials;
    };
    expect(trial("champion")).toBeGreaterThan(0.8);
    expect(trial("foundation")).toBeLessThan(0.6);
    expect(trial("champion")).toBeGreaterThan(trial("foundation"));
  });
  it("CPU never picks an eliminated choice", () => {
    const random = seededRandom(7);
    let s = createMatch({ players: [cpu("foundation"), human("H")], questions: [makeQuestion("q")], rounds: 1 });
    s = answerQuestion(s, 1); s = answerQuestion(s, 2);
    for (let i = 0; i < 50; i += 1) expect([0, 3]).toContain(cpuChooseChoice(s, random));
  });
});
describe("bracket", () => {
  const entrants: BracketEntrant[] = Array.from({ length: 8 }, (_, i) => ({
    id: `e${i + 1}`, name: `Entrant ${i + 1}`, seed: i + 1, isDemo: i > 0, isPlayer: i === 0,
  }));
  it("seeds 1v8, 4v5, 2v7, 3v6", () => {
    const b = buildBracket(entrants);
    expect(b.matches.slice(0, 4).map((m) => [m.slotA, m.slotB])).toEqual(
      [["e1", "e8"], ["e4", "e5"], ["e2", "e7"], ["e3", "e6"]]);
  });
  it("advances winners to semifinals, final, and champion", () => {
    let b = buildBracket(entrants);
    b = advanceBracket(b, "qf1", "e1"); b = advanceBracket(b, "qf2", "e4");
    expect(b.matches.find((m) => m.id === "sf1")).toMatchObject({ slotA: "e1", slotB: "e4" });
    b = advanceBracket(b, "qf3", "e2"); b = advanceBracket(b, "qf4", "e3");
    b = advanceBracket(b, "sf1", "e1"); b = advanceBracket(b, "sf2", "e2");
    expect(b.matches.find((m) => m.id === "final")).toMatchObject({ slotA: "e1", slotB: "e2" });
    b = advanceBracket(b, "final", "e1");
    expect(b.championId).toBe("e1");
  });
  it("rejects non-participant winners and re-deciding a match", () => {
    const b = buildBracket(entrants);
    expect(advanceBracket(b, "qf1", "e3")).toBe(b);
    const decided = advanceBracket(b, "qf1", "e1");
    expect(advanceBracket(decided, "qf1", "e8")).toBe(decided);
  });
  it("simulation is deterministic and never draws", () => {
    const b = buildBracket(entrants);
    const a = simulateBracketMatch(b, "qf1", "season-1");
    const c = simulateBracketMatch(b, "qf1", "season-1");
    expect(a.matches[0]).toEqual(c.matches[0]);
    expect(a.matches[0].scoreA).not.toBe(a.matches[0].scoreB);
  });
});
describe("league, leaderboard, achievements", () => {
  it("league points: win 3, blowout 4, draw 1, loss 0", () => {
    expect(leaguePoints(500, 300)).toBe(3);
    expect(leaguePoints(700, 300)).toBe(4);
    expect(leaguePoints(300, 300)).toBe(1);
    expect(leaguePoints(100, 300)).toBe(0);
  });
  it("leaderboard sorts by points, wins, score, name", () => {
    const entries = [
      { id: "1", name: "Zed", points: 6, wins: 2, draws: 0, losses: 0, totalScore: 900, isDemo: true },
      { id: "2", name: "Ada", points: 6, wins: 2, draws: 0, losses: 0, totalScore: 1200, isDemo: false },
      { id: "3", name: "Ben", points: 9, wins: 3, draws: 0, losses: 0, totalScore: 100, isDemo: true },
    ];
    expect(sortLeaderboard(entries).map((e) => e.name)).toEqual(["Ben", "Ada", "Zed"]);
  });
  it("achievements unlock at targets and clamp progress", () => {
    const stats: CareerStats = {
      matchesPlayed: 12, wins: 10, draws: 0, losses: 2, totalScore: 99999, correctAnswers: 150,
      wrongAttempts: 40, bestStreak: 6, stealsWon: 3, championshipsWon: 0,
      dailyChallengesCompleted: 7, booksCovered: 40,
    };
    const list = evaluateAchievements(stats);
    expect(list.find((a) => a.id === "ten-wins")?.unlocked).toBe(true);
    expect(list.find((a) => a.id === "champion")?.unlocked).toBe(false);
    expect(list.find((a) => a.id === "score-5000")?.progress).toBe(5000);
    expect(list).toHaveLength(12);
  });
});
describe("daily determinism and shuffling", () => {
  const pool = Array.from({ length: 40 }, (_, i) => makeQuestion(`q${i}`));
  it("same date gives the same daily set on every device", () => {
    expect(dailyQuestions(pool, "2026-12-31").map((q) => q.id))
      .toEqual(dailyQuestions(pool, "2026-12-31").map((q) => q.id));
    expect(dailyQuestions(pool, "2026-12-31")).toHaveLength(5);
  });
  it("different dates give different sets", () => {
    expect(dailyQuestions(pool, "2026-12-31").map((q) => q.id))
      .not.toEqual(dailyQuestions(pool, "2027-01-01").map((q) => q.id));
  });
  it("dailyQuestion is stable and dateKeyFor formats locally", () => {
    expect(dailyQuestion(pool, "2026-12-31")?.id).toBe(dailyQuestion(pool, "2026-12-31")?.id);
    expect(dateKeyFor(new Date(2026, 0, 5))).toBe("2026-01-05");
  });
  it("seeded shuffle is reproducible and lossless", () => {
    const a = shuffleQuestions(pool, hashSeed("x")); const b = shuffleQuestions(pool, hashSeed("x"));
    expect(a.map((q) => q.id)).toEqual(b.map((q) => q.id));
    expect(new Set(a.map((q) => q.id)).size).toBe(40);
  });
});
describe("filtering, validation, book progress", () => {
  const pool = [
    makeQuestion("a", { book: "Genesis", category: "Creation" }),
    makeQuestion("b", { book: "John", testament: "new", category: "Miracles", difficulty: "scholar", prompt: "Water into wine?" }),
    makeQuestion("c", { book: "Psalms", category: "Worship", difficulty: "disciple" }),
  ];
  it("filters by testament, book, category, difficulty, search", () => {
    expect(filterQuestions(pool, { testament: "new" }).map((q) => q.id)).toEqual(["b"]);
    expect(filterQuestions(pool, { book: "Psalms" })).toHaveLength(1);
    expect(filterQuestions(pool, { category: "Creation" })).toHaveLength(1);
    expect(filterQuestions(pool, { difficulty: "scholar" })).toHaveLength(1);
    expect(filterQuestions(pool, { search: "wine" })).toHaveLength(1);
    expect(filterQuestions(pool, {})).toHaveLength(3);
  });
  it("valid question passes; broken ones report issues", () => {
    expect(validateQuestion(pool[0])).toEqual([]);
    const broken = makeQuestion("x", { book: "Enoch", correctIndex: 9, choices: ["A", "A", "", "D"] });
    const issues = validateQuestion(broken);
    expect(issues.length).toBeGreaterThanOrEqual(4);
  });
  it("bank validation catches duplicate ids", () => {
    const report = validateBank([pool[0], { ...pool[1], id: "a" }]);
    expect(report).toHaveLength(1);
    expect(report[0].issues.join(" ")).toContain("duplicate id");
  });
  it("book progress covers all 66 books in order", () => {
    expect(BOOKS).toHaveLength(66);
    expect(BOOKS[0].name).toBe("Genesis");
    expect(BOOKS[65].name).toBe("Revelation");
    const progress = bookProgress(pool, new Set(["a", "b"]), new Set(["a"]));
    expect(progress).toHaveLength(66);
    expect(progress.find((p) => p.book === "Genesis")).toMatchObject({ total: 1, seen: 1, correct: 1, percent: 100 });
    expect(progress.find((p) => p.book === "John")).toMatchObject({ seen: 1, correct: 0, percent: 0 });
  });
  it("countBy groups and sorts", () => {
    expect(countBy(pool, (q) => q.testament)).toEqual([["old", 2], ["new", 1]]);
  });
});

// ===== Exports =====
// Test module; no exports.
