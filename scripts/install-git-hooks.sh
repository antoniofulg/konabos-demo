#!/bin/sh
# Install repo git hooks safely (idempotent; skips non-git tarballs and preserves custom hooks).
set -eu

if ! git rev-parse --git-dir >/dev/null 2>&1; then
	exit 0
fi

if git config --get core.hooksPath >/dev/null 2>&1; then
	echo "Custom core.hooksPath detected; skipping automatic hook installation."
	exit 0
fi

for name in pre-commit pre-push; do
	hook=$(git rev-parse --git-path "hooks/$name")
	if [ -e "$hook" ] || [ -L "$hook" ]; then
		if ! cmp -s "scripts/git-hooks/$name" "$hook"; then
			echo "Existing $name hook preserved at $hook."
		fi
		continue
	fi
	mkdir -p "$(dirname "$hook")"
	(set -C; cat "scripts/git-hooks/$name" >"$hook")
	chmod +x "$hook"
	echo "Installed git hook: $name"
done
