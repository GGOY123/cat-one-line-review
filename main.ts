// Entry program for the Make.Fun bounty "Your Cat's One-Line
// Review of Your Life Choices": writes one line, at most 199
// characters, in which a cat reviews its human's life choices
// through cat priorities — territory, appetite, and disdain.
//
// Round 1 measured v1 at a 63.1936% judge win rate, rank 347
// of 3,360, which triggered a rebuild. The line below is the
// rebuild: a star-rating verdict where the human's rent money
// is judged through lost sun-patch territory, and his growth
// project is told to grow elsewhere. It beat v1 in two
// independent scorings, separating on cat voice and
// originality, and the person approved this exact line for
// round 2.
import { mkdirSync, writeFileSync } from "node:fs";

const reviewLine =
  "Two stars. He pays rent for more space, then fills my sun " +
  "patch with a yoga mat and calls it growth. Grow elsewhere.";

const MAX_CHARS = 199;

function assertValidLine(line: string): void {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const chars = [...line].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry length ${chars} outside 1-${MAX_CHARS} chars`);
  }
  if (line.trim() !== line) {
    throw new Error("entry must not have leading/trailing whitespace");
  }
}

assertValidLine(reviewLine);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", reviewLine + "\n", "utf8");
console.log(`entry written: ${[...reviewLine].length} chars`);
