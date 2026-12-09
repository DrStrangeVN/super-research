# Weighted Niche / Idea Scorecard Template (`04-NICHE-SCORECARD`)

Compute scores deterministically with `super-research-score idea` or `super-research-score compare`.

## Scoring Rubric (0–100 per dimension)

| Dimension | Weight | 80–100 (Strong) | 50–79 (Moderate) | 0–49 (Weak / Red Flag) |
|---|---:|---|---|---|
| **Pain Severity** | 25% | Frequent, costly, hair-on-fire problem | Annoying but tolerable workaround | Nice-to-have vitamin (**<60 = KILL SWITCH**) |
| **Willingness to Pay (WTP)** | 20% | Buyers already pay incumbents/agencies | Some paid tools exist, price sensitive | Expects free (**<50 = KILL SWITCH**) |
| **Competition Gap** | 20% | Slow/bloated incumbents, 2–3★ reviews | Crowded but clear vertical/VN wedge | Dominant free native OS/BigTech solution |
| **Distribution Fit** | 15% | Reachable via organic/community/existing list | Paid ads work with healthy LTV:CAC | Pure cold outreach or unscalable sales |
| **Speed to MVP** | 10% | Shippable in 7–14 days solo | 3–6 weeks build | Heavy infra, multi-sided marketplace, or licensing |
| **Defensibility / Moat** | 10% | Workflow lock-in, proprietary data/local edge | Brand + niche specialization | 1-prompt AI wrapper easily cloned in a weekend |

## Verdict Thresholds
- **KILL SWITCH:** `Pain < 60` OR `WTP < 50` → Forced **`KILL`** (if weighted `< 65`) or **`PIVOT`** (if weighted `>= 65`)
- **`>= 78`:** `GO` — ship tightest 14-day MVP / validation sprint
- **`65–77`:** `NARROW` — sharpen ICP or wedge before writing code
- **`50–64`:** `PIVOT` — keep audience or asset, change core offer
- **`< 50`:** `KILL` — drop immediately
