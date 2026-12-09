# Playbook 02 — Idea Stress-Test & Hard Kill Switch

Use when Trí has a concrete product, startup, or feature idea and wants an unforgiving evidence-backed `GO / NARROW / PIVOT / KILL` verdict before spending build time.

## Execution Protocol

### Phase 1: Decompose the Thesis into Falsifiable Claims
Break the idea into 5 testable statements:
1. **Target ICP & Trigger Event:** Who hits this problem, and what exact event forces them to search for a fix?
2. **Current Workaround Cost:** What are they paying today (in money, hours/week, or revenue leakage)?
3. **Why Now / Wedge:** Why didn't an incumbent solve this cleanly already?
4. **Acquisition Channel:** How do the first 50 paying users discover this without $50k ad spend?
5. **Unit Economics Floor:** Target ARPU, gross margin, and payback ceiling.

### Phase 2: Adversarial Evidence Gathering
Run two opposite search passes:
- **Steelman Pass:** Find real buyers actively complaining, paying for clunky workarounds, or asking for alternatives (`super-crawl`, `last30days-pulse`).
- **Red-Team / Destruction Pass (`adversarial-research`):** Actively hunt for dead startups that tried this exact idea, free open-source/native OS alternatives (Apple/Google/OpenAI platform risk), distribution bottlenecks, and hidden compliance/API risks.

### Phase 3: Deterministic Kill Switch (`super-research-score idea`)
Run `super-research-score idea --name "<idea>" --pain <0-100> --wtp <0-100> --gap <0-100> --dist <0-100> --speed <0-100> --moat <0-100>`:
- **Hard Kill Switch:** `Pain < 60` OR `WTP < 50` -> automatic **`KILL`** or **`PIVOT`** (never override with optimism).
- `>= 78` (no kill switch) -> **`GO`** (scope tightest 14-day MVP).
- `65–77` (no kill switch) -> **`NARROW`** (tighten ICP or sharpen wedge before building).
- `50–64` -> **`PIVOT`** (keep audience or tech, replace core value prop).
- `< 50` -> **`KILL`** (archive learnings, move to next candidate).

### Phase 4: 7-Day Cheapest Validation Experiment (RAT)
Define the **Riskiest Assumption Test** (pre-order landing page, concierge manual service, 10 targeted DMs/interviews, or fake-door checkout) with an explicit pass/fail threshold (`e.g., >= 5 paid pre-orders or >= 30% positive reply rate`).
