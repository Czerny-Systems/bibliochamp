/**
 * Purpose: API request shapes and RFC 7807 problem-details envelope,
 * mirroring the ASP.NET Core DTOs (apps/api/Bibliochamp.Api/Dtos).
 * Built by Czerny Systems (https://www.czernysystems.com).
 * Copyright (c) 2026 Czerny Systems. All rights reserved. Proprietary.
 */
import type { Difficulty, Explanation, MatchMode, Question, Testament } from "./domain.js";

// ===== Types / Interfaces =====
/** RFC 7807 problem details, returned for every API error. */
export interface ProblemDetails {
  type: string;
  title: string;
  status: number;
  detail?: string;
  traceId?: string;
}

export interface DemoLoginRequest {
  playerId?: string;
  displayName?: string;
}

export interface PlayerWriteRequest {
  displayName?: string;
  email?: string;
  avatarColor?: string;
  title?: string;
}

export interface QuestionWriteRequest {
  id?: string;
  book: string;
  testament?: Testament;
  reference: string;
  category?: string;
  difficulty: Difficulty;
  prompt: string;
  choices: [string, string, string, string];
  correctIndex: number;
  verse: string;
  explanation: Explanation;
}

export interface QuestionImportRequest {
  questions: QuestionWriteRequest[];
  replaceExisting?: boolean;
}

export interface QuestionImportItemReport {
  index: number;
  id: string | null;
  valid: boolean;
  status: "valid" | "imported" | "replaced" | "rejected" | string;
  errors: string[];
}

export interface QuestionImportReport {
  submitted: number;
  valid: number;
  imported: number;
  replaced: number;
  rejected: number;
  items: QuestionImportItemReport[];
}

export interface MatchCreateRequest {
  playerIds: string[];
  mode?: MatchMode;
  questionCount?: number;
  book?: string;
  testament?: Testament;
  category?: string;
  difficulty?: Difficulty;
  questionIds?: string[];
  seed?: string;
  championshipId?: string;
  bracketMatchId?: string;
}

export interface MatchActionRequest {
  playerId: string;
  choiceIndex?: number;
  idempotencyKey?: string;
}

export interface DailyAttemptRequest {
  playerId?: string;
  choiceIndex: number;
  idempotencyKey?: string;
}

export interface ChampionshipWriteRequest {
  name: string;
  entrantIds?: string[];
}

export interface LeagueWriteRequest {
  name: string;
  season?: string;
}

export interface DivisionWriteRequest {
  name: string;
  memberIds?: string[];
}

export interface BookmarkWriteRequest {
  playerId: string;
  questionId: string;
  label?: string;
}

export interface NoteWriteRequest {
  playerId: string;
  questionId?: string;
  book?: string;
  title: string;
  body: string;
}

export interface StudyProgressWriteRequest {
  chaptersRead: number;
  questionsCorrect: number;
  questionsAnswered: number;
  completed: boolean;
}

export interface StudySessionRequest {
  playerId: string;
  book: string;
  minutes: number;
  chaptersRead: number;
}

export interface SettingWriteRequest {
  key?: string;
  value: string;
  description?: string;
}

/** Convert a full bank question to an import/write payload. */
export function toQuestionWriteRequest(question: Question): QuestionWriteRequest {
  return {
    id: question.id,
    book: question.book,
    testament: question.testament,
    reference: question.reference,
    category: question.category,
    difficulty: question.difficulty,
    prompt: question.prompt,
    choices: question.choices,
    correctIndex: question.correctIndex,
    verse: question.verse,
    explanation: question.explanation,
  };
}
