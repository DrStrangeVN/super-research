# Playbook 03 — Multi-Wave Competitor & Feature-Gap Teardown

Use when Trí wants to dissect direct/indirect competitors, reverse-engineer pricing psychology, and uncover exploitable feature or UX gaps.

## Execution Protocol

### Wave 1: Landscape Mapping (5–8 Direct + 2–3 Manual Alternatives)
- Identify top direct competitors AND the "do-nothing / Excel / manual agency" substitute.
- Extract live positioning, feature sets, pricing tiers, free/trial mechanics, and platform limits via `super-crawl fetch/map` (check `/pricing`, `/changelog`, `/llms.txt`, docs).

### Wave 2: 1–3 Star Sentiment & Churn Mining
- Ignore 5-star fluff; mine **2-star and 3-star reviews** (buyers who paid, tried seriously, and hit concrete friction) across App Store, G2, Capterra, Trustpilot, Reddit, Shopee/TikTok Shop, and GitHub Issues.
- Cluster complaints by frequency into:
  1. **Missing Core Workflows** (features users bolt on with Zapier/Excel)
  2. **Pricing / Lock-In Friction** (paywalled essentials, seat tax, surprise renewals)
  3. **UX / Speed / Localization Debt** (slow Electron bloat, no VN support, weak mobile/macOS native feel)

### Wave 3: Feature Parity, Pricing Ladder & Attack Wedge
Build a **Competitor Comparison Matrix** with `[VERIFIED]` citations per cell:
- Feature parity table (Table Stakes vs. Differentiators vs. Unmet Gaps)
- Pricing ladder (Free / Entry / Pro / Team + value metric)
- **Attack Wedge:** Pick the single sharpest differentiation angle (`2x faster native UX`, `50% lower flat pricing`, `VN-localized workflow`, or `verticalized automation`) and pair with `super-rea` if binary/API inspection is needed.
