/**
 * Purpose: Bibliochamp question bank index — aggregates the eight authored
 * sections into one bank, with a starter fallback so the arena stays
 * playable while any section is still being authored.
 * Built by Czerny Systems (https://www.czernysystems.com).
 * Copyright © Czerny Systems. All Rights Reserved.
 */
// ===== Imports =====
import type { Question } from "../../domain/types"; // Domain contract.
import { FALLBACK_QUESTIONS } from "../fallback"; // Starter set, used only if the bank is empty.
import { pentateuchQuestions } from "./ot-pentateuch"; // Genesis–Deuteronomy.
import { historyQuestions } from "./ot-history"; // Joshua–Esther.
import { poetryQuestions } from "./ot-poetry"; // Job–Song of Solomon.
import { majorProphetsQuestions } from "./ot-major-prophets"; // Isaiah–Daniel.
import { minorProphetsQuestions } from "./ot-minor-prophets"; // Hosea–Malachi.
import { gospelsQuestions } from "./nt-gospels"; // Matthew–John.
import { actsPaulQuestions } from "./nt-acts-paul"; // Acts and Paul's letters.
import { generalRevelationQuestions } from "./nt-general-revelation"; // General letters + Revelation.

// ===== Constants =====
/** Per-section counts, shown in the admin question browser. */
export const BANK_SOURCES: { name: string; count: number }[] = [
  { name: "OT Pentateuch", count: pentateuchQuestions.length },
  { name: "OT History", count: historyQuestions.length },
  { name: "OT Poetry", count: poetryQuestions.length },
  { name: "OT Major Prophets", count: majorProphetsQuestions.length },
  { name: "OT Minor Prophets", count: minorProphetsQuestions.length },
  { name: "NT Gospels", count: gospelsQuestions.length },
  { name: "NT Acts & Paul", count: actsPaulQuestions.length },
  { name: "NT General & Revelation", count: generalRevelationQuestions.length },
];
const AUTHORED_BANK: Question[] = [
  ...pentateuchQuestions, ...historyQuestions, ...poetryQuestions,
  ...majorProphetsQuestions, ...minorProphetsQuestions, ...gospelsQuestions,
  ...actsPaulQuestions, ...generalRevelationQuestions,
];
/** True while no authored section has landed yet and the starter set is in use. */
export const BANK_IS_FALLBACK = AUTHORED_BANK.length === 0;
/** The full playable bank: authored sections, or the starter fallback. */
export const ALL_QUESTIONS: Question[] = BANK_IS_FALLBACK ? FALLBACK_QUESTIONS : AUTHORED_BANK;

// ===== Exports =====
// ALL_QUESTIONS, BANK_SOURCES, BANK_IS_FALLBACK exported inline above.
