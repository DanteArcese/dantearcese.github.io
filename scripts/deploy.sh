#!/bin/sh
# Builds main and publishes the result on the gh-pages branch, which GitHub Pages serves.
set -e
cd "$(dirname "$0")/.."
[ "$(git branch --show-current)" = main ] || { echo "Switch to main first: only main is published." >&2; exit 1; }
[ -z "$(git status --porcelain)" ] || { echo "Commit your changes first." >&2; exit 1; }
git push origin main
rm -rf dist
npm run build
touch dist/.nojekyll
index="$PWD/.git/deploy-index"
rm -f "$index"
GIT_INDEX_FILE="$index" git --git-dir="$PWD/.git" --work-tree="$PWD/dist" add -A -f "$PWD/dist"
tree=$(GIT_INDEX_FILE="$index" git write-tree)
rm -f "$index"
commit=$(git commit-tree "$tree" -m "Publish $(git rev-parse --short HEAD)")
git push -f origin "$commit:refs/heads/gh-pages"
