#!/usr/bin/env node
// language: JavaScript (ESM), file: scripts/recommend.mjs, runtime: Node.js 20+
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const SKILL_ROOT = path.join(ROOT, "skills/super-research");
const CATALOG_PATH = path.join(SKILL_ROOT, "companions/recommender/catalog.json");

function normalize(str) {
  return String(str || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9:\s/.-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function parseArgs(argv) {
  const opts = {
    query: "",
    market: "auto",
    playbook: "",
    json: false,
    list: false,
    selfTest: false,
    help: false,
  };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--query" || a === "-q") opts.query = argv[++i] || "";
    else if (a === "--market" || a === "-m") opts.market = (argv[++i] || "auto").toLowerCase();
    else if (a === "--playbook" || a === "-p") opts.playbook = argv[++i] || "";
    else if (a === "--json") opts.json = true;
    else if (a === "--list") opts.list = true;
    else if (a === "--self-test") opts.selfTest = true;
    else if (a === "--help" || a === "-h") opts.help = true;
    else if (!a.startsWith("-") && !opts.query) opts.query = a;
  }
  return opts;
}

function inferMarket(rawQuery, queryNorm, explicitMarket) {
  if (explicitMarket && explicitMarket !== "auto") return explicitMarket;
  if (/\b(viet nam|vn|zalo|shopee|tiktok shop|vnd|tmdt|noi dia|sme viet)\b/.test(queryNorm)) return "vn";
  if (/[\u00C0-\u1EF9]/.test(String(rawQuery || ""))) return "vn";
  return "global";
}

function scoreArchetype(arch, queryNorm) {
  let score = 0;
  const matchedKeywords = [];
  for (const kw of arch.keywords || []) {
    const kwNorm = normalize(kw);
    if (!kwNorm) continue;
    const escaped = kwNorm.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const wholeWordRe = new RegExp(`(?:^|\\s)${escaped}(?:$|\\s)`);
    if (wholeWordRe.test(queryNorm)) {
      score += kwNorm.includes(" ") ? 8 : 5;
      matchedKeywords.push(kw);
    } else if (kwNorm.length >= 4 && queryNorm.includes(kwNorm)) {
      score += 2;
      matchedKeywords.push(kw);
    }
  }
  return { score, matchedKeywords };
}

export function recommend(catalog, opts = {}) {
  const queryNorm = normalize(opts.query);
  const market = inferMarket(opts.query, queryNorm, opts.market);

  let chosen = null;
  let scoreInfo = { score: 0, matchedKeywords: [] };

  if (opts.playbook && catalog.playbooks[opts.playbook]) {
    chosen = catalog.archetypes.find((a) => a.playbook === opts.playbook) || catalog.archetypes[0];
    scoreInfo = { score: 100, matchedKeywords: [`playbook:${opts.playbook}`] };
  } else {
    for (const arch of catalog.archetypes || []) {
      const s = scoreArchetype(arch, queryNorm);
      if (s.score > scoreInfo.score) {
        scoreInfo = s;
        chosen = arch;
      }
    }
  }

  if (!chosen || scoreInfo.score === 0) {
    chosen =
      catalog.archetypes.find((a) => a.id === "deep-research-multiwave") ||
      catalog.archetypes[0];
  }

  const pbMeta = catalog.playbooks[chosen.playbook];
  const readFirst = ["overrides/preferences.md", pbMeta.file];
  if (market === "vn" && chosen.playbook !== "vn-niche-playbook") {
    readFirst.push("companions/playbooks/07-vn-niche-playbook.md");
  }
  if (pbMeta.template) readFirst.push(pbMeta.template);

  return {
    query: opts.query,
    market,
    score: scoreInfo.score,
    matchedKeywords: scoreInfo.matchedKeywords,
    archetype: {
      id: chosen.id,
      title: chosen.title,
    },
    primaryPlaybook: {
      id: chosen.playbook,
      name: pbMeta.name,
      file: pbMeta.file,
    },
    readFirst: [...new Set(readFirst)],
    engineRefs: (chosen.engineRefs || []).slice(0, 3),
    cliHint: chosen.cliHint || "super-research-brief --type deep",
  };
}

function runSelfTest(catalog) {
  const cases = [
    { q: "tìm ngách micro-saas cho indie hacker", expect: "saas-app-niche-hunt" },
    { q: "tìm sản phẩm win trên TikTok Shop và 1688", expect: "ecommerce-1688-tiktok-niche" },
    { q: "kiểm định ý tưởng app macOS có nên làm không", expect: "idea-stress-test-kill-gate" },
    { q: "phân tích đối thủ và feature gap", expect: "competitor-feature-gap" },
    { q: "khai thác nỗi đau khách hàng trên Reddit và review 1 sao", expect: "voc-reddit-review-mining" },
    { q: "quét trend hot 30 ngày gần nhất về AI agent", expect: "trend-pulse-30d" },
    { q: "tính quy mô thị trường TAM SAM SOM ngành EdTech", expect: "market-sizing-consulting" },
    { q: "deep research tổng hợp kiến thức và báo cáo đề xuất", expect: "deep-research-multiwave" },
    { q: "tìm ngách kênh youtube outlier", expect: "youtube-creator-niche" },
    { q: "thẩm định cổ phiếu định giá DCF", expect: "company-equity-due-diligence" },
  ];

  for (const tc of cases) {
    const res = recommend(catalog, { query: tc.q });
    if (res.archetype.id !== tc.expect) {
      throw new Error(`Probe failed for "${tc.q}": expected ${tc.expect}, got ${res.archetype.id}`);
    }
    for (const f of res.readFirst) {
      if (!fs.existsSync(path.join(SKILL_ROOT, f))) {
        throw new Error(`Missing readFirst file: ${f}`);
      }
    }
  }
  console.log(`super-research-recommend self-test passed: ${cases.length}/${cases.length} probes verified.`);
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  const catalog = JSON.parse(fs.readFileSync(CATALOG_PATH, "utf8"));

  if (opts.help) {
    console.log("Usage: super-research-recommend --query \"<ask>\" [--market vn|global|auto] [--playbook <id>] [--json] [--list] [--self-test]");
    return;
  }
  if (opts.selfTest) {
    runSelfTest(catalog);
    return;
  }
  if (opts.list) {
    console.log("=== Playbooks (8) ===");
    for (const [id, pb] of Object.entries(catalog.playbooks)) {
      console.log(`  ${id.padEnd(26)} ${pb.name} (${pb.file})`);
    }
    console.log("\n=== Archetypes (16) ===");
    for (const a of catalog.archetypes) {
      console.log(`  ${a.id.padEnd(30)} -> ${a.playbook.padEnd(24)} ${a.title}`);
    }
    return;
  }

  const res = recommend(catalog, opts);
  if (opts.json) {
    console.log(JSON.stringify(res, null, 2));
    return;
  }

  console.log(`Archetype : ${res.archetype.id} — ${res.archetype.title}`);
  console.log(`Playbook  : ${res.primaryPlaybook.id} (${res.primaryPlaybook.file})`);
  console.log(`Market    : ${res.market} | Score: ${res.score} | Matched: ${res.matchedKeywords.join(", ") || "fallback"}`);
  console.log("Read First:");
  for (const f of res.readFirst) console.log(`  - ${f}`);
  console.log("Engines (load only these):");
  for (const e of res.engineRefs) console.log(`  - ${e}`);
  console.log(`CLI Hint  : ${res.cliHint}`);
}

const isDirect = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isDirect) main();
