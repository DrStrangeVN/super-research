#!/usr/bin/env node
// language: JavaScript (ESM), file: scripts/score.mjs, runtime: Node.js 20+
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const WEIGHTS = {
  pain: 0.25,
  wtp: 0.20,
  gap: 0.20,
  dist: 0.15,
  speed: 0.10,
  moat: 0.10,
};

function clampScore(v, name) {
  const n = Number(v);
  if (!Number.isFinite(n) || n < 0 || n > 100) {
    throw new Error(`Invalid ${name} score "${v}": must be a number in 0..100`);
  }
  return n;
}

export function evaluateCandidate(c) {
  const pain = clampScore(c.pain, "pain");
  const wtp = clampScore(c.wtp, "wtp");
  const gap = clampScore(c.gap, "gap");
  const dist = clampScore(c.dist, "dist");
  const speed = clampScore(c.speed, "speed");
  const moat = clampScore(c.moat, "moat");

  const weighted = Number(
    (
      pain * WEIGHTS.pain +
      wtp * WEIGHTS.wtp +
      gap * WEIGHTS.gap +
      dist * WEIGHTS.dist +
      speed * WEIGHTS.speed +
      moat * WEIGHTS.moat
    ).toFixed(2)
  );

  const killReasons = [];
  if (pain < 60) killReasons.push(`Pain Severity (${pain}) < 60 threshold`);
  if (wtp < 50) killReasons.push(`Willingness-to-Pay (${wtp}) < 50 threshold`);

  let verdict = "KILL";
  if (killReasons.length > 0) {
    verdict = weighted >= 65 ? "PIVOT" : "KILL";
  } else if (weighted >= 78) {
    verdict = "GO";
  } else if (weighted >= 65) {
    verdict = "NARROW";
  } else if (weighted >= 50) {
    verdict = "PIVOT";
  } else {
    verdict = "KILL";
  }

  return {
    name: c.name || "Unnamed Candidate",
    scores: { pain, wtp, gap, dist, speed, moat },
    weightedScore: weighted,
    killSwitchTriggered: killReasons.length > 0,
    killReasons,
    verdict,
  };
}

export function computeTam(opts) {
  const accounts = Number(opts.accounts);
  const arpu = Number(opts.arpu);
  const samPct = Number(opts.samPct ?? 25);
  const somPct = Number(opts.somPct ?? 5);
  const currency = (opts.currency || "USD").toUpperCase();

  if (!Number.isFinite(accounts) || accounts <= 0) throw new Error("--accounts must be > 0");
  if (!Number.isFinite(arpu) || arpu <= 0) throw new Error("--arpu must be > 0");
  if (!Number.isFinite(samPct) || samPct <= 0 || samPct > 100) throw new Error("--sam-pct must be in (0, 100]");
  if (!Number.isFinite(somPct) || somPct <= 0 || somPct > 100) throw new Error("--som-pct must be in (0, 100]");

  const tam = Math.round(accounts * arpu);
  const samAccounts = Math.round(accounts * (samPct / 100));
  const sam = Math.round(tam * (samPct / 100));
  const somAccounts = Math.round(samAccounts * (somPct / 100));
  const som = Math.round(sam * (somPct / 100));

  return {
    currency,
    inputs: { accounts, annualArpu: arpu, samPct, somPct },
    tam: { accounts, revenue: tam },
    sam: { accounts: samAccounts, revenue: sam },
    som: { accounts: somAccounts, revenue: som },
  };
}

function fmtMoney(n, cur) {
  return `${n.toLocaleString("en-US")} ${cur}`;
}

function parseFlags(argv) {
  const out = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith("--")) {
      const k = a.slice(2);
      const next = argv[i + 1];
      if (!next || next.startsWith("--")) {
        out[k] = true;
      } else {
        out[k] = next;
        i++;
      }
    } else if (!out._pos) {
      out._pos = a;
    }
  }
  return out;
}

function runSelfTest() {
  const go = evaluateCandidate({ name: "Strong Niche", pain: 85, wtp: 80, gap: 78, dist: 80, speed: 85, moat: 70 });
  if (go.verdict !== "GO" || go.killSwitchTriggered) throw new Error(`Expected GO, got ${go.verdict}`);

  const killed = evaluateCandidate({ name: "Vitamin Idea", pain: 45, wtp: 80, gap: 90, dist: 90, speed: 90, moat: 90 });
  if (!killed.killSwitchTriggered || killed.verdict !== "PIVOT") {
    throw new Error(`Expected Kill Switch PIVOT, got ${killed.verdict}`);
  }

  const dead = evaluateCandidate({ name: "Freebie Trap", pain: 40, wtp: 30, gap: 50, dist: 50, speed: 70, moat: 30 });
  if (!dead.killSwitchTriggered || dead.verdict !== "KILL") {
    throw new Error(`Expected Kill Switch KILL, got ${dead.verdict}`);
  }

  const tam = computeTam({ accounts: 100000, arpu: 1200000, samPct: 20, somPct: 5, currency: "VND" });
  if (tam.som.accounts !== 1000 || tam.som.revenue !== 1200000000) {
    throw new Error(`Unexpected TAM math: ${JSON.stringify(tam)}`);
  }

  console.log("super-research-score self-test passed: GO, Kill-Switch PIVOT/KILL & bottom-up TAM verified.");
}

function main() {
  const args = process.argv.slice(2);
  if (args.includes("--self-test")) {
    runSelfTest();
    return;
  }
  const cmd = args[0];
  if (!cmd || cmd === "--help" || cmd === "-h") {
    console.log(`Usage:
  super-research-score idea --name "<name>" --pain <0-100> --wtp <0-100> --gap <0-100> --dist <0-100> --speed <0-100> --moat <0-100> [--json]
  super-research-score compare <04-NICHE-SCORECARD.json> [--json]
  super-research-score tam --accounts <N> --arpu <annual> [--sam-pct 25] [--som-pct 5] [--currency VND|USD] [--json]
  super-research-score --self-test`);
    return;
  }

  const flags = parseFlags(args.slice(1));

  if (cmd === "idea") {
    const res = evaluateCandidate({
      name: flags.name || "Idea",
      pain: flags.pain,
      wtp: flags.wtp,
      gap: flags.gap,
      dist: flags.dist,
      speed: flags.speed,
      moat: flags.moat,
    });
    if (flags.json) {
      console.log(JSON.stringify(res, null, 2));
    } else {
      console.log(`Candidate : ${res.name}`);
      console.log(`Score     : ${res.weightedScore} / 100`);
      console.log(`Verdict   : ${res.verdict}${res.killSwitchTriggered ? " [KILL SWITCH TRIGGERED]" : ""}`);
      if (res.killReasons.length) console.log(`Reasons   : ${res.killReasons.join("; ")}`);
      console.log(`Breakdown : Pain=${res.scores.pain}(25%) WTP=${res.scores.wtp}(20%) Gap=${res.scores.gap}(20%) Dist=${res.scores.dist}(15%) Speed=${res.scores.speed}(10%) Moat=${res.scores.moat}(10%)`);
    }
    return;
  }

  if (cmd === "compare") {
    const file = flags._pos || flags.file;
    if (!file || !fs.existsSync(file)) {
      console.error("Error: provide a valid JSON scorecard path.");
      process.exit(1);
    }
    const raw = JSON.parse(fs.readFileSync(file, "utf8"));
    const list = Array.isArray(raw) ? raw : raw.candidates || [];
    const ranked = list.map(evaluateCandidate).sort((a, b) => b.weightedScore - a.weightedScore);
    if (flags.json) {
      console.log(JSON.stringify({ ranked }, null, 2));
    } else {
      console.log("| Rank | Candidate | Score | Verdict | Pain | WTP | Gap | Dist | Kill Switch |");
      console.log("|---:|---|---:|---|---:|---:|---:|---:|---|");
      ranked.forEach((r, idx) => {
        console.log(`| ${idx + 1} | ${r.name} | ${r.weightedScore} | **${r.verdict}** | ${r.scores.pain} | ${r.scores.wtp} | ${r.scores.gap} | ${r.scores.dist} | ${r.killSwitchTriggered ? r.killReasons.join("; ") : "clear"} |`);
      });
    }
    return;
  }

  if (cmd === "tam") {
    const res = computeTam({
      accounts: flags.accounts,
      arpu: flags.arpu,
      samPct: flags["sam-pct"],
      somPct: flags["som-pct"],
      currency: flags.currency,
    });
    if (flags.json) {
      console.log(JSON.stringify(res, null, 2));
    } else {
      console.log(`Bottom-Up Market Sizing (${res.currency}) [LIKELY]`);
      console.log(`  TAM : ${fmtMoney(res.tam.revenue, res.currency)} (${res.tam.accounts.toLocaleString("en-US")} accounts x ${fmtMoney(res.inputs.annualArpu, res.currency)}/yr)`);
      console.log(`  SAM : ${fmtMoney(res.sam.revenue, res.currency)} (${res.inputs.samPct}% -> ${res.sam.accounts.toLocaleString("en-US")} accounts)`);
      console.log(`  SOM : ${fmtMoney(res.som.revenue, res.currency)} (${res.inputs.somPct}% of SAM -> ${res.som.accounts.toLocaleString("en-US")} paying accounts)`);
    }
    return;
  }

  console.error(`Unknown command: ${cmd}`);
  process.exit(1);
}

const isDirect = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isDirect) main();
