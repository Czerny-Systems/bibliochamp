/**
 * Purpose: integrity tests for the loaded question bank and daily content —
 * unique ids, valid structure, nine explanation sections, deterministic
 * daily selection. Sections still being authored are empty and simply
 * contribute nothing yet.
 * Built by Czerny Systems (https://www.czernysystems.com).
 */
// ===== Imports =====
import { describe, expect, it } from "vitest";
import { ALL_QUESTIONS, BANK_SOURCES } from "./questions/index";
import { DAILY_ENTRIES, dailyForDate } from "./daily";
import { FALLBACK_QUESTIONS } from "./fallback";
import { validateBank, validateQuestion } from "../engine/matchEngine";

// ===== Core Logic =====
describe("question bank", () => {
  it("has eight sections and a non-empty playable bank", () => {
    expect(BANK_SOURCES).toHaveLength(8);
    expect(ALL_QUESTIONS.length).toBeGreaterThan(0);
  });
  it("every question id is unique", () => {
    expect(new Set(ALL_QUESTIONS.map((q) => q.id)).size).toBe(ALL_QUESTIONS.length);
  });
  it("every loaded question is structurally valid with nine explanation sections", () => {
    expect(validateBank(ALL_QUESTIONS)).toEqual([]);
  });
  it("starter fallback questions are all valid", () => {
    for (const q of FALLBACK_QUESTIONS) expect(validateQuestion(q)).toEqual([]);
  });
});
describe("daily content", () => {
  it("dailyForDate is deterministic and complete", () => {
    const a = dailyForDate("2026-12-31");
    const b = dailyForDate("2026-12-31");
    expect(a).toEqual(b);
    expect(a.verseText.length).toBeGreaterThan(0);
    expect(a.topic.length).toBeGreaterThan(0);
    expect(a.reflectionQuestion.length).toBeGreaterThan(0);
    expect(a.prayerPrompt.length).toBeGreaterThan(0);
    expect(a.readingReference.length).toBeGreaterThan(0);
  });
  it("exposes daily entries", () => {
    expect(DAILY_ENTRIES.length).toBeGreaterThan(0);
  });
});

// ===== Exports =====
// Test module; no exports.
