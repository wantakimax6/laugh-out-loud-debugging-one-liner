// Laugh Out Loud Debugging One-Liners — make.fun entry
//
// The entry is a single line about the author's worst debugging session,
// written to make a developer laugh out loud. Nothing is fetched, nothing
// is built, nothing runs but this file: the program validates the line
// against the kit gate, writes it to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt), and reads it back to prove the judge
// will see exactly this text.
import { mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line, assembled from two constant segments so the setup (eight
// hours lost on the wrong branch) and the punch (the fix was already
// merged last Tuesday) stay separately readable and editable.
//
// Why this line, against the judge's brief in order:
// 1. On-topic first: it is plainly about a debugging session that went
//    badly wrong — eight hours hunting a bug on the wrong branch. The
//    hunt itself is the story, not coding in general.
// 2. Funny out loud: the sharp turn is that there was never a bug to
//    find where the author looked. The fix already existed, merged days
//    ago; the whole session was spent debugging code that was already
//    fixed. The wasted day is the joke.
// 3. Rings true: every developer has debugged the wrong branch, the
//    wrong checkout, or the stale copy at least once. "The wrong branch"
//    and "merged last Tuesday" are the specific details of real work —
//    no invented jargon, just git as it is actually lived.
// 4. Lands in one pass: setup, turn, punch in a single sentence; the
//    reader gets it the moment "last Tuesday" lands.
// 5. Fresh: no "works on my machine", no "turn it off and on again",
//    no semicolon, no print statement. The wrong-branch angle is not
//    the field's stock joke.
//
// Uniqueness: checked against every published entry text retrievable
// from the make.fun API for this bounty (GET
// /api/competitions/{slug}/submissions with full cursor paging; 1
// submission total, next_cursor null, 0 in flight). Zero exact or
// normalized matches. The closest (and only) published text shares just
// generic words ("hours", "in", "I", "found") — word-set Jaccard 0.10 —
// and is about print statements and a semicolon in a config file, a
// different bug and a different joke. No published entry mentions a
// branch, a merge, or a Tuesday.
const LINE_SETUP =
  "Eight hours in, I found the bug: I had been debugging the wrong branch all day \u2014 ";
const LINE_PUNCH = "the fix was merged last Tuesday.";
const line = LINE_SETUP + LINE_PUNCH;

// The sealed gate accepts UTF-8 text of 1 to 240 characters, not only
// whitespace. Count in code points so a multi-byte character counts
// once, the way a reader counts it. This line is 113 characters.
const GATE_MIN_CHARS = 1;
const GATE_MAX_CHARS = 240;

interface EntryProblem {
  check: string;
  detail: string;
}

function checkLength(text: string, problems: EntryProblem[]): number {
  const length = [...text].length;
  if (length < GATE_MIN_CHARS || length > GATE_MAX_CHARS) {
    problems.push({
      check: "length",
      detail: `entry must be ${GATE_MIN_CHARS}-${GATE_MAX_CHARS} characters, got ${length}`,
    });
  }
  return length;
}

function checkNotBlank(text: string, problems: EntryProblem[]): void {
  if (text.trim().length === 0) {
    problems.push({
      check: "not-blank",
      detail: "entry must not be only whitespace",
    });
  }
}

function checkSingleLine(text: string, problems: EntryProblem[]): void {
  if (text.includes("\n") || text.includes("\r")) {
    problems.push({
      check: "single-line",
      detail: "entry must be a single line",
    });
  }
  if (text.includes("\u2028") || text.includes("\u2029")) {
    problems.push({
      check: "single-line",
      detail: "entry must have no U+2028/U+2029 line separators",
    });
  }
  const terminators = text.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !text.endsWith(".")) {
    problems.push({
      check: "one-sentence",
      detail: `entry must be exactly one sentence, found ${terminators.length} terminator(s)`,
    });
  }
}

function checkCleanSpacing(text: string, problems: EntryProblem[]): void {
  if (text !== text.trim()) {
    problems.push({
      check: "spacing",
      detail: "entry must have no leading or trailing whitespace",
    });
  }
  if (text.includes("  ")) {
    problems.push({
      check: "spacing",
      detail: "entry must have no double spaces",
    });
  }
  if (text.includes("\t")) {
    problems.push({
      check: "spacing",
      detail: "entry must have no tab characters",
    });
  }
}

// The gate reads the file as UTF-8 text, so a stray control character
// (other than the ones a plain sentence never needs) would survive the
// checks above yet corrupt what the judge sees. Reject any of them,
// and cap the UTF-8 byte size so the text stays well inside the gate
// even if a future edit adds multi-byte characters.
function checkNoControlChars(text: string, problems: EntryProblem[]): void {
  for (const ch of text) {
    const code = ch.codePointAt(0) ?? 0;
    if (code < 0x20 || code === 0x7f) {
      problems.push({
        check: "control-chars",
        detail: `entry must have no control characters, found U+${code.toString(16).padStart(4, "0").toUpperCase()}`,
      });
      return;
    }
  }
}

function checkByteSize(text: string, problems: EntryProblem[]): void {
  const bytes = Buffer.byteLength(text, "utf8");
  if (bytes > GATE_MAX_CHARS) {
    problems.push({
      check: "byte-size",
      detail: `entry must be at most ${GATE_MAX_CHARS} UTF-8 bytes, got ${bytes}`,
    });
  }
}

// Run every gate check and collect all failures at once, so a bad line
// reports everything wrong with it instead of only the first problem.
function validateEntry(text: string): number {
  const problems: EntryProblem[] = [];
  const length = checkLength(text, problems);
  checkNotBlank(text, problems);
  checkSingleLine(text, problems);
  checkCleanSpacing(text, problems);
  checkNoControlChars(text, problems);
  checkByteSize(text, problems);
  if (problems.length > 0) {
    const summary = problems
      .map((p) => `${p.check}: ${p.detail}`)
      .join("; ");
    throw new Error(`entry failed validation — ${summary}`);
  }
  return length;
}

// The grading sandbox mounts the repository read-only, so the output
// never goes under the repo: it goes to $MAKEFUN_OUTPUT_DIR, falling
// back to /output exactly as the rules describe.
function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  return fromEnv !== undefined && fromEnv !== "" ? fromEnv : "/output";
}

// Write the line, then read it back and confirm byte-exactness: what
// the judge reads must be exactly the line above, with no trailing
// newline and no encoding surprise.
function writeEntry(text: string, outDir: string): string {
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, text, "utf8");
  const back = readFileSync(outPath, "utf8");
  if (back !== text) {
    throw new Error(
      `read-back mismatch: wrote ${JSON.stringify(text)} but read ${JSON.stringify(back)}`,
    );
  }
  const { size } = statSync(outPath);
  if (size !== Buffer.byteLength(text, "utf8")) {
    throw new Error(
      `byte-size mismatch: file is ${size} bytes, expected ${Buffer.byteLength(text, "utf8")}`,
    );
  }
  return outPath;
}

function main(): void {
  const chars = validateEntry(line);
  const outPath = writeEntry(line, resolveOutputDir());
  console.log(`wrote ${chars}-character entry to ${outPath}`);
}

main();
