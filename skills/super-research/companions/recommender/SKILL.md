---
name: super-research-recommender
description: Deterministic query router matching Vietnamese/English research asks to 1 of 8 playbooks, 16 archetypes, and 2–3 exact upstream engine skills inside super-research.
---

# super-research Recommender

Run:
```bash
super-research-recommend --query "<raw request>" [--market vn|global|auto] [--json]
```

Use the returned `readFirst` and `engineRefs` exclusively — never bulk-load all 22 upstream engines.
