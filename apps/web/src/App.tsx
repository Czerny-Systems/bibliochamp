/**
 * Purpose: Bibliochamp web app — majestic Bible championship arena with
 * hash-routed views: home, play setup, match arena, championship bracket,
 * leaderboard, daily devotion + challenge, study library, 66-book progress
 * map, profile/stats, achievements, match history, settings/sound,
 * help/rules, admin question browser, and about.
 * Why: one shell wiring the pure match engine, synthesized sound, question
 * bank, and local persistence into a mobile-first neumorphic sapphire-and-gold experience.
 * Built by Czerny Systems (https://www.czernysystems.com).
 * Copyright © Czerny Systems. All Rights Reserved.
 */
// ===== Imports =====
import { useEffect, useMemo, useRef, useState } from "react"; // React state/effects.
import type { Difficulty, Question } from "./domain/types"; // Domain contract.
import {
  advanceBracket, answerQuestion, attemptsLeft, bookProgress, buildBracket, countBy,
  cpuChooseChoice, createMatch, currentQuestion, dailyQuestions, dateKeyFor,
  evaluateAchievements, filterQuestions, leaguePoints, nextQuestion, passQuestion,
  shuffleQuestions, simulateBracketMatch, sortLeaderboard, tickTimer, validateBank,
  BOOKS, CPU_THINK_DELAY_MS, EXPLANATION_SECTIONS, MAX_ATTEMPTS_PER_PLAYER,
  type Bracket, type MatchState,
} from "./engine/matchEngine"; // Pure game logic.
import { soundEngine } from "./audio/soundEngine"; // Synthesized sound.
import { ALL_QUESTIONS, BANK_SOURCES } from "./data/questions/index"; // Question bank.
import { dailyForDate } from "./data/daily"; // Daily devotion content.
import {
  appendHistory, careerStats, championshipEntrants, clearHistory, DEMO_LEADERBOARD,
  loadBookmarks, loadBracket, loadChampionshipsWon, loadDailyDone, loadHistory, loadNotes,
  loadProfile, loadProgress, localLeaderboardEntry, markDailyDone, recordProgress,
  saveBracket, saveChampionshipsWon, saveNote, saveProfile, toggleBookmark,
  type MatchRecord,
} from "./features/storage"; // Local persistence + labelled demo data.
import {
  AttemptPips, Badge, BarChart, CrownMark, DonutChart, EmptyState, GlassCard,
  GoldButton, NavIcon, ProgressBar, SectionTitle, Stat,
} from "./components/ui"; // Shared neumorphic primitives.

// ===== Constants =====
const CZERNY_URL = "https://www.czernysystems.com"; // Canonical builder link, exact.
const ROUTES = ["home", "play", "match", "championship", "leaderboard", "daily", "study",
  "books", "profile", "achievements", "history", "settings", "help", "admin", "about"] as const;
type Route = (typeof ROUTES)[number];
const NAV: { route: Route; label: string }[] = [
  { route: "home", label: "Arena" }, { route: "play", label: "Play" },
  { route: "championship", label: "Championship" }, { route: "daily", label: "Daily" },
  { route: "study", label: "Study" }, { route: "books", label: "66 Books" },
  { route: "leaderboard", label: "Leaderboard" }, { route: "profile", label: "Profile" },
  { route: "help", label: "Rules" },
];
// Mobile floating navbar tabs; center Play is the raised gold button.
// Aliases keep the right tab lit on related routes (match -> Play, etc).
const MOBILE_NAV: { route: Route; label: string; icon: "arena" | "daily" | "play" | "study" | "profile"; aliases: Route[] }[] = [
  { route: "home", label: "Arena", icon: "arena", aliases: ["home"] },
  { route: "daily", label: "Daily", icon: "daily", aliases: ["daily"] },
  { route: "play", label: "Play", icon: "play", aliases: ["play", "match", "championship"] },
  { route: "study", label: "Study", icon: "study", aliases: ["study", "books"] },
  { route: "profile", label: "Profile", icon: "profile", aliases: ["profile", "leaderboard", "achievements", "history", "settings", "help", "admin", "about"] },
];
const DIFFICULTIES: { value: Difficulty; label: string }[] = [
  { value: "foundation", label: "Foundation" }, { value: "disciple", label: "Disciple" },
  { value: "scholar", label: "Scholar" }, { value: "champion", label: "Champion" },
];
const ROUND_OPTIONS = [5, 10, 15, 20]; // Regulation lengths offered in setup.
const TIMER_OPTIONS = [0, 20, 30, 60]; // Per-turn timer choices; 0 is off.
const CHOICE_LETTERS = ["A", "B", "C", "D"]; // Choice plate letters.
const DEMO_CPU_DIFFICULTY: Record<string, Difficulty> = {
  Quarterfinal: "disciple", Semifinal: "scholar", "Championship Final": "champion",
}; // Bracket rivals get stronger each round.

function routeFromHash(): Route {
  const raw = window.location.hash.replace(/^#\/?/, "").split("?")[0]; // Strip "#/".
  return (ROUTES as readonly string[]).includes(raw) ? (raw as Route) : "home";
}
function go(route: Route): void { window.location.hash = `/${route}`; }
function difficultyLabel(d: Difficulty): string {
  return DIFFICULTIES.find((x) => x.value === d)?.label ?? d;
}
interface MatchContext { mode: string; championshipMatchId?: string; dailyDateKey?: string }

// ===== Core Logic =====
export default function App() {
  const [route, setRoute] = useState<Route>(() => routeFromHash());
  const [profile, setProfile] = useState(loadProfile);
  const [history, setHistory] = useState<MatchRecord[]>(loadHistory);
  const [bookmarks, setBookmarks] = useState<string[]>(loadBookmarks);
  const [notes, setNotes] = useState<Record<string, string>>(loadNotes);
  const [progress, setProgress] = useState(loadProgress);
  const [bracket, setBracket] = useState<Bracket | null>(loadBracket);
  const [dailyDone, setDailyDone] = useState<string[]>(loadDailyDone);
  const [match, setMatch] = useState<MatchState | null>(null);
  const [matchContext, setMatchContext] = useState<MatchContext>({ mode: "Exhibition" });
  const recordedMatchRef = useRef<string>(""); // Guards one history record per match.
  const [soundTick, setSoundTick] = useState(0); // Re-render after sound setting changes.
  // Play-setup fields.
  const [mode, setMode] = useState<"cpu" | "pass">("cpu");
  const [playerOne, setPlayerOne] = useState(profile.name);
  const [playerTwo, setPlayerTwo] = useState("Challenger");
  const [cpuDifficulty, setCpuDifficulty] = useState<Difficulty>("disciple");
  const [rounds, setRounds] = useState(10);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [filterTestament, setFilterTestament] = useState("all");
  const [filterCategory, setFilterCategory] = useState("all");
  const [filterBook, setFilterBook] = useState("all");
  const [filterDifficulty, setFilterDifficulty] = useState("all");
  // Study-library fields.
  const [studySearch, setStudySearch] = useState("");
  const [studyBookmarkedOnly, setStudyBookmarkedOnly] = useState(false);
  const [selectedQuestion, setSelectedQuestion] = useState<Question | null>(null);
  const [adminSearch, setAdminSearch] = useState("");

  useEffect(() => {
    const onHash = () => { setRoute(routeFromHash()); window.scrollTo({ top: 0 }); };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  const categories = useMemo(() => countBy(ALL_QUESTIONS, (q) => q.category).map(([c]) => c), []);
  const booksWithQuestions = useMemo(() => BOOKS.filter((b) => ALL_QUESTIONS.some((q) => q.book === b.name)), []);
  const seenSet = useMemo(() => new Set(progress.seenIds), [progress]);
  const correctSet = useMemo(() => new Set(progress.correctIds), [progress]);
  const progressByBook = useMemo(() => bookProgress(ALL_QUESTIONS, seenSet, correctSet), [seenSet, correctSet]);
  const booksCovered = useMemo(
    () => new Set(ALL_QUESTIONS.filter((q) => correctSet.has(q.id)).map((q) => q.book)).size, [correctSet]);
  const stats = useMemo(() => careerStats(history, booksCovered), [history, booksCovered]);
  const todayKey = dateKeyFor(new Date());
  const daily = useMemo(() => dailyForDate(todayKey), [todayKey]);

  /** First gesture unlocks audio (autoplay-safe) and starts the pad. */
  function unlockSound(): void {
    if (soundEngine.unlock() && soundEngine.settings.soundtrack) soundEngine.startSoundtrack();
  }
  function startMatch(next: MatchState, context: MatchContext): void {
    recordedMatchRef.current = ""; // New match, new record slot.
    setMatch(next); setMatchContext(context); go("match");
    soundEngine.playCountdown();
  }
  function launchSetupMatch(): void {
    unlockSound();
    const pool = filterQuestions(ALL_QUESTIONS, {
      testament: filterTestament as "all" | "old" | "new",
      category: filterCategory, book: filterBook,
      difficulty: filterDifficulty as "all" | Difficulty,
    });
    const shuffled = shuffleQuestions(pool.length >= 3 ? pool : ALL_QUESTIONS);
    startMatch(createMatch({
      players: [
        { id: "player", name: playerOne.trim() || "Champion", isCpu: false, cpuDifficulty },
        mode === "cpu"
          ? { id: "cpu", name: `CPU ${difficultyLabel(cpuDifficulty)}`, isCpu: true, cpuDifficulty }
          : { id: "player2", name: playerTwo.trim() || "Challenger", isCpu: false, cpuDifficulty },
      ],
      questions: shuffled, rounds: Math.min(rounds, shuffled.length), timerSeconds,
    }), { mode: mode === "cpu" ? `Vs CPU (${difficultyLabel(cpuDifficulty)})` : "Pass and Play" });
  }
  /** Apply an answer, with sound and study-progress side effects. */
  function applyAnswer(choiceIndex: number): void {
    if (!match) return;
    const question = currentQuestion(match);
    const next = answerQuestion(match, choiceIndex);
    if (next === match) return;
    if (question && choiceIndex === question.correctIndex) soundEngine.playCorrect();
    else {
      soundEngine.playWrong();
      if (next.phase === "steal" && match.phase === "answering") setTimeout(() => soundEngine.playSteal(), 260);
    }
    if (next.phase === "revealed" && question) {
      const scorer = next.results[next.results.length - 1]?.scorerIndex;
      setProgress(recordProgress([question.id], scorer !== null && scorer !== undefined ? [question.id] : []));
    }
    setMatch(next);
  }
  function applyPass(): void {
    if (!match) return;
    soundEngine.playPass();
    const next = passQuestion(match);
    if (next.phase === "steal") setTimeout(() => soundEngine.playSteal(), 260);
    const question = currentQuestion(match);
    if (next.phase === "revealed" && question) setProgress(recordProgress([question.id], []));
    setMatch(next);
  }
  // CPU takes its turn after a human-feeling delay.
  useEffect(() => {
    if (!match || match.phase === "revealed" || match.phase === "finished") return;
    const active = match.players[match.activeIndex];
    if (!active.isCpu) return;
    const delay = CPU_THINK_DELAY_MS[active.cpuDifficulty];
    const timer = setTimeout(() => applyAnswer(cpuChooseChoice(match)), delay);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [match]);
  // Optional per-turn countdown.
  useEffect(() => {
    if (!match || match.timerSeconds <= 0) return;
    if (match.phase !== "answering" && match.phase !== "steal") return;
    const timer = setInterval(() => {
      setMatch((current) => {
        if (!current) return current;
        if (current.timerRemaining <= 6 && current.timerRemaining > 1) soundEngine.playTick();
        const next = tickTimer(current, 1);
        if (next.phase === "steal" && current.phase === "answering") soundEngine.playSteal();
        return next;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [match?.phase, match?.timerSeconds, match?.activeIndex, match?.questionNumber]); // eslint-disable-line react-hooks/exhaustive-deps
  // Record a finished match exactly once: history, bracket, daily, fanfare.
  useEffect(() => {
    if (!match || match.phase !== "finished") return;
    const fingerprint = `${matchContext.mode}:${match.players[0].score}-${match.players[1].score}:${match.results.length}`;
    if (recordedMatchRef.current === fingerprint) return;
    recordedMatchRef.current = fingerprint;
    const [me, opponent] = match.players;
    const result = match.isDraw ? "draw" : match.winnerIndex === 0 ? "win" : "loss";
    const record: MatchRecord = {
      id: `match-${Date.now()}`, date: new Date().toISOString(), mode: matchContext.mode,
      playerName: me.name, opponentName: opponent.name,
      playerScore: me.score, opponentScore: opponent.score, result,
      correctAnswers: me.correctCount, wrongAttempts: me.wrongAttempts,
      bestStreak: me.bestStreak, stealsWon: me.stealsWon,
      leaguePoints: leaguePoints(me.score, opponent.score),
      books: [...new Set(match.results.map((r) => ALL_QUESTIONS.find((q) => q.id === r.questionId)?.book ?? ""))].filter(Boolean),
    };
    setHistory(appendHistory(record));
    if (matchContext.dailyDateKey) setDailyDone(markDailyDone(matchContext.dailyDateKey));
    if (matchContext.championshipMatchId && bracket) {
      const winnerId = result === "win" ? "player"
        : bracket.matches.find((m) => m.id === matchContext.championshipMatchId)?.slotB ?? "player";
      const updated = advanceBracket(bracket, matchContext.championshipMatchId, winnerId, me.score, opponent.score);
      setBracket(updated); saveBracket(updated);
      if (updated.championId === "player") {
        saveChampionshipsWon(loadChampionshipsWon() + 1);
        soundEngine.playChampionship();
        return;
      }
    }
    if (result === "win") soundEngine.playWin(); else if (result === "loss") soundEngine.playLose();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [match?.phase]);

  // ===== Views: home, setup, match =====
  function renderHome() {
    const achievements = evaluateAchievements(stats);
    return (
      <>
        <GlassCard className="hero">
          <CrownMark size={64} />
          <p className="eyebrow">The Bible Championship Arena</p>
          <h1><span className="gold-text">Bibliochamp</span></h1>
          <p className="tagline">
            Sixty-six books. Three attempts. One steal. Step into the midnight arena,
            answer with courage, and let every question teach you something eternal.
          </p>
          <div className="btn-row hero-actions">
            <GoldButton onClick={() => { unlockSound(); go("play"); }}>⚔ Enter the Arena</GoldButton>
            <GoldButton variant="ghost" onClick={() => go("daily")}>✦ Daily Bread</GoldButton>
            <GoldButton variant="ghost" onClick={() => go("championship")}>♕ Championship</GoldButton>
          </div>
          <p className="faint" style={{ marginTop: 18 }}>
            {ALL_QUESTIONS.length} questions across {booksWithQuestions.length} books ·{" "}
            {dailyDone.includes(todayKey) ? "Today's challenge complete ✓" : "Today's challenge awaits"}
          </p>
        </GlassCard>
        <div className="grid grid-4">
          <GlassCard><Stat label="Matches" value={stats.matchesPlayed} /></GlassCard>
          <GlassCard><Stat label="Wins" value={stats.wins} /></GlassCard>
          <GlassCard><Stat label="Career Points" value={stats.totalScore.toLocaleString()} /></GlassCard>
          <GlassCard><Stat label="Books Covered" value={`${booksCovered}/66`} /></GlassCard>
        </div>
        <SectionTitle eyebrow="Choose your contest" title="Ways to Compete" />
        <div className="grid grid-3">
          {[
            { icon: "♞", title: "Face the CPU", body: "Four strengths, from Foundation to a Champion CPU that rarely misses. Pick your rounds, filters, and timer.", route: "play" as Route },
            { icon: "♟♟", title: "Pass and Play", body: "Two names, one device, alternating starts. Three attempts each, and the steal keeps every question alive.", route: "play" as Route },
            { icon: "♕", title: "Championship Bracket", body: "Eight entrants, single elimination. You and seven demo rivals; the crown is earned one match at a time.", route: "championship" as Route },
            { icon: "✦", title: "Daily Bread", body: "A verse, a topic, a reflection, a prayer, a reading — and a five-question daily challenge, same for everyone today.", route: "daily" as Route },
            { icon: "☰", title: "Study Library", body: "Browse and search every question with its nine-part explanation. Bookmark, take notes, grow between matches.", route: "study" as Route },
            { icon: "✧", title: "66-Book Map", body: "Watch the whole canon light up book by book as you answer correctly from Genesis to Revelation.", route: "books" as Route },
          ].map((card) => (
            <GlassCard key={card.title} className="mode-card">
              <span className="mode-icon" aria-hidden="true">{card.icon}</span>
              <h3>{card.title}</h3><p className="dim">{card.body}</p>
              <GoldButton variant="ghost" onClick={() => go(card.route)}>Open</GoldButton>
            </GlassCard>
          ))}
        </div>
        <SectionTitle eyebrow="Honours" title="Latest Achievements" />
        <GlassCard>
          <div className="btn-row">
            {achievements.filter((a) => a.unlocked).slice(-6).map((a) => (
              <Badge key={a.id}>{a.icon} {a.title}</Badge>
            ))}
            {achievements.every((a) => !a.unlocked) ? <span className="dim">Win your first match to start the trophy case.</span> : null}
            <GoldButton variant="ghost" onClick={() => go("achievements")}>All achievements</GoldButton>
          </div>
        </GlassCard>
      </>
    );
  }
  function renderPlay() {
    const poolCount = filterQuestions(ALL_QUESTIONS, {
      testament: filterTestament as "all" | "old" | "new", category: filterCategory,
      book: filterBook, difficulty: filterDifficulty as "all" | Difficulty,
    }).length;
    return (
      <>
        <SectionTitle eyebrow="Match setup" title="Prepare for Battle">
          <p>Three attempts per player on every question. Fail all three and your opponent steals with three of their own.</p>
        </SectionTitle>
        <GlassCard>
          <div className="btn-row" role="tablist" aria-label="Match mode">
            <GoldButton variant={mode === "cpu" ? "gold" : "ghost"} onClick={() => setMode("cpu")}>♞ Vs CPU</GoldButton>
            <GoldButton variant={mode === "pass" ? "gold" : "ghost"} onClick={() => setMode("pass")}>♟♟ Pass and Play</GoldButton>
          </div>
          <div className="grid grid-2" style={{ marginTop: 18 }}>
            <div className="field"><label htmlFor="p1">Player One name</label>
              <input id="p1" value={playerOne} onChange={(e) => setPlayerOne(e.target.value)} maxLength={24} /></div>
            {mode === "pass" ? (
              <div className="field"><label htmlFor="p2">Player Two name</label>
                <input id="p2" value={playerTwo} onChange={(e) => setPlayerTwo(e.target.value)} maxLength={24} /></div>
            ) : (
              <div className="field"><label htmlFor="cpu-diff">CPU difficulty</label>
                <select id="cpu-diff" value={cpuDifficulty} onChange={(e) => setCpuDifficulty(e.target.value as Difficulty)}>
                  {DIFFICULTIES.map((d) => <option key={d.value} value={d.value}>{d.label}</option>)}
                </select></div>
            )}
            <div className="field"><label htmlFor="rounds">Rounds (questions)</label>
              <select id="rounds" value={rounds} onChange={(e) => setRounds(Number(e.target.value))}>
                {ROUND_OPTIONS.map((r) => <option key={r} value={r}>{r} questions</option>)}
              </select></div>
            <div className="field"><label htmlFor="timer">Turn timer</label>
              <select id="timer" value={timerSeconds} onChange={(e) => setTimerSeconds(Number(e.target.value))}>
                {TIMER_OPTIONS.map((t) => <option key={t} value={t}>{t === 0 ? "No timer" : `${t} seconds`}</option>)}
              </select></div>
            <div className="field"><label htmlFor="f-testament">Testament</label>
              <select id="f-testament" value={filterTestament} onChange={(e) => setFilterTestament(e.target.value)}>
                <option value="all">Whole Bible</option><option value="old">Old Testament</option><option value="new">New Testament</option>
              </select></div>
            <div className="field"><label htmlFor="f-book">Book</label>
              <select id="f-book" value={filterBook} onChange={(e) => setFilterBook(e.target.value)}>
                <option value="all">All books</option>
                {booksWithQuestions.map((b) => <option key={b.name} value={b.name}>{b.name}</option>)}
              </select></div>
            <div className="field"><label htmlFor="f-category">Category</label>
              <select id="f-category" value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
                <option value="all">All categories</option>
                {categories.map((c) => <option key={c} value={c}>{c}</option>)}
              </select></div>
            <div className="field"><label htmlFor="f-difficulty">Question difficulty</label>
              <select id="f-difficulty" value={filterDifficulty} onChange={(e) => setFilterDifficulty(e.target.value)}>
                <option value="all">All difficulties</option>
                {DIFFICULTIES.map((d) => <option key={d.value} value={d.value}>{d.label}</option>)}
              </select></div>
          </div>
          <p className="dim">{poolCount} questions match your filters{poolCount < 3 ? " — too few, so the full bank will be used." : "."}</p>
          <GoldButton onClick={launchSetupMatch} disabled={ALL_QUESTIONS.length === 0}>⚔ Start Match</GoldButton>
        </GlassCard>
      </>
    );
  }
  function explanationPanel(question: Question) {
    return (
      <div>
        <blockquote className="verse-block">“{question.verse}”<br /><span className="faint">— {question.reference}</span></blockquote>
        <div className="explanation-grid">
          {EXPLANATION_SECTIONS.map((section) => (
            <div key={section.key} className="explanation-section">
              <h4>{section.label}</h4><p>{question.explanation[section.key]}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }
  function renderMatch() {
    if (!match) {
      return <EmptyState title="No match in progress" body="Set up a contest and step into the arena."
        action={<GoldButton onClick={() => go("play")}>Set up a match</GoldButton>} />;
    }
    const question = currentQuestion(match);
    const active = match.players[match.activeIndex];
    const lastResult = match.results[match.results.length - 1];
    return (
      <>
        <SectionTitle eyebrow={matchContext.mode} title={match.isTiebreak ? "Sudden-Death Tiebreak" : `Question ${Math.min(match.questionNumber, match.totalRounds)} of ${match.totalRounds}`} />
        <div className="scoreboard">
          {match.players.map((player, i) => (
            <div key={player.id} className={`player-plate ${match.activeIndex === i && match.phase !== "finished" ? "active" : ""}`}>
              <div className="player-name">{player.name}{player.isCpu ? " ♞" : ""}</div>
              <div className="player-score">{player.score}</div>
              <AttemptPips left={MAX_ATTEMPTS_PER_PLAYER - match.attemptsUsed[i]} />
              <div className="faint">{player.correctCount} correct · streak {player.streak}{player.streak >= 2 ? " ★" : ""}</div>
            </div>
          )).reduce<React.ReactNode[]>((acc, plate, i) => (i === 0 ? [plate] : [...acc, <div key="vs" className="versus">VS</div>, plate]), [])}
        </div>
        {match.phase === "finished" ? (
          <GlassCard className="winner-banner">
            <span className="trophy" aria-hidden="true">{match.isDraw ? "⚖" : "♕"}</span>
            <h2>{match.isDraw ? "An Honourable Draw" : `${match.players[match.winnerIndex ?? 0].name} Wins the Match!`}</h2>
            <p className="serif">{match.players[0].name} {match.players[0].score} — {match.players[1].score} {match.players[1].name}</p>
            <p className="dim">League points earned: {leaguePoints(match.players[0].score, match.players[1].score)}</p>
            <div className="btn-row hero-actions">
              <GoldButton onClick={() => go(matchContext.championshipMatchId ? "championship" : "play")}>
                {matchContext.championshipMatchId ? "Return to Bracket" : "Play Again"}</GoldButton>
              <GoldButton variant="ghost" onClick={() => go("history")}>Match History</GoldButton>
              <GoldButton variant="ghost" onClick={() => go("home")}>Arena Home</GoldButton>
            </div>
          </GlassCard>
        ) : question ? (
          <>
            {match.phase === "steal" ? <div className="steal-banner">⚡ STEAL CHANCE — {active.name.toUpperCase()}, THREE ATTEMPTS ⚡</div> : null}
            <GlassCard>
              <div className="question-meta">
                <Badge>{question.book}</Badge>
                <Badge tone="sapphire">{question.testament === "old" ? "Old Testament" : "New Testament"}</Badge>
                <Badge tone="muted">{question.category}</Badge>
                <Badge tone="muted">{difficultyLabel(question.difficulty)}</Badge>
                {match.timerSeconds > 0 && match.phase !== "revealed" ? (
                  <span className={`timer-ring ${match.timerRemaining <= 5 ? "timer-low" : ""}`}>⏱ {match.timerRemaining}s</span>
                ) : null}
              </div>
              <p className="dim"><strong>{active.name}</strong> to answer · {attemptsLeft(match)} attempt{attemptsLeft(match) === 1 ? "" : "s"} left</p>
              <p className="question-prompt">{question.prompt}</p>
              <div className="choices">
                {question.choices.map((choice, i) => {
                  const eliminated = match.eliminated[match.activeIndex].includes(i);
                  const revealed = match.phase === "revealed";
                  const isCorrect = i === question.correctIndex;
                  const className = ["choice",
                    eliminated && !revealed ? "choice-eliminated" : "",
                    revealed && isCorrect ? "choice-correct" : "",
                    revealed && eliminated && !isCorrect ? "choice-wrong" : "",
                  ].join(" ");
                  return (
                    <button key={i} type="button" className={className}
                      disabled={revealed || eliminated || active.isCpu}
                      onClick={() => applyAnswer(i)}
                      aria-label={`Choice ${CHOICE_LETTERS[i]}: ${choice}${revealed && isCorrect ? " (correct answer)" : eliminated ? " (eliminated, wrong)" : ""}`}>
                      <span className="choice-letter">{CHOICE_LETTERS[i]}</span>
                      <span>{choice}</span>
                      {revealed && isCorrect ? <span className="choice-mark" aria-hidden="true">✓ Correct</span> : null}
                      {revealed && eliminated && !isCorrect ? <span className="choice-mark" aria-hidden="true">✕</span> : null}
                    </button>
                  );
                })}
              </div>
              {match.phase !== "revealed" && !active.isCpu ? (
                <div className="btn-row" style={{ marginTop: 16 }}>
                  <GoldButton variant="ghost" onClick={applyPass}>Pass {match.phase === "steal" ? "(reveal answer)" : "to opponent (steal)"}</GoldButton>
                </div>
              ) : null}
              {active.isCpu && match.phase !== "revealed" ? <p className="dim" style={{ marginTop: 14 }}>♞ {active.name} is thinking…</p> : null}
            </GlassCard>
            {match.phase === "revealed" ? (
              <GlassCard>
                <h3>{lastResult?.scorerIndex === null || lastResult?.scorerIndex === undefined
                  ? "Neither player found it — the answer is revealed."
                  : `${match.players[lastResult.scorerIndex].name} scores +${lastResult.pointsAwarded}${lastResult.wasSteal ? " on the steal!" : "!"}`}</h3>
                {explanationPanel(question)}
                <div className="btn-row" style={{ marginTop: 18 }}>
                  <GoldButton onClick={() => setMatch(nextQuestion(match))}>
                    {match.queue.length <= 1 && !match.isTiebreak ? "See Final Result" : "Next Question →"}
                  </GoldButton>
                  <GoldButton variant="ghost" onClick={() => setBookmarks(toggleBookmark(question.id))}>
                    {bookmarks.includes(question.id) ? "★ Bookmarked" : "☆ Bookmark for study"}
                  </GoldButton>
                </div>
              </GlassCard>
            ) : null}
          </>
        ) : null}
      </>
    );
  }
  // ===== Views: championship, leaderboard, daily =====
  function entrantName(id: string | null): string {
    if (!id || !bracket) return "To be decided";
    return bracket.entrants.find((e) => e.id === id)?.name ?? id;
  }
  function startChampionship(): void {
    unlockSound();
    const fresh = buildBracket(championshipEntrants(profile.name));
    setBracket(fresh); saveBracket(fresh);
  }
  function playBracketMatch(matchId: string): void {
    if (!bracket) return;
    const bracketMatch = bracket.matches.find((m) => m.id === matchId);
    if (!bracketMatch?.slotA || !bracketMatch?.slotB) return;
    const opponentId = bracketMatch.slotA === "player" ? bracketMatch.slotB : bracketMatch.slotA;
    const difficulty = DEMO_CPU_DIFFICULTY[bracketMatch.round] ?? "disciple";
    unlockSound();
    startMatch(createMatch({
      players: [
        { id: "player", name: profile.name, isCpu: false, cpuDifficulty: difficulty },
        { id: opponentId, name: entrantName(opponentId), isCpu: true, cpuDifficulty: difficulty },
      ],
      questions: shuffleQuestions(ALL_QUESTIONS), rounds: 10, timerSeconds: 0,
    }), { mode: `Championship ${bracketMatch.round}`, championshipMatchId: matchId });
  }
  function simulateDemoMatches(): void {
    if (!bracket) return;
    let updated = bracket;
    for (const m of bracket.matches) {
      if (!m.winnerId && m.slotA && m.slotB && m.slotA !== "player" && m.slotB !== "player") {
        updated = simulateBracketMatch(updated, m.id, `season-${profile.name}`);
      }
    }
    setBracket(updated); saveBracket(updated);
  }
  function renderChampionship() {
    const rounds = ["Quarterfinal", "Semifinal", "Championship Final"];
    return (
      <>
        <SectionTitle eyebrow="Single elimination" title="The Championship">
          <p>Eight entrants: you, and seven demo rivals clearly labelled Demo. Rivals strengthen each round — Disciple, then Scholar, then Champion.</p>
        </SectionTitle>
        {!bracket ? (
          <EmptyState title="No championship in progress" body="Enter the bracket and chase the crown."
            action={<GoldButton onClick={startChampionship}>♕ Enter the Championship</GoldButton>} />
        ) : (
          <>
            {bracket.championId ? (
              <GlassCard className="winner-banner">
                <span className="trophy" aria-hidden="true">♛</span>
                <h2>{entrantName(bracket.championId)} is Bibliochamp!</h2>
                <GoldButton onClick={startChampionship}>Start a New Championship</GoldButton>
              </GlassCard>
            ) : (
              <div className="btn-row" style={{ marginBottom: 16 }}>
                <GoldButton variant="ghost" onClick={simulateDemoMatches}>Simulate demo matches</GoldButton>
                <GoldButton variant="danger" onClick={startChampionship}>Restart bracket</GoldButton>
              </div>
            )}
            <div className="bracket">
              {rounds.map((round) => (
                <div key={round} className="bracket-round">
                  <h3 className="center">{round}{round === "Championship Final" ? " ♛" : ""}</h3>
                  {bracket.matches.filter((m) => m.round === round).map((m) => {
                    const playerMatch = m.slotA === "player" || m.slotB === "player";
                    const playable = playerMatch && !m.winnerId && m.slotA && m.slotB;
                    return (
                      <GlassCard key={m.id} className="bracket-match">
                        {[["slotA", m.scoreA], ["slotB", m.scoreB]].map(([slot, score]) => {
                          const id = m[slot as "slotA" | "slotB"];
                          const isWinner = m.winnerId !== null && m.winnerId === id;
                          const isLoser = m.winnerId !== null && id !== null && m.winnerId !== id;
                          return (
                            <div key={slot as string} className={`bracket-slot ${isWinner ? "winner" : ""} ${isLoser ? "loser" : ""}`}>
                              <span>{isWinner ? "♛ " : ""}{entrantName(id)}</span>
                              <span>{score === null ? "" : score}</span>
                            </div>
                          );
                        })}
                        {playable ? <GoldButton onClick={() => playBracketMatch(m.id)}>⚔ Play this match</GoldButton> : null}
                        {!m.winnerId && m.slotA && m.slotB && !playerMatch ? <Badge tone="muted">Demo vs Demo — simulate above</Badge> : null}
                      </GlassCard>
                    );
                  })}
                </div>
              ))}
            </div>
          </>
        )}
      </>
    );
  }
  function renderLeaderboard() {
    const entries = sortLeaderboard([...DEMO_LEADERBOARD, localLeaderboardEntry(profile.name, history)]);
    return (
      <>
        <SectionTitle eyebrow="League table" title="Leaderboard">
          <p>Demo rivals are labelled Demo. Your row is built only from your real local results — 3 league points for a win, 4 for a blowout, 1 for a draw.</p>
        </SectionTitle>
        <GlassCard><div className="table-wrap"><table>
          <thead><tr><th>#</th><th>Player</th><th>Points</th><th>W</th><th>D</th><th>L</th><th>Total Score</th></tr></thead>
          <tbody>
            {entries.map((entry, i) => (
              <tr key={entry.id} className={entry.isDemo ? "" : "row-player"}>
                <td>{i === 0 ? "♛" : i + 1}</td>
                <td>{entry.name} {entry.isDemo ? <Badge tone="muted">Demo</Badge> : <Badge>You</Badge>}</td>
                <td><strong>{entry.points}</strong></td><td>{entry.wins}</td><td>{entry.draws}</td>
                <td>{entry.losses}</td><td>{entry.totalScore.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table></div></GlassCard>
      </>
    );
  }
  function renderDaily() {
    const done = dailyDone.includes(todayKey);
    const challenge = dailyQuestions(ALL_QUESTIONS, todayKey);
    return (
      <>
        <SectionTitle eyebrow={`Daily Bread · ${todayKey}`} title={daily.topic}>
          <p>{daily.topicSummary}</p>
        </SectionTitle>
        <div className="grid grid-2">
          <GlassCard>
            <h3>❝ Verse of the Day</h3>
            <blockquote className="verse-block">“{daily.verseText}”<br /><span className="faint">— {daily.verseReference}</span></blockquote>
            <h3>☰ Today's Reading</h3><p className="serif">{daily.readingReference}</p>
          </GlassCard>
          <GlassCard>
            <h3>◐ Reflection</h3><p className="serif">{daily.reflectionQuestion}</p>
            <h3>✦ Prayer</h3><p className="serif">{daily.prayerPrompt}</p>
          </GlassCard>
        </div>
        <GlassCard className="center">
          <h3>⚔ Daily Challenge</h3>
          <p className="dim">Five questions chosen deterministically for {todayKey} — the same set on every device today. You face a Disciple CPU.</p>
          <p>{challenge.map((q) => q.book).join(" · ")}</p>
          {done ? <Badge tone="gold">✓ Completed today</Badge> : null}
          <div className="btn-row hero-actions" style={{ marginTop: 14 }}>
            <GoldButton disabled={challenge.length === 0} onClick={() => {
              unlockSound();
              startMatch(createMatch({
                players: [
                  { id: "player", name: profile.name, isCpu: false, cpuDifficulty: "disciple" },
                  { id: "cpu", name: "CPU Disciple", isCpu: true, cpuDifficulty: "disciple" },
                ],
                questions: [...challenge, ...shuffleQuestions(ALL_QUESTIONS.filter((q) => !challenge.includes(q)))],
                rounds: challenge.length, timerSeconds: 0,
              }), { mode: "Daily Challenge", dailyDateKey: todayKey });
            }}>{done ? "Play Again" : "Start Daily Challenge"}</GoldButton>
          </div>
          <p className="faint">Daily challenges completed: {dailyDone.length}</p>
        </GlassCard>
      </>
    );
  }
  // ===== Views: study library, 66-book map =====
  function renderStudy() {
    const results = filterQuestions(ALL_QUESTIONS, {
      testament: filterTestament as "all" | "old" | "new", category: filterCategory,
      book: filterBook, difficulty: filterDifficulty as "all" | Difficulty, search: studySearch,
    }).filter((q) => !studyBookmarkedOnly || bookmarks.includes(q.id));
    return (
      <>
        <SectionTitle eyebrow="Grow between matches" title="Study Library">
          <p>Browse, search, and filter every question. Open one to read its nine-part explanation, bookmark it, and keep notes on this device.</p>
        </SectionTitle>
        <div className="filter-row">
          <input className="search-input" type="search" placeholder="Search prompt, book, reference, verse…"
            value={studySearch} onChange={(e) => setStudySearch(e.target.value)} aria-label="Search questions" />
          <select value={filterTestament} onChange={(e) => setFilterTestament(e.target.value)} aria-label="Testament">
            <option value="all">Whole Bible</option><option value="old">Old Testament</option><option value="new">New Testament</option>
          </select>
          <select value={filterBook} onChange={(e) => setFilterBook(e.target.value)} aria-label="Book">
            <option value="all">All books</option>
            {booksWithQuestions.map((b) => <option key={b.name} value={b.name}>{b.name}</option>)}
          </select>
          <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)} aria-label="Category">
            <option value="all">All categories</option>
            {categories.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <select value={filterDifficulty} onChange={(e) => setFilterDifficulty(e.target.value)} aria-label="Difficulty">
            <option value="all">All difficulties</option>
            {DIFFICULTIES.map((d) => <option key={d.value} value={d.value}>{d.label}</option>)}
          </select>
        </div>
        <div className="toggle-row">
          <span>★ Bookmarked only ({bookmarks.length})</span>
          <input type="checkbox" checked={studyBookmarkedOnly} onChange={(e) => setStudyBookmarkedOnly(e.target.checked)} aria-label="Bookmarked only" />
        </div>
        <p className="dim" style={{ marginTop: 12 }}>{results.length} question{results.length === 1 ? "" : "s"} found.</p>
        {selectedQuestion ? (
          <GlassCard>
            <div className="question-meta">
              <Badge>{selectedQuestion.book}</Badge><Badge tone="sapphire">{selectedQuestion.reference}</Badge>
              <Badge tone="muted">{selectedQuestion.category}</Badge><Badge tone="muted">{difficultyLabel(selectedQuestion.difficulty)}</Badge>
            </div>
            <p className="question-prompt">{selectedQuestion.prompt}</p>
            <ol>{selectedQuestion.choices.map((choice, i) => (
              <li key={i} className={i === selectedQuestion.correctIndex ? "gold-text" : "dim"}>
                {choice}{i === selectedQuestion.correctIndex ? " ✓ correct" : ""}
              </li>))}
            </ol>
            {explanationPanel(selectedQuestion)}
            <div className="field" style={{ marginTop: 16 }}>
              <label htmlFor="study-note">My note (saved on this device)</label>
              <textarea id="study-note" rows={3} value={notes[selectedQuestion.id] ?? ""}
                onChange={(e) => setNotes(saveNote(selectedQuestion.id, e.target.value))}
                placeholder="What is God teaching you here?" />
            </div>
            <div className="btn-row">
              <GoldButton variant="ghost" onClick={() => setBookmarks(toggleBookmark(selectedQuestion.id))}>
                {bookmarks.includes(selectedQuestion.id) ? "★ Bookmarked" : "☆ Bookmark"}</GoldButton>
              <GoldButton variant="ghost" onClick={() => setSelectedQuestion(null)}>← Back to list</GoldButton>
            </div>
          </GlassCard>
        ) : results.length === 0 ? (
          <EmptyState title="No questions match" body="Loosen a filter or clear the search." />
        ) : (
          <div className="grid">
            {results.slice(0, 60).map((q) => (
              <button key={q.id} type="button" className="glass-card question-row" onClick={() => setSelectedQuestion(q)}>
                <span className="question-meta">
                  <Badge>{q.book}</Badge><Badge tone="muted">{q.category}</Badge>
                  <Badge tone="muted">{difficultyLabel(q.difficulty)}</Badge>
                  {bookmarks.includes(q.id) ? <Badge>★</Badge> : null}
                  {correctSet.has(q.id) ? <Badge tone="gold">✓ Answered</Badge> : null}
                </span>
                <span className="serif" style={{ display: "block" }}>{q.prompt}</span>
                <span className="faint">{q.reference}</span>
              </button>
            ))}
            {results.length > 60 ? <p className="dim center">Showing the first 60 — refine your search to see the rest.</p> : null}
          </div>
        )}
      </>
    );
  }
  function renderBooks() {
    const oldBooks = progressByBook.filter((b) => b.testament === "old");
    const newBooks = progressByBook.filter((b) => b.testament === "new");
    const overall = ALL_QUESTIONS.length === 0 ? 0
      : Math.round((progress.correctIds.filter((id) => ALL_QUESTIONS.some((q) => q.id === id)).length / ALL_QUESTIONS.length) * 100);
    const bookSection = (title: string, books: typeof progressByBook) => (
      <>
        <SectionTitle title={title} />
        <div className="book-grid">
          {books.map((b) => (
            <div key={b.book} className={`book-cell ${b.total > 0 && b.percent === 100 ? "complete" : ""}`}>
              <span className="book-name">{b.book}</span>
              <ProgressBar percent={b.percent} label={`${b.book} progress`} />
              <span className="faint">{b.total === 0 ? "No questions yet" : `${b.correct}/${b.total} correct · ${b.seen} seen`}</span>
            </div>
          ))}
        </div>
      </>
    );
    return (
      <>
        <SectionTitle eyebrow="Genesis to Revelation" title="The 66-Book Map">
          <p>Every book lights up as you answer its questions correctly. Cover all 66 for the Whole Counsel honour.</p>
        </SectionTitle>
        <GlassCard><div className="grid grid-3">
          <Stat label="Books Covered" value={`${booksCovered}/66`} />
          <Stat label="Questions Correct" value={progress.correctIds.length} sub={`of ${ALL_QUESTIONS.length} in the bank`} />
          <div><ProgressBar percent={overall} label="Overall bank mastery" /><p className="faint center">{overall}% of the bank mastered</p></div>
        </div></GlassCard>
        {bookSection("Old Testament · 39 Books", oldBooks)}
        {bookSection("New Testament · 27 Books", newBooks)}
      </>
    );
  }
  // ===== Views: profile, achievements, history, settings, help, admin, about =====
  function renderProfile() {
    const attempts = stats.correctAnswers + stats.wrongAttempts;
    const accuracy = attempts === 0 ? 0 : (stats.correctAnswers / attempts) * 100;
    const recentScores = [...history].slice(0, 8).reverse()
      .map((h, i) => ({ label: `M${i + 1}`, value: h.playerScore }));
    return (
      <>
        <SectionTitle eyebrow="Your record on this device" title="Profile & Stats" />
        <GlassCard>
          <div className="field"><label htmlFor="profile-name">Champion name</label>
            <input id="profile-name" value={profile.name} maxLength={24}
              onChange={(e) => { const next = { name: e.target.value }; setProfile(next); saveProfile(next); setPlayerOne(e.target.value); }} />
          </div>
          <div className="grid grid-4">
            <Stat label="Matches" value={stats.matchesPlayed} />
            <Stat label="Wins" value={stats.wins} sub={`${stats.draws} draws · ${stats.losses} losses`} />
            <Stat label="Career Points" value={stats.totalScore.toLocaleString()} />
            <Stat label="Best Streak" value={stats.bestStreak} />
            <Stat label="Correct Answers" value={stats.correctAnswers} />
            <Stat label="Steals Won" value={stats.stealsWon} />
            <Stat label="Championships" value={stats.championshipsWon} />
            <Stat label="Daily Challenges" value={stats.dailyChallengesCompleted} />
          </div>
        </GlassCard>
        <div className="grid grid-2">
          <GlassCard><h3>Answer Accuracy</h3><DonutChart percent={accuracy} label="Correct attempts" /></GlassCard>
          <GlassCard><h3>Recent Match Scores</h3>
            {recentScores.length > 0 ? <BarChart data={recentScores} /> : <p className="dim">Play a match and your scores will chart here.</p>}
          </GlassCard>
        </div>
        <div className="btn-row">
          <GoldButton variant="ghost" onClick={() => go("achievements")}>★ Achievements</GoldButton>
          <GoldButton variant="ghost" onClick={() => go("history")}>❝ Match History</GoldButton>
          <GoldButton variant="ghost" onClick={() => go("settings")}>⚙ Settings & Sound</GoldButton>
        </div>
      </>
    );
  }
  function renderAchievements() {
    const achievements = evaluateAchievements(stats);
    return (
      <>
        <SectionTitle eyebrow="Honours of the arena" title="Achievements">
          <p>{achievements.filter((a) => a.unlocked).length} of {achievements.length} unlocked.</p>
        </SectionTitle>
        <div className="grid grid-2">
          {achievements.map((a) => (
            <GlassCard key={a.id} className={`achievement ${a.unlocked ? "" : "locked"}`}>
              <span className="icon" aria-hidden="true">{a.icon}</span>
              <div style={{ flex: 1 }}>
                <h3>{a.title} {a.unlocked ? <Badge tone="gold">Unlocked</Badge> : null}</h3>
                <p className="dim">{a.description}</p>
                <ProgressBar percent={(a.progress / a.target) * 100} label={`${a.title} progress`} />
                <p className="faint">{a.progress} / {a.target}</p>
              </div>
            </GlassCard>
          ))}
        </div>
      </>
    );
  }
  function renderHistory() {
    return (
      <>
        <SectionTitle eyebrow="Your contests" title="Match History" />
        {history.length === 0 ? (
          <EmptyState title="No matches yet" body="Your first contest will be recorded here."
            action={<GoldButton onClick={() => go("play")}>Play your first match</GoldButton>} />
        ) : (
          <>
            <GlassCard><div className="table-wrap"><table>
              <thead><tr><th>Date</th><th>Mode</th><th>Opponent</th><th>Score</th><th>Result</th><th>League Pts</th></tr></thead>
              <tbody>
                {history.map((h) => (
                  <tr key={h.id}>
                    <td>{new Date(h.date).toLocaleDateString()}</td><td>{h.mode}</td><td>{h.opponentName}</td>
                    <td>{h.playerScore} — {h.opponentScore}</td>
                    <td>{h.result === "win" ? <Badge tone="gold">Win</Badge> : h.result === "draw" ? <Badge tone="muted">Draw</Badge> : <Badge tone="dim">Loss</Badge>}</td>
                    <td>{h.leaguePoints}</td>
                  </tr>
                ))}
              </tbody>
            </table></div></GlassCard>
            <GoldButton variant="danger" onClick={() => { clearHistory(); setHistory([]); }}>Clear history</GoldButton>
          </>
        )}
      </>
    );
  }
  function renderSettings() {
    void soundTick; // Re-render token after sound changes.
    const settings = soundEngine.settings;
    const refresh = () => setSoundTick((n) => n + 1);
    return (
      <>
        <SectionTitle eyebrow="Make the arena yours" title="Settings & Sound">
          <p>Sound is synthesized live with WebAudio — an ambient pad soundtrack and arena effects, no audio files. Preferences are saved on this device.</p>
        </SectionTitle>
        <GlassCard>
          <div className="toggle-row">
            <span><strong>Sound effects</strong><br /><span className="faint">Correct, wrong, steal, fanfares and more.</span></span>
            <input type="checkbox" checked={!settings.muted} aria-label="Sound effects on"
              onChange={(e) => { unlockSound(); soundEngine.setMuted(!e.target.checked); refresh(); }} />
          </div>
          <div className="toggle-row">
            <span><strong>Ambient soundtrack</strong><br /><span className="faint">A slow midnight pad progression under the arena.</span></span>
            <input type="checkbox" checked={settings.soundtrack} aria-label="Soundtrack on"
              onChange={(e) => {
                soundEngine.setSoundtrackEnabled(e.target.checked);
                if (e.target.checked) { unlockSound(); soundEngine.startSoundtrack(); }
                refresh();
              }} />
          </div>
          <div className="toggle-row">
            <span><strong>Volume</strong><br /><span className="faint">{Math.round(settings.volume * 100)}%</span></span>
            <input type="range" min={0} max={100} value={Math.round(settings.volume * 100)} aria-label="Volume"
              onChange={(e) => { unlockSound(); soundEngine.setVolume(Number(e.target.value) / 100); refresh(); }} />
          </div>
          <div className="btn-row" style={{ marginTop: 18 }}>
            <GoldButton variant="ghost" onClick={() => { unlockSound(); soundEngine.playCorrect(); }}>▶ Test: Correct</GoldButton>
            <GoldButton variant="ghost" onClick={() => { unlockSound(); soundEngine.playSteal(); }}>▶ Test: Steal</GoldButton>
            <GoldButton variant="ghost" onClick={() => { unlockSound(); soundEngine.playWin(); }}>▶ Test: Fanfare</GoldButton>
            <GoldButton variant="ghost" onClick={() => { unlockSound(); soundEngine.playChampionship(); }}>▶ Test: Championship</GoldButton>
          </div>
        </GlassCard>
        <GlassCard>
          <h3>Your data</h3>
          <p className="dim">Profile, history, bookmarks, notes, and progress live only in this browser's local storage. Clearing history keeps your bookmarks and study progress.</p>
          <GoldButton variant="danger" onClick={() => { clearHistory(); setHistory([]); }}>Clear match history</GoldButton>
        </GlassCard>
      </>
    );
  }
  function renderHelp() {
    return (
      <>
        <SectionTitle eyebrow="How the championship works" title="Rules of the Arena" />
        <div className="grid grid-2">
          <GlassCard><h3>⚔ The Contest</h3>
            <p>Two players alternate starting each question. The starter gets <strong>3 attempts</strong>. A wrong attempt eliminates that choice for that player.</p>
            <p>Fail all three and the question passes as a <strong>steal</strong>: your opponent gets their own 3 attempts on a fresh board. If both fail, the answer is revealed with its full explanation.</p>
            <p>You may also <strong>pass</strong> at any time, handing the steal over immediately. An optional turn timer can be set in match setup; running out of time spends your turn.</p>
          </GlassCard>
          <GlassCard><h3>♛ Scoring</h3>
            <p>Correct on attempt one, two, three: <strong>100 / 60 / 30</strong> base points, multiplied by difficulty — Foundation ×1, Disciple ×1.5, Scholar ×2, Champion ×3.</p>
            <p>Answer streaks earn a bonus from the second consecutive correct answer, up to +50. A miss or a pass breaks your streak.</p>
            <p>Tied at the end? <strong>Sudden-death tiebreak</strong> questions decide it. League points: win 3, blowout win (300+ margin) 4, draw 1.</p>
          </GlassCard>
          <GlassCard><h3>♞ The CPU</h3>
            <p>Four strengths: Foundation, Disciple, Scholar, and Champion. Stronger CPUs know more answers and reply faster — but even the Champion CPU misses sometimes, and the steal is always your door back in.</p>
          </GlassCard>
          <GlassCard><h3>☰ Every Question Teaches</h3>
            <p>After each reveal you get the verse and a nine-part explanation: Who, What, When, Where, Why, How, the Spiritual Truth, how it Points to Jesus, and what it means for Culture Today. Bookmark questions and study them later in the library.</p>
          </GlassCard>
        </div>
      </>
    );
  }
  function renderAdmin() {
    const issues = validateBank(ALL_QUESTIONS);
    const searched = filterQuestions(ALL_QUESTIONS, { search: adminSearch });
    const byDifficulty = countBy(ALL_QUESTIONS, (q) => difficultyLabel(q.difficulty));
    const byTestament = countBy(ALL_QUESTIONS, (q) => (q.testament === "old" ? "Old Testament" : "New Testament"));
    const byBook = countBy(ALL_QUESTIONS, (q) => q.book);
    return (
      <>
        <SectionTitle eyebrow="Question bank oversight" title="Admin · Question Browser">
          <p>Validation runs live against the loaded bank: structure, choices, references, verses, and all nine explanation sections.</p>
        </SectionTitle>
        <div className="grid grid-4">
          <GlassCard><Stat label="Total Questions" value={ALL_QUESTIONS.length} /></GlassCard>
          <GlassCard><Stat label="Books Covered" value={`${byBook.length}/66`} /></GlassCard>
          <GlassCard><Stat label="Categories" value={categories.length} /></GlassCard>
          <GlassCard><Stat label="Validation Issues" value={issues.length} sub={issues.length === 0 ? "Bank is clean ✓" : "See below"} /></GlassCard>
        </div>
        <div className="grid grid-2">
          <GlassCard><h3>By Source File</h3>
            {BANK_SOURCES.map((s) => <p key={s.name} className="dim">{s.name}: <strong>{s.count}</strong></p>)}
          </GlassCard>
          <GlassCard><h3>By Testament & Difficulty</h3>
            {[...byTestament, ...byDifficulty].map(([label, count]) => (
              <p key={label} className="dim">{label}: <strong>{count}</strong></p>))}
          </GlassCard>
        </div>
        <GlassCard><h3>By Book</h3>
          <p className="dim">{byBook.map(([book, count]) => `${book} (${count})`).join(" · ")}</p>
        </GlassCard>
        {issues.length > 0 ? (
          <GlassCard><h3>⚠ Validation Issues</h3>
            {issues.slice(0, 40).map((issue) => (
              <p key={issue.id} className="dim"><strong>{issue.id}</strong>: {issue.issues.join("; ")}</p>))}
          </GlassCard>
        ) : null}
        <GlassCard>
          <div className="field"><label htmlFor="admin-search">Search the bank</label>
            <input id="admin-search" type="search" value={adminSearch}
              onChange={(e) => setAdminSearch(e.target.value)} placeholder="Prompt, book, reference…" /></div>
          <div className="table-wrap"><table>
            <thead><tr><th>ID</th><th>Book</th><th>Reference</th><th>Category</th><th>Difficulty</th><th>Prompt</th></tr></thead>
            <tbody>
              {searched.slice(0, 50).map((q) => (
                <tr key={q.id}><td>{q.id}</td><td>{q.book}</td><td>{q.reference}</td>
                  <td>{q.category}</td><td>{difficultyLabel(q.difficulty)}</td><td>{q.prompt}</td></tr>
              ))}
            </tbody>
          </table></div>
          <p className="faint">Showing {Math.min(50, searched.length)} of {searched.length} matching questions.</p>
        </GlassCard>
      </>
    );
  }
  function renderAbout() {
    return (
      <>
        <SectionTitle eyebrow="About" title="Bibliochamp" />
        <GlassCard>
          <p className="serif">Bibliochamp is a Bible championship arena: head-to-head contests across all 66 books, where every question carries a verse and a nine-part explanation — who, what, when, where, why, how, the spiritual truth, how it points to Jesus, and what it means for culture today.</p>
          <p className="dim">Play pass-and-play with a friend, face the CPU at four strengths, chase the eight-entrant Championship bracket, keep a daily rhythm of verse, reflection, prayer, and reading, and watch the 66-book map light up as you grow.</p>
          <p className="dim">Demo rivals on the leaderboard and in the bracket are labelled Demo; your own results are stored only on this device.</p>
          <p>Built by <a href={CZERNY_URL} target="_blank" rel="noreferrer">Czerny Systems</a> — {CZERNY_URL}</p>
          <p className="faint">Copyright © {new Date().getFullYear()} Czerny Systems. All Rights Reserved. Proprietary software; no part may be copied, distributed, or reused without written permission.</p>
        </GlassCard>
      </>
    );
  }
  const views: Record<Route, () => React.ReactNode> = {
    home: renderHome, play: renderPlay, match: renderMatch, championship: renderChampionship,
    leaderboard: renderLeaderboard, daily: renderDaily, study: renderStudy, books: renderBooks,
    profile: renderProfile, achievements: renderAchievements, history: renderHistory,
    settings: renderSettings, help: renderHelp, admin: renderAdmin, about: renderAbout,
  };
  return (
    <div className="app-shell" onPointerDown={unlockSound}>
      <header className="topbar">
        <a className="brand" href="#/home" aria-label="Bibliochamp home">
          <CrownMark size={36} /><span className="brand-name gold-text">BIBLIOCHAMP</span>
        </a>
        <nav className="main-nav" aria-label="Main">
          {NAV.map((item) => (
            <a key={item.route} href={`#/${item.route}`} className={route === item.route ? "active" : ""}>{item.label}</a>
          ))}
          <a href="#/settings" className={route === "settings" ? "active" : ""} aria-label="Settings and sound">⚙</a>
        </nav>
      </header>
      <main>{views[route]()}</main>
      <footer className="footer">
        <div className="rule" />
        <CrownMark size={30} />
        <p><strong className="gold-text">BIBLIOCHAMP</strong> — the Bible Championship Arena</p>
        <p>
          <a href="#/achievements">Achievements</a> · <a href="#/history">History</a> ·{" "}
          <a href="#/settings">Settings</a> · <a href="#/admin">Admin</a> · <a href="#/about">About</a>
        </p>
        <p>Built by <a href={CZERNY_URL} target="_blank" rel="noreferrer">Czerny Systems</a> · {CZERNY_URL}</p>
        <p>Copyright © {new Date().getFullYear()} Czerny Systems. All Rights Reserved.</p>
      </footer>
      <nav className="mobile-nav" aria-label="Primary">
        {MOBILE_NAV.map((item) => {
          const active = item.aliases.includes(route);
          const center = item.route === "play";
          return (
            <a key={item.route} href={`#/${item.route}`}
              className={`mobile-tab${center ? " mobile-tab-center" : ""}${active ? " active" : ""}`}
              aria-label={center ? "Play a match" : item.label}
              aria-current={active ? "page" : undefined}>
              <span className="mobile-tab-icon"><NavIcon name={item.icon} size={center ? 27 : 23} /></span>
              <span className="mobile-tab-label">{item.label}</span>
            </a>
          );
        })}
      </nav>
    </div>
  );
}

// ===== Exports =====
// Default export is the App component above.
