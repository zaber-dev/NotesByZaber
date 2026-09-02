#!/usr/bin/env bash
# Pulls src/content/{articles,timeline,site.json,now.json,about.md} from the
# `content` branch into the local working tree. Content lives in its own
# branch (see CONTRIBUTING.md) so it can be published independently of the
# engine code — this script (and the CI step in .github/workflows/deploy.yml)
# is what stitches the two back together for a build.
set -euo pipefail

cd "$(dirname "${BASH_SOURCE[0]}")/.."

REMOTE="${CONTENT_REMOTE:-origin}"
BRANCH="content"

echo "Fetching '$BRANCH' from '$REMOTE'..."
if ! git fetch "$REMOTE" "$BRANCH" 2>/dev/null; then
  echo "warning: couldn't fetch '$REMOTE/$BRANCH' — has the content branch been pushed yet?"
  echo "         Leaving src/content/{articles,timeline} as-is."
  exit 0
fi

WORKTREE_DIR="$(mktemp -d)"
trap 'git worktree remove --force "$WORKTREE_DIR" >/dev/null 2>&1 || rm -rf "$WORKTREE_DIR"' EXIT

git worktree add --detach --force "$WORKTREE_DIR" "$REMOTE/$BRANCH" >/dev/null

rm -rf src/content/articles src/content/timeline
mkdir -p src/content

cp -r "$WORKTREE_DIR/articles" src/content/articles
cp -r "$WORKTREE_DIR/timeline" src/content/timeline
cp "$WORKTREE_DIR/site.json" src/content/site.json
cp "$WORKTREE_DIR/now.json" src/content/now.json
cp "$WORKTREE_DIR/about.md" src/content/about.md

echo "Synced $(find src/content/articles -name '*.md' | wc -l | tr -d ' ') article(s), timeline.json, site.json, now.json, and about.md from '$REMOTE/$BRANCH'."
