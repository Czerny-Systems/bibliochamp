/**
 * Purpose: Bibliochamp shared domain types — question bank, explanation
 * model, match engine, daily content, championship structures.
 * Built by Czerny Systems (https://www.czernysystems.com).
 */
// ===== Types / Interfaces =====
export type Testament = "old" | "new";
export type Difficulty = "foundation" | "disciple" | "scholar" | "champion";
export interface Explanation {
  who: string; what: string; when: string; where: string;
  why: string; how: string; spiritualTruth: string;
  pointsToJesus: string; cultureToday: string;
}
export interface Question {
  id: string; book: string; testament: Testament; reference: string;
  category: string; difficulty: Difficulty; prompt: string;
  choices: [string, string, string, string]; correctIndex: number;
  verse: string; explanation: Explanation;
}
export interface DailyContent {
  dateKey: string; verseReference: string; verseText: string;
  topic: string; topicSummary: string; reflectionQuestion: string;
  prayerPrompt: string; readingReference: string;
}
