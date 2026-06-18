#!/bin/sh
set -eu

SCRIPT_DIR=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
REPO_ROOT=$(CDPATH= cd -- "$SCRIPT_DIR/.." && pwd)
SOURCE_DIR="$REPO_ROOT/project-start"
CODEX_HOME_DIR="${CODEX_HOME:-$HOME/.codex}"
SKILLS_DIR="$CODEX_HOME_DIR/skills"
TARGET_DIR="$SKILLS_DIR/project-start"

if [ ! -d "$SOURCE_DIR" ]; then
  echo "Missing skill folder: $SOURCE_DIR" >&2
  exit 1
fi

if [ -e "$TARGET_DIR" ]; then
  echo "Refusing to overwrite existing install: $TARGET_DIR" >&2
  echo "Remove it first, then rerun this script." >&2
  exit 1
fi

TMP_DIR=$(mktemp -d "${TMPDIR:-/tmp}/project-start-install.XXXXXX")
cleanup() {
  rm -rf "$TMP_DIR"
}
trap cleanup EXIT INT TERM

mkdir -p "$SKILLS_DIR"
cp -R "$SOURCE_DIR" "$TMP_DIR/project-start"
mv "$TMP_DIR/project-start" "$TARGET_DIR"

echo "Installed project-start skill to $TARGET_DIR"
