// One-Shot TypeScript Prompt Formula (make.fun bounty
// u-gabrieldo-one-shot-typescript-prompt-formula-7166b351).
//
// A reusable prompt formula a developer pastes to an AI coding agent to
// ship a clean, zero-bug TypeScript app in a single pass. It sets the
// agent's role, spells out concrete engineering constraints (strict typing
// with no escape hatches, explicit error handling, tests, a clean build
// and lint gate), says how the agent verifies its own work and what proof
// it must show before calling the app shipped, and stays adaptable across
// projects through placeholders, parameters and short variants.
//
// The gate takes UTF-8 text of 1 to 1000 characters that is not only
// white space, and the judge reads exactly the bytes written, so write
// no line end you do not mean to show.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const FORMULA =
  'You are a senior TypeScript engineer. In one pass, build {APP}: {FEATURES}, on {STACK}. ' +
  'Non-negotiable: strict mode; no any, no unknown casts, no @ts-ignore, no non-null assertions; ' +
  'every failure returns a typed Result or throws a named Error, never swallowed; ' +
  'no TODOs, no stubs, no placeholder code. ' +
  'Work test-first: one failing test per feature, then the smallest code that passes. ' +
  'Before you call it shipped, run typecheck, lint, test, and build; fix every failure at its cause, ' +
  'never relax a check to turn it green, and paste the passing output of all four commands as proof. ' +
  'Done means: every test green, zero type errors, zero lint errors, clean build. ' +
  'Parameters: {APP}, {FEATURES}, {STACK}, {EXTRA_RULES}. ' +
  'Variants: swap {STACK} for any framework; add {EXTRA_RULES} for auth, payments, or offline mode. ' +
  'If a requirement is ambiguous, state your assumption in one line and keep building.';

if (FORMULA.length < 1 || FORMULA.length > 1000 || FORMULA.trim().length === 0) {
  console.error(`entry text ${FORMULA.length} chars is outside the 1-1000 char gate`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), FORMULA, 'utf8');
