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
tree=$(GIT_INDEX_FILE=.git/deploy-index sh -c 'rm -f .git/deploy-index; git --work-tree=dist add -A -f . && git write-tree')
rm -f .git/deploy-index
commit=$(git commit-tree "$tree" -m "Publish $(git rev-parse --short HEAD)")
git push -f origin "$commit:refs/heads/gh-pages"
