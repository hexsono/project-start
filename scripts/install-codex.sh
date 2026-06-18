#!/bin/sh
set -eu

SCRIPT_DIR=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
REPO_ROOT=$(CDPATH= cd -- "$SCRIPT_DIR/.." && pwd)
CODEX_HOME_DIR="${CODEX_HOME:-$HOME/.codex}"
SKILLS_DIR="$CODEX_HOME_DIR/skills"
SKILLS="project-start multiagent-dev-pm ui-ux-product-polish"
FORCE=0

if [ "${1:-}" = "--force" ]; then
  FORCE=1
fi

TMP_DIR=$(mktemp -d "${TMPDIR:-/tmp}/project-start-install.XXXXXX")
cleanup() {
  rm -rf "$TMP_DIR"
}
trap cleanup EXIT INT TERM

mkdir -p "$SKILLS_DIR"

for skill in $SKILLS; do
  source_dir="$REPO_ROOT/$skill"
  target_dir="$SKILLS_DIR/$skill"

  if [ ! -d "$source_dir" ]; then
    echo "Missing skill folder: $source_dir" >&2
    exit 1
  fi

  if [ -e "$target_dir" ]; then
    if [ "$FORCE" -ne 1 ]; then
      echo "Refusing to overwrite existing install: $target_dir" >&2
      echo "Rerun with --force to replace installed project-start skills." >&2
      exit 1
    fi
    rm -rf "$target_dir"
  fi

  cp -R "$source_dir" "$TMP_DIR/$skill"
  mv "$TMP_DIR/$skill" "$target_dir"
  echo "Installed $skill to $target_dir"
done
