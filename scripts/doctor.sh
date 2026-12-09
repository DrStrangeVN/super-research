#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"

if command -v python3 >/dev/null 2>&1; then
  REAL_HOME="$(python3 -c 'import pwd,os; print(pwd.getpwuid(os.getuid()).pw_dir)')"
else
  REAL_HOME="$HOME"
fi

export PATH="$REAL_HOME/.local/bin:$PATH"

ERRORS=0

check_link() {
  local label="$1"
  local p="$2"
  if [ -L "$p" ] && [ -f "$p/SKILL.md" ]; then
    echo "[OK]      $label: $p -> $(readlink "$p")"
  else
    echo "[MISSING] $label: $p"
    ERRORS=$((ERRORS + 1))
  fi
}

echo "=== super-research Skill Links ==="
check_link "Universal (.agents)" "$REAL_HOME/.agents/skills/super-research"
check_link "Antigravity/Gemini" "$REAL_HOME/.gemini/config/skills/super-research"
check_link "Claude Code" "$REAL_HOME/.claude/skills/super-research"
if [ -d "$REAL_HOME/.codex" ]; then
  check_link "Codex" "$REAL_HOME/.codex/skills/super-research"
fi
if [ "$HOME" != "$REAL_HOME" ] && [ -d "$HOME/.gemini/config/skills" ]; then
  check_link "Active profile" "$HOME/.gemini/config/skills/super-research"
fi

echo ""
echo "=== Companions, 8 Playbooks & 3 Research Templates ==="
for rel in \
  "recommender/SKILL.md" \
  "recommender/catalog.json" \
  "playbooks/INDEX.md" \
  "playbooks/01-niche-discovery.md" \
  "playbooks/02-idea-stress-test.md" \
  "playbooks/03-competitor-teardown.md" \
  "playbooks/04-voc-pain-mining.md" \
  "playbooks/05-market-sizing-report.md" \
  "playbooks/06-trend-radar-30d.md" \
  "playbooks/07-vn-niche-playbook.md" \
  "playbooks/08-deep-synthesis-proposal.md" \
  "templates/INDEX.md" \
  "templates/evidence-ledger.md" \
  "templates/niche-scorecard.md" \
  "templates/executive-proposal-report.md"; do
  if [ -f "$REPO_DIR/skills/super-research/companions/$rel" ]; then
    echo "[OK]      companions/$rel"
  else
    echo "[MISSING] companions/$rel"
    ERRORS=$((ERRORS + 1))
  fi
done

echo ""
echo "=== Vendored Engines (sources.lock.json) ==="
if [ -f "$REPO_DIR/sources.lock.json" ]; then
  node -e '
    const fs = require("fs");
    const path = require("path");
    const root = process.argv[1];
    const lock = JSON.parse(fs.readFileSync(path.join(root, "sources.lock.json"), "utf8"));
    for (const [name, info] of Object.entries(lock.engines || {})) {
      const entry = path.join(root, "skills/super-research/engines", name, info.entrySkill);
      const ok = fs.existsSync(entry);
      const rev = info.sha ? info.sha.slice(0, 10) : (info.version || "?");
      console.log(`${ok ? "[OK]     " : "[MISSING]"} ${name.padEnd(28)} rev=${rev} files=${info.fileCount}`);
      if (!ok) process.exitCode = 1;
    }
  ' "$REPO_DIR" || ERRORS=$((ERRORS + 1))
else
  echo "[MISSING] sources.lock.json"
  ERRORS=$((ERRORS + 1))
fi

echo ""
echo "=== Recommender, Brief, Score & Verify Self-Tests ==="
if node "$REPO_DIR/scripts/recommend.mjs" --self-test && \
   node "$REPO_DIR/scripts/brief.mjs" --self-test && \
   node "$REPO_DIR/scripts/score.mjs" --self-test && \
   node "$REPO_DIR/scripts/verify.mjs" --self-test; then
  :
else
  ERRORS=$((ERRORS + 1))
fi

echo ""
echo "=== Sibling super-* Suite & Local Tools ==="
check_cmd() {
  local level="$1"
  local cmd="$2"
  local note="$3"
  if command -v "$cmd" >/dev/null 2>&1; then
    echo "[OK]      $cmd ($(command -v "$cmd"))"
  else
    echo "[$level] $cmd missing ($note)"
  fi
}

check_cmd "WARN   " node "sync & super-research-* CLIs"
check_cmd "WARN   " git "upstream engine sync"
check_cmd "INFO   " super-crawl "Live zero-login 26-platform data extraction"
check_cmd "INFO   " super-ceo-recommend "GTM, pricing, unit econ & growth execution"
check_cmd "INFO   " super-office-recommend "Word, Excel & Slide report export"
check_cmd "INFO   " super-dev-recommend "MVP architecture & build handoff"

if [ "$ERRORS" -gt 0 ]; then
  echo ""
  echo "Doctor finished with $ERRORS error(s)."
  exit 1
fi
echo ""
echo "Doctor finished cleanly."
