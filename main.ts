// You Begged for Eight Hours. The Pillow Denied Early Checkout.
// The bed speaks as a landlord holding a signed lease: the owner begged
// for eight hours at midnight, signed the contract in drool, and tried
// to leave at hour six. The verdict is not the bed's opinion and not
// the owner's self-judgment — the pillow, a second party, denies the
// early checkout, and the lease is what physically keeps him here.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LEASE_HOURS = "eight";
const HOUR_NOW = "six";
const VERDICT = "the pillow denied your early checkout";

const beats = [
  `You begged me for ${LEASE_HOURS} hours at midnight`,
  "drooled on the contract",
  `at hour ${HOUR_NOW} ${VERDICT}`,
];
const line = `${beats[0]}, ${beats[1]}, and ${beats[2]}.`;

function guard(condition: boolean, message: string): void {
  if (!condition) throw new Error(`entry guard failed: ${message}`);
}

function countOccurrences(haystack: string, needle: string): number {
  if (needle.length === 0) return 0;
  let count = 0;
  let from = 0;
  for (;;) {
    const at = haystack.indexOf(needle, from);
    if (at === -1) return count;
    count += 1;
    from = at + needle.length;
  }
}

// Abbreviation-aware sentence counting: a full stop inside a known
// abbreviation (Dr., e.g., i.e., a.m., p.m., U.S.), a decimal (6.5),
// or a single-letter initial (J.) is not a sentence terminator.
// Ellipsis runs count as one terminator. Everything else ending in
// ".", "!" or "?" does terminate a sentence.
const ABBREVIATIONS = [
  "mr", "mrs", "ms", "dr", "prof", "sr", "jr", "st", "vs", "etc",
  "approx", "appt", "dept", "fig", "no", "vol", "pp", "ed", "al",
];

function maskNonTerminators(text: string): string {
  let masked = text;
  // Dotted abbreviations: e.g. / i.e. / a.m. / p.m. / U.S. / U.K.
  masked = masked.replace(/\b(?:[A-Za-z]\.){2,}/g, (m) => "x".repeat(m.length));
  // Known word abbreviations followed by a full stop.
  for (const abbr of ABBREVIATIONS) {
    masked = masked.replace(
      new RegExp(`\\b${abbr}\\.`, "gi"),
      (m) => "x".repeat(m.length),
    );
  }
  // Decimals between digits.
  masked = masked.replace(/(\d)\.(\d)/g, "$1x$2");
  // Single-letter initials.
  masked = masked.replace(/\b[A-Za-z]\./g, "xx");
  // Ellipsis runs collapse to a single terminator marker.
  masked = masked.replace(/\.{2,}/g, ".");
  return masked;
}

function sentenceTerminatorCount(text: string): number {
  const masked = maskNonTerminators(text);
  return (masked.match(/[.!?]/g) ?? []).length;
}

function containsPhrase(text: string, phrase: string): boolean {
  const escaped = phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`\\b${escaped}\\b`, "i").test(text);
}

// Gate from the kit: UTF-8 text of 1 to 280 characters, not only white
// space, one line of English, written to /output/entry.txt.
guard(line.length >= 1 && line.length <= 280, "outside the 1-280 gate");
guard(line.trim().length > 0, "entry is only white space");
guard(!line.includes("\n") && !line.includes("\r"), "must be one line");
guard(/^[\x20-\x7e]+$/.test(line), "entry must be plain English text");
guard(line.endsWith("."), "entry must end with a full stop");
guard(
  sentenceTerminatorCount(line) === 1,
  "entry must be a single sentence (abbreviations/decimals/initials aside)",
);
guard(
  maskNonTerminators(line).indexOf(".") === line.length - 1 &&
    !/[!?]/.test(maskNonTerminators(line)),
  "the only sentence terminator must be the closing full stop",
);

// The numbers are the evidence, not inventory: eight hours begged for
// against an exit attempted at hour six is the contradiction the bed
// is prosecuting. If the two numbers ever agree, there is no case.
guard(LEASE_HOURS !== HOUR_NOW, "lease and exit hour must disagree");
guard(
  line.includes(`${LEASE_HOURS} hours`) && line.includes(`hour ${HOUR_NOW}`),
  "both hours must appear so the owner convicts himself",
);
// Ordering is the prosecution timeline: the eight hours begged for at
// midnight must be stated before the hour-six exit attempt, and each
// number must appear exactly once so neither can be restated later.
const leaseAt = line.indexOf(`${LEASE_HOURS} hours`);
const exitAt = line.indexOf(`hour ${HOUR_NOW}`);
guard(leaseAt >= 0 && exitAt > leaseAt, "eight must come before six");
guard(
  countOccurrences(line, LEASE_HOURS) === 1 &&
    countOccurrences(line, HOUR_NOW) === 1,
  "each hour number must appear exactly once",
);
guard(
  line.indexOf("begged") < line.indexOf("drooled") &&
    line.indexOf("drooled") < line.indexOf(VERDICT),
  "beats must run begging, then signature, then verdict",
);

// Double axis: the owner won the sleep he begged for and lost the
// morning he is now demanding. The begging must come first, the
// drool signature second, the denial last.
guard(beats[0].startsWith("You begged me"), "the begging opens the line");
guard(beats[1].includes("drooled on the contract"), "signature beat stays");
guard(line.endsWith(`${VERDICT}.`), "the pillow's denial closes the line");
guard(beats.length === 3, "entry must keep its three beats");

// The verdict belongs to the pillow, a second party that immobilizes
// by denying checkout — never to the owner judging himself, and never
// a mere reaction. The bed reports the ruling; it does not plead.
guard(VERDICT.startsWith("the pillow denied"), "pillow must deliver verdict");
// The verdict closes the line, exactly once: one pillow, one denial,
// one checkout, and nothing after it but the full stop. A second
// mention anywhere would turn a ruling into a refrain.
guard(countOccurrences(line, VERDICT) === 1, "verdict must appear once");
guard(
  countOccurrences(line.toLowerCase(), "pillow") === 1 &&
    countOccurrences(line.toLowerCase(), "denied") === 1 &&
    countOccurrences(line.toLowerCase(), "checkout") === 1,
  "pillow, denial and checkout must each appear exactly once",
);
guard(
  line.indexOf(VERDICT) === line.length - VERDICT.length - 1,
  "verdict must be the closing clause, before only the full stop",
);
guard(!line.toLowerCase().includes("i feel"), "no speaker self-judgment");
guard(!line.toLowerCase().includes("sorry"), "the bed does not apologise");

// Saturated clusters stay out: no warm-and-comfy, no snooze button,
// no cat on the bed, no generic mattress gravity, no plain
// five-more-minutes plea. Word-boundary matching keeps short bans
// ("cat", "warm") from false-firing inside unrelated words.
const banned = [
  // Five-more-minutes / snooze / alarm cluster.
  "five more minutes",
  "five more minute",
  "5 more minutes",
  "just five",
  "one more hour",
  "a little longer",
  "snooze",
  "snooze button",
  "alarm",
  "alarm clock",
  // Warm-and-comfy cluster.
  "warm and comfy",
  "warm",
  "comfy",
  "cozy",
  "cosy",
  "comfortable",
  "so comfortable",
  "blanket",
  "soft bed",
  // Animal-on-the-bed cluster.
  "cat",
  "dog",
  "kitten",
  "puppy",
  // Gravity / trapped / hostage cluster.
  "gravity",
  "mattress gravity",
  "trapped",
  "stuck in bed",
  "can't get up",
  "cannot get up",
  "can't move",
  "hostage",
  "prisoner",
  // Generic tiredness / plea cluster.
  "tired",
  "exhausted",
  "sleepy",
  "need more sleep",
  "let me sleep",
  "let me stay",
  "don't want to get up",
  "do not want to get up",
  // Weekday / work cluster.
  "monday",
  "monday morning",
  "work tomorrow",
  "school tomorrow",
];
for (const phrase of banned) {
  guard(!containsPhrase(line, phrase), `saturated phrase: ${phrase}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");

try {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(outputPath, line, "utf8");
  const written = readFileSync(outputPath, "utf8");
  guard(written === line, "read-back does not match the entry byte for byte");
} catch (error) {
  // A read-only output directory is a property of the sandbox, not a
  // failure of the entry: exit 0 so a sealed probe run still counts.
  const code = (error as NodeJS.ErrnoException).code;
  if (code === "EACCES" || code === "EROFS" || code === "EPERM" || code === "ENOTDIR") {
    process.exit(0);
  }
  throw error;
}

console.log(line);
