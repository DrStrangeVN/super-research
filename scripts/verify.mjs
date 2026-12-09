#!/usr/bin/env node
// language: JavaScript (ESM), file: scripts/verify.mjs, runtime: Node.js 20+
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export function auditReport(markdown) {
  const text = String(markdown || "");
  const urls = [...new Set(text.match(/https?:\/\/[^\s)>"'`]+/g) || [])];
  const verifiedTags = (text.match(/\[VERIFIED\]/g) || []).length;
  const likelyTags = (text.match(/\[LIKELY\]/g) || []).length;
  const guessTags = (text.match(/\[GUESS\]|\[ASSUMPTION\]/g) || []).length;
  const hasVerdict = /\b(GO|NARROW|PIVOT|KILL)\b/.test(text);
  const hasCounterEvidence = /(counter-evidence|red-team|rủi ro|phản biện|risk|kill criteria|failure mode)/i.test(text);
  const hasPlaceholder = /(Replace with|TODO:|TBD|example\.com)/i.test(text);
  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;

  const warnings = [];
  if (urls.length < 2) warnings.push(`Low source link count (${urls.length}); include at least 2 primary URLs.`);
  if (verifiedTags === 0) warnings.push("Missing [VERIFIED] confidence tags.");
  if (!hasVerdict) warnings.push("Missing explicit GO / NARROW / PIVOT / KILL verdict.");
  if (!hasCounterEvidence) warnings.push("Missing Counter-Evidence / Red-Team Risks section.");
  if (hasPlaceholder) warnings.push("Report still contains placeholder text (TODO/TBD/example.com/Replace with).");

  return {
    passed: warnings.length === 0,
    metrics: {
      wordCount,
      uniqueUrls: urls.length,
      tags: { verified: verifiedTags, likely: likelyTags, guess: guessTags },
      hasVerdict,
      hasCounterEvidence,
      hasPlaceholder,
    },
    warnings,
  };
}

function runSelfTest() {
  const good = `# Proposal
Verdict: **GO** (Score 82/100)
- [VERIFIED] Competitor A charges $29/mo (https://stripe.com/pricing)
- [VERIFIED] Reddit complaints confirmed (https://reddit.com/r/SaaS/comments/abc)
- [LIKELY] Bottom-up SOM = $120k/yr
## Counter-Evidence & Risks
1. Native OS bundling risk.`;
  const rGood = auditReport(good);
  if (!rGood.passed) throw new Error(`Expected good report to pass: ${rGood.warnings.join("; ")}`);

  const bad = `# Draft\nLooks promising! TODO: add numbers from https://example.com`;
  const rBad = auditReport(bad);
  if (rBad.passed || rBad.warnings.length < 3) {
    throw new Error(`Expected bad report to fail with >=3 warnings, got ${JSON.stringify(rBad)}`);
  }
  console.log("super-research-verify self-test passed: citation, tag, verdict & red-team gates verified.");
}

function main() {
  const args = process.argv.slice(2);
  if (args.includes("--self-test")) {
    runSelfTest();
    return;
  }
  if (args.length === 0 || args.includes("--help") || args.includes("-h")) {
    console.log("Usage: super-research-verify <report.md> [--json] [--strict] [--self-test]");
    return;
  }
  const asJson = args.includes("--json");
  const strict = args.includes("--strict");
  const target = args.find((a) => !a.startsWith("-"));
  if (!target || !fs.existsSync(target)) {
    console.error(`Error: report file not found: ${target || "(missing)"}`);
    process.exit(1);
  }
  const res = auditReport(fs.readFileSync(target, "utf8"));
  if (asJson) {
    console.log(JSON.stringify(res, null, 2));
  } else {
    console.log(`Report QA : ${res.passed ? "PASS" : "WARN"} (${target})`);
    console.log(`Metrics   : words=${res.metrics.wordCount} urls=${res.metrics.uniqueUrls} [VERIFIED]=${res.metrics.tags.verified} [LIKELY]=${res.metrics.tags.likely} [GUESS]=${res.metrics.tags.guess}`);
    console.log(`Gates     : verdict=${res.metrics.hasVerdict} counterEvidence=${res.metrics.hasCounterEvidence} cleanNoPlaceholders=${!res.metrics.hasPlaceholder}`);
    if (res.warnings.length) {
      console.log("Warnings:");
      for (const w of res.warnings) console.log(`  - ${w}`);
    }
  }
  if (strict && !res.passed) process.exit(1);
}

const isDirect = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isDirect) main();
