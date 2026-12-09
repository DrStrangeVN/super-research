# Playbook 08 — Multi-Source Deep Research & Executive Proposal Synthesis

Use when Trí asks for an exhaustive deep-dive investigation across many sources culminating in a board-ready synthesis and concrete proposal report.

## Execution Protocol

### Phase 1: Scope & Research Tree (`deep-research-hitl` / `enterprise-deep-research`)
1. Decompose the core question into **4–7 orthogonal sub-questions** covering: Market/Context, Quantitative Evidence, Competitive/Technical Landscape, User/VoC Reality, Economics/Feasibility, and Counter-Evidence.
2. Scaffold the dossier via `super-research-brief --topic "<topic>" --type deep`.

### Phase 2: Multi-Wave Retrieval & Triangulation (`hyperresearch` + `super-crawl`)
- **Wave 1 (Broad Sweep):** Search primary docs, live social/dev threads (`super-crawl`, `last30days-pulse`), and existing benchmarks.
- **Wave 2 (Gap Deepening):** Inspect missing cells in `02-EVIDENCE-LEDGER.json`, follow direct primary citations, and resolve contradictions between sources.
- **Wave 3 (Adversarial Red-Team — `adversarial-research`):** Actively search for disconfirming data, failed precedents, and hidden constraints.

### Phase 3: Decision-First Synthesis & QA Gate (`super-research-verify`)
Compile `05-EXECUTIVE-PROPOSAL.md` using `templates/executive-proposal-report.md`:
1. **Executive Verdict & Top 3 Recommendations** (page 1 — clear choice, no hedging)
2. **Evidence-Backed Analysis** (tables + inline `[VERIFIED]` / `[LIKELY]` / `[GUESS]` tags + direct source URLs)
3. **Ranked Comparison / Scorecard** (from `super-research-score`)
4. **Counter-Evidence, Risks & Kill Criteria**
5. **Concrete Action Roadmap (Next 7 / 30 Days) & Cross-Hub Handoff** (`super-ceo` / `super-dev` / `super-office`)

Before finishing, run `super-research-verify 05-EXECUTIVE-PROPOSAL.md` and fix any QA warning.
