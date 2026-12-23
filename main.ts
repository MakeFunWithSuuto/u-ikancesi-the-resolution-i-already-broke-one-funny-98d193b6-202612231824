// Writes one line to /output/entry.txt: a New Year's resolution already broken, and how.
import { writeFileSync } from "node:fs";

// The turn comes last: the delivery guy's worry is what breaks the resolution.
const confession =
  'My resolution: no takeout. Day 3, my delivery guy texted "u ok?" so I ordered pad thai as proof of life.';

// The gate takes 1 to 160 characters that are not only white space.
const characters = [...confession].length;
if (confession.trim() === "" || characters > 160) {
  throw new Error(`the confession is ${characters} characters; the gate takes 1 to 160`);
}

// No trailing newline: an exact tie on win rate goes to the smaller file.
writeFileSync(process.argv[2] ?? "/output/entry.txt", confession);
