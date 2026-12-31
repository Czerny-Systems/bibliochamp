/**
 * Purpose: /api/v1 route constants mirroring the ASP.NET Core endpoints.
 * Built by Czerny Systems (https://www.czernysystems.com).
 * Copyright (c) 2026 Czerny Systems. All rights reserved. Proprietary.
 */

// ===== Constants =====
export const API_BASE = "/api/v1";

const enc = encodeURIComponent;

export const API_ROUTES = {
  health: `${API_BASE}/health`,
  healthLive: `${API_BASE}/health/live`,
  healthReady: `${API_BASE}/health/ready`,
  version: `${API_BASE}/version`,
  product: `${API_BASE}/product`,
  authDemoLogin: `${API_BASE}/auth/demo-login`,
  authGuest: `${API_BASE}/auth/guest`,
  authMe: `${API_BASE}/auth/me`,
  settings: `${API_BASE}/settings`,
  setting: (key: string) => `${API_BASE}/settings/${enc(key)}`,
  books: `${API_BASE}/books`,
  book: (book: string) => `${API_BASE}/books/${enc(book)}`,
  categories: `${API_BASE}/categories`,
  difficulties: `${API_BASE}/difficulties`,
  search: (query: string) => `${API_BASE}/search?q=${enc(query)}`,
  auditLog: `${API_BASE}/audit-log`,
  statsOverview: `${API_BASE}/stats/overview`,

  players: `${API_BASE}/players`,
  player: (id: string) => `${API_BASE}/players/${enc(id)}`,
  playerStats: (id: string) => `${API_BASE}/players/${enc(id)}/stats`,
  playerRank: (id: string) => `${API_BASE}/players/${enc(id)}/rank`,
  playerHistory: (id: string) => `${API_BASE}/players/${enc(id)}/history`,
  playerAchievements: (id: string) => `${API_BASE}/players/${enc(id)}/achievements`,

  questions: `${API_BASE}/questions`,
  questionSearch: (query: string) => `${API_BASE}/questions/search?q=${enc(query)}`,
  questionRandom: `${API_BASE}/questions/random`,
  questionCoverage: `${API_BASE}/questions/coverage`,
  question: (id: string) => `${API_BASE}/questions/${enc(id)}`,
  questionReveal: (id: string) => `${API_BASE}/questions/${enc(id)}/reveal`,

  daily: `${API_BASE}/daily`,
  dailyDate: (date: string) => `${API_BASE}/daily/${enc(date)}`,
  dailyVerse: `${API_BASE}/daily/verse`,
  dailyTopic: `${API_BASE}/daily/topic`,
  dailyReflection: `${API_BASE}/daily/reflection`,
  dailyChallenge: `${API_BASE}/daily/challenge`,
  dailyChallengeAttempt: (date: string) =>
    `${API_BASE}/daily/challenge/${enc(date)}/attempt`,

  matches: `${API_BASE}/matches`,
  matchesActive: `${API_BASE}/matches/active`,
  matchesCompleted: `${API_BASE}/matches/completed`,
  match: (id: string) => `${API_BASE}/matches/${enc(id)}`,
  matchState: (id: string) => `${API_BASE}/matches/${enc(id)}/state`,
  matchScoreboard: (id: string) => `${API_BASE}/matches/${enc(id)}/scoreboard`,
  matchCurrentQuestion: (id: string) =>
    `${API_BASE}/matches/${enc(id)}/current-question`,
  matchStart: (id: string) => `${API_BASE}/matches/${enc(id)}/start`,
  matchAnswer: (id: string) => `${API_BASE}/matches/${enc(id)}/answer`,
  matchPass: (id: string) => `${API_BASE}/matches/${enc(id)}/pass`,
  matchSteal: (id: string) => `${API_BASE}/matches/${enc(id)}/steal`,
  matchStealDecline: (id: string) => `${API_BASE}/matches/${enc(id)}/steal/decline`,
  matchNext: (id: string) => `${API_BASE}/matches/${enc(id)}/next`,
  matchFinish: (id: string) => `${API_BASE}/matches/${enc(id)}/finish`,
  matchForfeit: (id: string) => `${API_BASE}/matches/${enc(id)}/forfeit`,
  matchRematch: (id: string) => `${API_BASE}/matches/${enc(id)}/rematch`,

  championships: `${API_BASE}/championships`,
  championship: (id: string) => `${API_BASE}/championships/${enc(id)}`,
  championshipEntrants: (id: string) => `${API_BASE}/championships/${enc(id)}/entrants`,
  championshipStart: (id: string) => `${API_BASE}/championships/${enc(id)}/start`,
  championshipBracket: (id: string) => `${API_BASE}/championships/${enc(id)}/bracket`,
  championshipAdvance: (id: string) => `${API_BASE}/championships/${enc(id)}/advance`,
  championshipStandings: (id: string) =>
    `${API_BASE}/championships/${enc(id)}/standings`,

  leagues: `${API_BASE}/leagues`,
  league: (id: string) => `${API_BASE}/leagues/${enc(id)}`,
  leagueDivisions: (id: string) => `${API_BASE}/leagues/${enc(id)}/divisions`,
  division: (id: string) => `${API_BASE}/divisions/${enc(id)}`,
  divisionStandings: (id: string) => `${API_BASE}/divisions/${enc(id)}/standings`,

  leaderboards: `${API_BASE}/leaderboards`,
  leaderboardOverall: `${API_BASE}/leaderboards/overall`,
  leaderboardStreaks: `${API_BASE}/leaderboards/streaks`,
  leaderboardAccuracy: `${API_BASE}/leaderboards/accuracy`,

  achievements: `${API_BASE}/achievements`,
  achievementsForPlayer: (playerId: string) =>
    `${API_BASE}/achievements/player/${enc(playerId)}`,

  bookmarks: `${API_BASE}/bookmarks`,
  bookmark: (id: string) => `${API_BASE}/bookmarks/${enc(id)}`,
  notes: `${API_BASE}/notes`,
  note: (id: string) => `${API_BASE}/notes/${enc(id)}`,
  studyBooks: `${API_BASE}/study/books`,
  studyProgress: (playerId: string) => `${API_BASE}/study/progress/${enc(playerId)}`,
  studyProgressSummary: (playerId: string) =>
    `${API_BASE}/study/progress/${enc(playerId)}/summary`,
  studyProgressBook: (playerId: string, book: string) =>
    `${API_BASE}/study/progress/${enc(playerId)}/${enc(book)}`,
  studySessions: `${API_BASE}/study/sessions`,

  adminOverview: `${API_BASE}/admin/overview`,
  adminQuestions: `${API_BASE}/admin/questions`,
  adminQuestionImport: `${API_BASE}/admin/questions/import`,
  adminQuestionImportValidate: `${API_BASE}/admin/questions/import/validate`,
  adminQuestionExport: `${API_BASE}/admin/questions/export`,
} as const;
