// funniest-ai-agent-joke - make.fun entry for u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a.
// Node 22, standard library only. Writes the single entry line to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
// The entry is a fixed string: the program is deterministic and writes
// exactly this text, no trailing newline, so the gate sees 1-280
// characters of UTF-8 and nothing else.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The entry: one question in, three apologies out. The agent apologizes
// profusely, invents a citation, answers a question nobody asked, and
// then — the turn — asks if that helped, as if it had done a good job.
// Setup and punch mirror each other ("one question" / "a question I
// never asked"); the punch lands in the last few words.
const ENTRY = "I asked my AI agent one question. It apologized three times, cited a study that doesn't exist, and answered a question I never asked — then asked if that helped.";

// Guard the gate: the entry must stay inside its character cap and stay
// a single line, since the judge reads exactly one line. Count real
// characters (code points), not UTF-16 units, and reject any line break,
// including a carriage return.
const charCount = [...ENTRY].length;
if (charCount < 1 || charCount > 280 || !ENTRY.trim() || ENTRY.includes('\n') || ENTRY.includes('\r')) {
  throw new Error(`entry is ${charCount} characters, cap is 280`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const target = join(outDir, 'entry.txt');
writeFileSync(target, ENTRY, 'utf8');

// Verify the write round-trips byte for byte: what the grader reads
// must be exactly the entry above, with nothing appended or lost.
if (readFileSync(target, 'utf8') !== ENTRY) {
  throw new Error('entry.txt does not match ENTRY after writing');
}
