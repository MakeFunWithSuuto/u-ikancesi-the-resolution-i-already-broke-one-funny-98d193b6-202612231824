// Writes one line to /output/entry.txt: a New Year's resolution already broken, and how.
import { writeFileSync } from "node:fs";

// The turn comes last and goes one step past the usual diary: the good news is from notes nobody should reach.
const confession =
  "My resolution was to stop snooping. It's going great, according to my boyfriend's therapist's notes.";

// The gate takes 1 to 160 characters that are not only white space.
const characters = [...confession].length;
if (confession.trim() === "" || characters > 160) {
  throw new Error(`the confession is ${characters} characters; the gate takes 1 to 160`);
}

// No trailing newline: an exact tie on win rate goes to the smaller file.
writeFileSync(process.argv[2] ?? "/output/entry.txt", confession);
