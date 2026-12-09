# Playbook 05 — Consulting-Grade Market Sizing, Industry & Equity Research

Use when Trí needs bottom-up TAM/SAM/SOM sizing, industry value-chain analysis, strategic frameworks (Five Forces, PESTLE), or institutional company/equity deep dives.

## Execution Protocol

### Phase 1: Primary-Source Grounding (`disciplined-market-analyst`)
- Ban unverified "Grand View Research says $XX billion by 2030" top-down filler unless verified against primary filings, government statistics, platform seller counts, or public company earnings.
- Document every input in `02-EVIDENCE-LEDGER.json` with Source Tier:
  - **Tier A:** Official filings (10-K, S-1, GSO Vietnam, official platform reports), live pricing/API counts
  - **Tier B:** Credible industry benchmarks, analyst decks, reputable trade press
  - **Tier C:** Community estimates, forum polls (must be tagged `[LIKELY]` or `[GUESS]`)

### Phase 2: Deterministic Bottom-Up TAM / SAM / SOM (`super-research-score tam`)
Always calculate bottom-up math explicitly:
- `TAM = Total Target Accounts × Annual ARPU`
- `SAM = TAM × Serviceable Segment %` (geography, language, platform fit)
- `SOM = SAM × Realistic 12–24m Capture %` (grounded in channel capacity)
Run `super-research-score tam` so numbers are exact and reproducible.

### Phase 3: Industry Chain & Competitive Structure (`industry-research-pack` / `equity-deep-dive`)
- Map the **Upstream -> Midstream -> Downstream value chain** and identify where margin pools actually sit.
- Evaluate structural drivers, regulatory headwinds, and moat durability (switching costs, network effects, scale economies, counter-positioning).
- For single-company/stock deep dives, invoke `engines/equity-deep-dive/SKILL.md` for 9-chapter analysis and scripted DCF/EPV/EVA valuation.
