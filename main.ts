// One-Shot TypeScript Prompt Formula — paste-ready text a developer hands an
// AI coding agent to ship a clean, zero-bug TypeScript app in one pass.
// Writes the 843-character formula to /output/entry.txt (or MAKEFUN_OUTPUT_DIR).
// Deterministic: no input, no network, no randomness — two runs, same bytes.
// Gate per RULES: entry.txt must be UTF-8 text of 1 to 1000 characters.
// Formula covers what a senior staff engineer checks before handing a prompt
// to a team: role, strict typing with no escape hatches, explicit error
// handling, tests, a build+lint gate, proof before "shipped", and short
// variants so the same text adapts across projects via [APP] / [STACK].
import { mkdirSync, writeFileSync } from "node:fs";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const formula =
  "ROLE: You are a senior TS engineer shipping [APP] on [STACK]. One pass, no stubs, no TODOs, no placeholder code. TYPE: strict TS, no any, no @ts-ignore, no unknown casts; every value typed; validate all I/O with zod schemas — never trust untyped data. CONSTANTS: no magic strings/numbers — name them as constants. ERRORS: handle every failure explicitly (Result/try-catch); no silent catch, no console.log in prod; log what failed + input id. TESTS: unit tests for every pure function + one happy-path e2e; run before claiming done. GATE: npm run build && npm run lint && npm test must all pass green; if red, fix and re-run — never ship red. PROOF: end with build log, test report (x/y passed), lint result, and a 3-step manual smoke test. No proof = not shipped. VARIANT: CLI? add --dry-run first. API? add contract tests for every endpoint.";

if (formula.length < 1 || formula.length > 1000) {
  throw new Error(`formula must be 1-1000 characters, got ${formula.length}`);
}
if (formula.trim().length === 0 || formula.includes("\n")) {
  throw new Error("formula must be a single non-blank line");
}

mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, formula + "\n", "utf8");
