---
name: super-research
description: Unified Deep Research, Niche Discovery, Idea Validation, VoC Pain-Point Mining, Competitor Teardown, Market/Industry Sizing, 30-Day Trend Radar & Executive Proposal Hub (22 upstream engines, 15 tracked runtimes, 8 playbooks, deterministic scoring with Kill Switch, dossier scaffolder, and citation verification gate).
---

# super-research

One evidence-first research & discovery command center covering **Multi-Wave Deep Research**, **30-Day Social & Trend Radar**, **Niche Discovery** (SaaS, App, YouTube, E-commerce/1688/TikTok Shop), **Idea Stress-Test with Hard Kill Switch (`GO / NARROW / PIVOT / KILL`)**, **VoC Pain-Point Mining**, **Competitor Teardowns**, **Market/Industry/Equity Sizing**, and **Executive Proposal Reports**. Never load all 22 engines at once, never edit `engines/`, and always enforce `overrides/preferences.md`.

`<super-research-dir>` is the directory containing this `SKILL.md`. Resolve all relative paths from `<super-research-dir>`.

## Rule 0 — Route First, Collect Live, Score Hard, Verify Before Shipping

1. Read `overrides/preferences.md` first (evidence-first, `[VERIFIED]` / `[LIKELY]` / `[GUESS]` tagging, mandatory counter-evidence, zero fabricated numbers).
2. Run deterministic routing to pick the exact playbook and 2–3 upstream engine files:
   ```bash
   super-research-recommend --query "<ask>" --market <vn|global|auto>
   ```
3. For any multi-source investigation, scaffold a structured 6-file dossier and run live extraction via **`super-crawl`** before synthesizing:
   ```bash
   super-research-brief --topic "<topic>" --type <niche|idea|competitor|market|trend|deep> --market <vn|global>
   ```
4. Score every idea or niche mathematically with `super-research-score` (auto Kill Switch if `Pain < 60` or `WTP < 50`), and audit the final proposal with `super-research-verify <report.md>` before delivering.

## 6-Lane Research Routing (`engines/` & `companions/`)

| Lane | Scope & Intent | Primary Playbook & Entry Engines | Output |
|---|---|---|---|
| **1: Deep Research & Red-Team** | Multi-wave synthesis, persistent wiki, Graph of Thoughts, adversarial check | `playbooks/08-deep-synthesis-proposal.md` · `engines/hyperresearch/deep-research/SKILL.md` · `engines/deep-research-hitl/INDEX.md` · `engines/enterprise-deep-research/SKILL.md` · `engines/adversarial-research/SKILL.md` | Cited executive proposal + evidence ledger |
| **2: 30-Day Trend & Social Pulse** | Reddit, X, TikTok, YouTube, HN, Polymarket & public opinion shifts | `playbooks/06-trend-radar-30d.md` · `engines/last30days-pulse/last30days/SKILL.md` · `engines/x-deep-research/SKILL.md` · `engines/bettafish-opinion/SKILL.md` | Ranked 30-day signal radar + timing window |
| **3: Niche Discovery & Idea Validation** | Profitable niches (SaaS/App/YT/Ecom/1688/TikTok Shop), AJTBD & VC stress-test | `playbooks/01-niche-discovery.md` · `playbooks/02-idea-stress-test.md` · `engines/idea-validation-vc/INDEX.md` · `engines/startup-validation/INDEX.md` · `engines/startup-ideation-kit/INDEX.md` · `engines/youtube-niche-research/INDEX.md` · `engines/ecommerce-niche-pack/INDEX.md` | Multi-niche scorecard + `GO/NARROW/PIVOT/KILL` |
| **4: VoC & Product Discovery** | Verbatim pain quotes, 1–3 star reviews, hidden UX/domain edge cases | `playbooks/04-voc-pain-mining.md` · `engines/user-research-voc/SKILL.md` · `engines/domain-product-research/SKILL.md` · `engines/product-discovery-ops/INDEX.md` · `engines/ajtbd-next-move/INDEX.md` | Pain-point cluster bank + JTBD opportunities |
| **5: Market, Industry & Equity** | Bottom-up TAM/SAM/SOM, competitor matrix, industry chain, 9-chapter company deep dive | `playbooks/03-competitor-teardown.md` · `playbooks/05-market-sizing-report.md` · `engines/disciplined-market-analyst/INDEX.md` · `engines/industry-research-pack/INDEX.md` · `engines/equity-deep-dive/SKILL.md` · `engines/marketing-research-models/SKILL.md` | Consulting-grade sizing, teardown & valuation |
| **6: VN Niche & Multi-Doc Synthesis** | Vietnam market (TikTok Shop, Shopee, Zalo, App VN) & NotebookLM synthesis | `playbooks/07-vn-niche-playbook.md` · `engines/notebooklm-synthesis/SKILL.md` · `engines/analytical-deep-research/SKILL.en.md` | Localized VN opportunity + multi-doc synthesis |

## Cross-Hub Execution Chains (`super-*`)

- **`super-crawl`** → live zero-login extraction (TikTok comments, X threads, Reddit/HN, GitHub, app/site maps) feeding raw evidence into `02-EVIDENCE-LEDGER.json`
- **`super-ceo`** → turns a `GO`-validated niche/idea into pricing tiers, unit economics (`super-ceo-calc`), GTM plan & 30-day launch sprint
- **`super-dev`** → turns validated MVP scope & feature gaps into working product architecture and code
- **`super-office`** → exports finalized research proposals into `.docx` reports, `.xlsx` scoring/TAM sheets, or minimalist `.pptx` pitch decks

## Research CLI Suite (`~/.local/bin`)

- Route playbook & engines: `super-research-recommend --query "..."` (`--list` · `--json`)
- Scaffold 6-file research dossier: `super-research-brief --topic "..." --type niche|idea|competitor|market|trend|deep --market vn|global`
- Score ideas/niches + Kill Switch + bottom-up TAM: `super-research-score idea|compare|tam ...`
- Audit citations, confidence tags & counter-evidence: `super-research-verify <report.md>`
- Health check / sync / update: `super-research-doctor` · `super-research-sync --validate` · `super-research-update --sync`
