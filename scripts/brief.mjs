#!/usr/bin/env node
// language: JavaScript (ESM), file: scripts/brief.mjs, runtime: Node.js 20+
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

function slugify(str) {
  return String(str || "research-dossier")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60) || "research-dossier";
}

function parseArgs(argv) {
  const opts = {
    topic: "",
    type: "niche",
    market: "vn",
    outDir: "",
    json: false,
    selfTest: false,
    help: false,
  };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--topic" || a === "-t") opts.topic = argv[++i] || "";
    else if (a === "--type") opts.type = (argv[++i] || "niche").toLowerCase();
    else if (a === "--market" || a === "-m") opts.market = (argv[++i] || "vn").toLowerCase();
    else if (a === "--out" || a === "-o") opts.outDir = argv[++i] || "";
    else if (a === "--json") opts.json = true;
    else if (a === "--self-test") opts.selfTest = true;
    else if (a === "--help" || a === "-h") opts.help = true;
    else if (!a.startsWith("-") && !opts.topic) opts.topic = a;
  }
  return opts;
}

export function scaffoldDossier(opts) {
  const topic = opts.topic || "Untitled Research Investigation";
  const type = opts.type || "niche";
  const market = opts.market || "vn";
  const stamp = new Date().toISOString().slice(0, 10);
  const slug = slugify(topic);
  const targetDir = path.resolve(opts.outDir || path.join(process.cwd(), "research-runs", `${stamp}-${slug}`));

  fs.mkdirSync(targetDir, { recursive: true });
  const safeQ = topic.replace(/"/g, "'");
  const sources =
    market === "vn"
      ? "tiktok,news,youtube,reddit,github,hn"
      : "reddit,hn,github,x,youtube,news";

  const files = {
    "00-SCOPE-HYPOTHESIS.md": `# Research Scope & Falsifiable Hypotheses

- **Topic:** ${topic}
- **Mode:** \`${type}\` | **Market:** \`${market.toUpperCase()}\` | **Date:** ${stamp}

## Core Decision Question
What concrete action (\`GO\` / \`NARROW\` / \`PIVOT\` / \`KILL\`) should be taken on **${topic}** based on verified primary-source evidence?

## 5 Falsifiable Hypotheses
1. **Pain Intensity:** Target buyers experience this problem weekly and lose measurable money or hours.
2. **Willingness to Pay:** Buyers already spend money on inferior incumbents or manual workarounds.
3. **Competitor Wedge:** Top 5 incumbents suffer recurring 1–3★ complaints we can beat cleanly.
4. **Distribution Wedge:** We can reach the first 50 paying users via organic/community loops.
5. **Kill Criterion:** Drop immediately if \`Pain < 60\` or \`WTP < 50\` in \`04-NICHE-SCORECARD.json\`.
`,
    "01-COLLECT-COMMANDS.sh": `#!/usr/bin/env bash
set -euo pipefail
OUT_DIR="$(cd "$(dirname "\${BASH_SOURCE[0]}")" && pwd)/raw"
mkdir -p "$OUT_DIR"

echo "=== Wave 1: Multi-source search via super-crawl ==="
if command -v super-crawl >/dev/null 2>&1; then
  super-crawl search "${safeQ}" --sources ${sources} --since 30d --limit 10 --format markdown > "$OUT_DIR/wave1-search.md" || true
  super-crawl research "${safeQ}" --fetch-top 5 --format markdown --out "$OUT_DIR/wave1-briefing.md" || true
else
  echo "WARN: super-crawl not found in PATH — install ~/Projects/super-crawl first."
fi

echo "=== Done. Inspect $OUT_DIR and log verified facts into 02-EVIDENCE-LEDGER.json ==="
`,
    "02-EVIDENCE-LEDGER.json": JSON.stringify(
      {
        topic,
        type,
        market,
        createdAt: new Date().toISOString(),
        entries: [
          {
            id: "E01",
            claim: "Replace with first verified primary-source observation",
            sourceUrl: "https://example.com",
            tier: "A",
            confidence: "VERIFIED",
            observedAt: stamp,
            notes: "",
          },
        ],
      },
      null,
      2
    ) + "\n",
    "03-COMPETITOR-MATRIX.md": `# Competitor & Alternative Matrix — ${topic}

| Competitor | Segment | Live Pricing | Core Strengths | Verified 1–3★ Complaints | Exploitable Wedge | Source |
|---|---|---|---|---|---|---|
| _Direct #1_ | | | | | | |
| _Direct #2_ | | | | | | |
| _Manual/Excel Substitute_ | | | | | | |
`,
    "04-NICHE-SCORECARD.json": JSON.stringify(
      {
        topic,
        market,
        candidates: [
          {
            name: topic,
            pain: 75,
            wtp: 70,
            gap: 70,
            dist: 65,
            speed: 80,
            moat: 60,
            notes: "Run: super-research-score compare 04-NICHE-SCORECARD.json",
          },
        ],
      },
      null,
      2
    ) + "\n",
    "05-EXECUTIVE-PROPOSAL.md": `# Executive Research & Proposal Report — ${topic}

## 1. Executive Verdict
- **Verdict:** _Run \`super-research-score\` to lock GO / NARROW / PIVOT / KILL_
- **Market:** ${market.toUpperCase()} | **Mode:** ${type}

## 2. Verified Demand & VoC Findings
- [VERIFIED] _Add primary evidence with direct URL (https://...)_
- [LIKELY] _Add transparent bottom-up derivation_
- [GUESS] _Flag unverified assumption for 7-day RAT test_

## 3. Competitor Landscape & Wedge
_Synthesize from \`03-COMPETITOR-MATRIX.md\`._

## 4. Counter-Evidence, Risks & Kill Criteria
1. **Top Failure Mode:** _What kills this fastest?_
2. **Platform / Distribution Risk:** _BigTech or channel dependency?_
3. **Cheapest 7-Day Falsification Test (RAT):** _Pass/fail threshold._

## 5. Next Steps & Cross-Hub Handoff
- \`super-research-verify 05-EXECUTIVE-PROPOSAL.md\`
- \`super-ceo\` → Pricing, unit economics & 30-day GTM sprint
- \`super-dev\` → Scoped 14-day MVP build
- \`super-office\` → Export \`.docx\` / \`.xlsx\` / \`.pptx\`
`,
  };

  const written = [];
  for (const [name, content] of Object.entries(files)) {
    const full = path.join(targetDir, name);
    fs.writeFileSync(full, content, "utf8");
    if (name.endsWith(".sh")) fs.chmodSync(full, 0o755);
    written.push(full);
  }

  return { targetDir, files: written };
}

function runSelfTest() {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "super-research-brief-test-"));
  try {
    const res = scaffoldDossier({
      topic: "AI Profit Tracker cho seller TikTok Shop VN",
      type: "niche",
      market: "vn",
      outDir: path.join(tmp, "dossier"),
    });
    if (res.files.length !== 6) throw new Error(`Expected 6 files, got ${res.files.length}`);
    for (const f of res.files) {
      if (!fs.existsSync(f)) throw new Error(`Missing scaffolded file: ${f}`);
    }
    console.log("super-research-brief self-test passed: 6-file research dossier verified.");
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help) {
    console.log("Usage: super-research-brief --topic \"<topic>\" [--type niche|idea|competitor|market|trend|deep] [--market vn|global] [--out <dir>] [--json] [--self-test]");
    return;
  }
  if (opts.selfTest) {
    runSelfTest();
    return;
  }
  if (!opts.topic) {
    console.error("Error: --topic is required.");
    process.exit(1);
  }
  const res = scaffoldDossier(opts);
  if (opts.json) {
    console.log(JSON.stringify(res, null, 2));
  } else {
    console.log(`Scaffolded 6-file research dossier in: ${res.targetDir}`);
    for (const f of res.files) console.log(`  - ${path.basename(f)}`);
  }
}

const isDirect = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isDirect) main();
