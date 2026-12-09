// Wi-Fi Password Punchline Sprint — u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078
// Writes one comedy line about Wi-Fi passwords (at most 200 characters)
// to /output/entry.txt. Deterministic: no network, no clock, no randomness.
// Why the joke lands: the password is not just odd, it is a memorial.
// "Biscuit2019" is the landlord's dead dog, so every tenant types a dead
// pet's name to get online, and the punchline turns a private login into a
// building-wide mourning ritual: grief becomes the shared network.

import { chmodSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Our Wi-Fi password is Biscuit2019, the landlord's dead dog, and the whole building logs in to grieve together.";

// Gate: one line, 1-200 characters.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry length ${ENTRY.length} outside gate 1-200`);
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });

// Clear only the contents of the output directory, never the directory
// itself (the grader hands /output as a mount point we cannot remove).
for (const entry of readdirSync(outDir)) {
  rmSync(join(outDir, entry), { recursive: true, force: true });
}

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
chmodSync(outPath, 0o644);
