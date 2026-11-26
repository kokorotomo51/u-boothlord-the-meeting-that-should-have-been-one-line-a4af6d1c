// One-line entry: the single sentence that could have replaced an entire
// pointless meeting, written verbatim to /output/entry.txt.
//
// The line is assembled from its beats: what already happened (the decision,
// made yesterday in the chat) and what the meeting therefore is (seven
// salaries paid to re-read it aloud). The structure only changes how the
// text is put together, never what it says.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT_DIR = "/output";
const ENTRY_FILE = "entry.txt";

function decided(): string {
  return "We already made this decision in the chat yesterday";
}

function meeting(): string {
  const parts = [
    "this meeting is just seven salaries",
    "being paid to re-read it aloud.",
  ];
  return parts.join(" ");
}

function entryText(): string {
  return `${decided()}, so ${meeting()}`;
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(join(OUT_DIR, ENTRY_FILE), entryText(), "utf8");
