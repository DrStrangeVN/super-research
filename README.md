# super-research

**All-in-One AI Deep Research, Niche Discovery, Idea Validation & Executive Proposal Hub (`22 Skill Engines · 15 Tracked Runtimes · 8 Research Playbooks · 16 Archetypes · 3 Templates · 4 Deterministic Research CLIs`).**

`super-research` is **Hub #13** in Trí's `super-*` AI operating suite (`super-os`). It sits between **`super-crawl`** (zero-login 26-platform live data extraction) and **`super-ceo` / `super-dev` / `super-office`** (execution, product build, and polished deliverables), specializing in:
- **Multi-Wave Deep Research & Adversarial Verification** (evidence ledgers, Graph of Thoughts, red-team counter-evidence, persistent research wikis)
- **30-Day Trend & Social Signal Mining** (Reddit, X, YouTube, TikTok, HN, Polymarket, public opinion analysis)
- **Niche Discovery & Hard Idea Validation** (SaaS, macOS/iOS apps, YouTube, E-commerce/1688/TikTok Shop, AJTBD, automated `GO / NARROW / PIVOT / KILL` gates)
- **VoC Pain-Point Mining & Competitor Teardowns** (1–3 star review mining, verbatim quotes, feature gap & pricing ladders)
- **Consulting-Grade Market, Industry & Equity Research** (bottom-up TAM/SAM/SOM, Five Forces, industry value-chain maps, 9-chapter company deep dives)
- **Executive Proposal Synthesis** (decision-first synthesis reports with verified citations and strict anti-hallucination QA)

## Quick Install

```bash
git clone https://github.com/DrStrangeVN/super-research.git ~/Projects/super-research
cd ~/Projects/super-research
bash scripts/install.sh
```

## 7 Research CLI Commands (`~/.local/bin`)

- **`super-research-recommend`** — deterministic VN/EN query router returning 1 of **8 Playbooks**, **16 Archetypes**, and exact 2–3 upstream engine files (zero context bloat).
- **`super-research-brief`** — scaffolds a ready-to-run **6-file Research Dossier** (`00-SCOPE-HYPOTHESIS.md`, executable `01-COLLECT-COMMANDS.sh` calling `super-crawl`, `02-EVIDENCE-LEDGER.json`, `03-COMPETITOR-MATRIX.md`, `04-NICHE-SCORECARD.json`, `05-EXECUTIVE-PROPOSAL.md`).
- **`super-research-score`** — deterministic weighted Idea/Niche Scorecard (Pain 25%, WTP 20%, Competition Gap 20%, Distribution 15%, Speed-to-MVP 10%, Defensibility 10%) with automatic **Kill Switch** (`Pain < 60` or `WTP < 50` -> forced `KILL` / `PIVOT`), multi-niche `--compare`, and bottom-up `tam` calculator.
- **`super-research-verify`** — automated QA gate auditing a Markdown research report for citation count, `[VERIFIED]` / `[LIKELY]` / `[GUESS]` coverage, primary-source links, and counter-evidence / risk sections.
- **`super-research-doctor`** · **`super-research-sync`** · **`super-research-update`**

## Quick Examples

```bash
# Route any Vietnamese/English research question deterministically
super-research-recommend --query "tìm ngách micro-saas cho seller TikTok Shop VN và đánh giá đối thủ"

# Scaffold a full 6-file research dossier with runnable super-crawl scripts
super-research-brief --topic "AI Invoice & Profit Tracker cho seller TikTok Shop VN" --type niche --market vn

# Score an idea with automatic Kill Switch (Pain < 60 or WTP < 50 -> KILL/PIVOT)
super-research-score idea --name "TikTok Profit Guard" --pain 82 --wtp 75 --gap 70 --dist 80 --speed 85 --moat 60

# Bottom-up TAM / SAM / SOM math
super-research-score tam --accounts 120000 --arpu 350000 --sam-pct 25 --som-pct 5 --currency VND

# Verify citation discipline & counter-evidence before handing off a report
super-research-verify path/to/05-EXECUTIVE-PROPOSAL.md
```
