<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Git author

Every commit in this repo is authored and committed only as `jai ghai <jaighai8@gmail.com>`.

Before creating a commit:

- Export `GIT_AUTHOR_NAME`, `GIT_AUTHOR_EMAIL`, `GIT_COMMITTER_NAME`, and `GIT_COMMITTER_EMAIL` to that name and email. Do not rely on a machine-wide git config.
- Run `git config core.hooksPath .githooks` in this clone once, so the repo hooks strip `Co-authored-by` lines and reject any other author.
- Do not add `Co-authored-by` trailers. Do not commit as Cursor Agent, cursor[bot], or any other identity.
- Pass `--no-verify` only when a hook is broken. The post-commit hook still rewrites the commit to Jai, and a push to `main` that is not Jai is rewritten by the Commit identity action. Do not force-push over that rewrite.
