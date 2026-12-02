#!/bin/sh
# Rewrite commits in RANGE (A..B) so author and committer are Jai and
# Co-authored-by trailers are gone. The tip tree is unchanged.
# Prints the new tip SHA, or nothing if every commit is already correct.
set -eu
range=${1:?range A..B}
old_tip=${range##*..}
old_tree=$(git rev-parse "$old_tip^{tree}")

needs=0
for sha in $(git rev-list --reverse "$range"); do
  an=$(git show -s --format='%an <%ae>' "$sha")
  cn=$(git show -s --format='%cn <%ce>' "$sha")
  if [ "$an" != "jai ghai <jaighai8@gmail.com>" ] || [ "$cn" != "jai ghai <jaighai8@gmail.com>" ]; then
    needs=1
    break
  fi
  if git show -s --format='%B' "$sha" | grep -qi '^Co-authored-by:'; then
    needs=1
    break
  fi
done
if [ "$needs" -eq 0 ]; then
  exit 0
fi

git rev-list --reverse "$range" | while read -r sha; do
  echo "$sha"
done > /tmp/pb-reauthor-list.txt

parent_base=${range%%..*}
export PB_REAUTHOR_BASE="$parent_base"
python3 - << 'PY'
import os, subprocess
base = os.environ["PB_REAUTHOR_BASE"]
env = os.environ.copy()
env.update({
    "GIT_AUTHOR_NAME": "jai ghai",
    "GIT_AUTHOR_EMAIL": "jaighai8@gmail.com",
    "GIT_COMMITTER_NAME": "jai ghai",
    "GIT_COMMITTER_EMAIL": "jaighai8@gmail.com",
})
mapped = {}

def git(*args, input=None, env=env):
    r = subprocess.run(["git", *args], input=input, text=True, capture_output=True, env=env)
    if r.returncode != 0:
        raise SystemExit(r.stderr)
    return r.stdout.strip()

def clean(msg):
    kept = [line for line in msg.splitlines() if not line.lower().startswith("co-authored-by:")]
    while kept and not kept[-1].strip():
        kept.pop()
    return "\n".join(kept) + "\n"

shas = open("/tmp/pb-reauthor-list.txt").read().split()
for sha in shas:
    parents = git("rev-list", "-n", "1", "--parents", sha).split()[1:]
    new_parents = [mapped.get(p, p) for p in parents]
    tree = git("rev-parse", f"{sha}^{{tree}}")
    raw = git("show", "-s", "--format=%aI%x1f%cI%x1f%B", sha)
    ad, cd, body = raw.split("\x1f", 2)
    e = env.copy()
    e["GIT_AUTHOR_DATE"] = ad
    e["GIT_COMMITTER_DATE"] = cd
    cmd = ["commit-tree", tree]
    for p in new_parents:
        cmd += ["-p", p]
    mapped[sha] = git(*cmd, input=clean(body), env=e)

tip = mapped[shas[-1]]
new_tree = git("rev-parse", f"{tip}^{{tree}}")
old_tree = git("rev-parse", "HEAD^{tree}")
if new_tree != old_tree:
    raise SystemExit(f"tree changed {old_tree} -> {new_tree}")
print(tip)
PY
