import { mkdirSync, writeFileSync } from "node:fs";

// One-shot TypeScript prompt formula (781 characters, within the 1000
// limit): role, strict typing, error handling, tests, build+lint gate,
// proof before shipping, plus CLI/API variants.
const FORMULA =
  "ROLE: You are a senior TS engineer shipping [APP] on [STACK]. One pass, no stubs, no TODOs, no placeholder code. TYPE: strict TS, no any, no @ts-ignore, no unknown casts; every value typed; validate all I/O with zod schemas — never trust untyped data. ERRORS: handle every failure explicitly (Result/try-catch); no silent catch, no console.log in prod; log what failed + input id. TESTS: unit tests for every pure function + one happy-path e2e; run before claiming done. GATE: npm run build && npm run lint && npm test must all pass green; if red, fix and re-run — never ship red. PROOF: end with build log, test report (x/y passed), lint result, and a 3-step manual smoke test. No proof = not shipped. VARIANT: CLI? add --dry-run first. API? add contract tests for every endpoint.";

if (FORMULA.length < 1 || FORMULA.length > 1000) {
  throw new Error(`formula must be 1-1000 characters, got ${FORMULA.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORMULA + "\n", "utf8");
