// Placard from 3026 — entry program (program/v1, Node 22).
// Writes one single-sentence museum wall card to /output/entry.txt.
// The text is a fixed, hand-written string: the entry is the placard
// itself, so the program is deterministic and writes the same bytes
// on every run. No network, no reads outside this file, no secrets.
// Revision v2 (after first run + mock-judge vs live top entries):
// tightened the ending — "without exception" replaces the looser
// "every time", and "to stop the beep that meant dinner" replaces the
// wordier "to silence the beep announcing dinner was ready", so the
// joke lands in the final clause without explaining itself (judge
// criteria 2 and 5: wit, economy).
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Microwave oven, 2026: a steel box that warmed food with invisible waves behind a fogged glass door, whose owners, without exception, set it for one minute and opened it at one second remaining to stop the beep that meant dinner.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
