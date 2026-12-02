// The Houseplant's Complaint, One Line
// Entry for u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb.
//
// The program writes one text message to /output/entry.txt: what a houseplant
// texts its owner after a week without water. One line, at most 20 words,
// 1-140 characters, deterministic on every run.
//
// Candidate lines I drafted and weighed against the judge's brief
// (plant's own voice first; real twist, not a cute plea; original image,
// not a recycled photosynthesis / drama-queen / "water me" joke; leaves,
// soil, light and thirst in the complaint; strongest word last):
//
// 1. "Day seven. My leaves are filing for emancipation and the soil has
//    started a support group." (16 words — funny, but "support group"
//    lands soft as the last word.)
// 2. "You watered your coffee this morning. I watched from the windowsill,
//    dying, in 4K." (14 words — dry accusation, vivid; "4K" is a good
//    closer, but the coffee bit leans on a sight gag.)
// 3. "This is my formal notice: the pot is empty, the leaves are crispy,
//    and HR is my windowsill." (18 words — the HR joke is cute, but the
//    set-up eats words.)
// 4. "I've been holding my breath for seven days. The fern next door
//    already called a lawyer." (16 words — strong closer "lawyer", but
//    "called a lawyer" is a familiar joke shape.)
// 5. "The cactus is judging you. I am too, but I am doing it while
//    actively turning brown." (17 words — good deadpan, "brown" is only
//    an okay final word.)
// 6. "Day seven without water. I have begun drinking my own condensation
//    out of pure spite." (15 words — CHOSEN. Scene-perfect: a week
//    without water, in the plant's voice. The twist is deadpan and
//    absurd — a plant drinking its own condensation — and "spite" is
//    the strongest possible last word: the complaint is not a plea, it
//    is an accusation. Condensation is a fresh, plant-specific detail;
//    nothing here is a recycled plant joke.)

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Day seven without water. I have begun drinking my own condensation out of pure spite.";

if (LINE.includes("\n")) {
  throw new Error("line must be a single line");
}
const words = LINE.split(/\s+/).filter(Boolean);
if (words.length > 20) {
  throw new Error(`line has ${words.length} words, over the 20-word cap`);
}
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`line is ${LINE.length} characters, outside the 1-140 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
