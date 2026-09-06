# Handoff 01 — Release prep: September posts + cleanup

Date: 2026-09-06 — Branch: `main` — Range: `49d3cf8..HEAD` (2 commits, local only, NOT pushed)

## Commits made this session

- `6813ca3` `chore(posts): remove obsolete draft test fixture posts` — deleted 21 draft/fixture posts under `data/posts/tests/` (all `published: false`, unreferenced by tests; only stale `custom/data/posts.json` still lists them).
- `9ec7b0b` `feat(blog): add September posts (Sep 1-10) with compliant frontmatter` — adds 3 new published posts (+899 lines):
  - `data/posts/2026-09-01-a-palette-is-not-a-list-of-colors.md`
  - `data/posts/2026-09-06-classless-css-attributes-as-a-component-api.md`
  - `data/posts/2026-09-10-pix-galaxy-mcp.md`

## Frontmatter compliance applied (3 posts)

- **Dates = filenames** (user decision: dates MUST be 01/06/10 → frontmatter `date` is `2026-09-01/06/10`; originally 06/10/15).
  ⚠️ Files were edited externally mid-session (dates already fixed when first edit failed); verify current dates before release.
- Added `author: 'Emiliano "pixu1980" Pisu'` + `author_link: "https://pixu.dev"` (matches Aug convention; all keys now `title,date,author,author_link,published,tags,series,description,canonical_url`).
- **Removed leading `# H1` from body** of all 3 posts: `src/templates/post.html` already renders `<h1>{{ title }}</h1>` (line 79); duplicate H1 broke heading hierarchy (WCAG 2.2 AA + structure validation). First body heading is now `##`.

## ⚠️ Pre-existing test failures — verified on clean baseline (NOT caused by this session)

15 failing on `pnpm test` (also fail on HEAD tree without these changes):
- 3 `tests/visual/*` (playwright snapshot: article-code-word-break, mobile-snapshots, preferences-select-text-clip)
- `processMarkdown should work with real file from data folder` — test expects old title `'How I Built dout.dev'`, live file has `'... (and why I did not use a framework...)'` → stale assertion at `scripts/cms/tests/_post-processor.test.js:176`
- `processMarkdown should process basic post with front-matter` / `normalize tags from comma-separated string` — need triage
- `getHomePageFeedModel keeps featured selection separate...` / `exposes three featured posts...` — feed model test, likely count/fixture drift
- `should preserve cover metadata in derived tag, month, and series entries` (`_scan.test.js`)
- `buildOgImages writes manifest entries...` / `renders archive badge and description copy` — og-image generator (env: sharp/fonts?)
- home template + CSS skeleton tests (`_page-generator.test.js`), `DOM renderer - nested loops and include` (`_renderer.test.js`)

These BLOCK `pnpm prepush:check` (pre-push hook runs it) → release push will fail until fixed. `pnpm cms:validate` passes.

## Next steps for release

1. Fix/accept the 15 pre-existing test failures (out of scope of this session).
2. `pnpm build` → regenerates artifacts for the 3 posts (src/posts/*.html, src/months/2026-09.*, new tag pages, OG images, feeds, data/*.json). Release script (`pnpm release`) builds + amends artifacts into HEAD commit, so they should NOT be committed manually.
3. `pnpm release` → detects `minor` (feat commits) → v0.15.0. Requires CLEAN worktree. Note: `pnpm release` pulls/pushes.
4. Confirm a11y/open-graph/link validators pass on regenerated dist: `pnpm validate:opengraph:dist && pnpm validate:links:dist && node scripts/validation/_validate-a11y.js dist && pnpm validate:security`.

## Conventions reminder

- Commits: Conventional Commits with MANDATORY scope `type(scope): subject` (repo rejects scope-less).
- Post batches bundle multiple posts in one `feat(blog)` commit (precedent `a11ab83`).
- Generated artifacts never committed manually — folded in by the release script's amend.

## Tooling note

- `pix_tool_process_handoff` is currently broken server-side (`PIX enforcement preprocessing blocked ... join is not defined`); `pix-tool-update` cannot apply (pix server tree dirty). This handoff was assembled manually.

## Decision log

- No ADRs exist (`docs/adr/` absent). No `.context/` dir. Roadmap: all 19 milestones completed.
- User decision recorded: September posts keep filename dates 01/06/10 as canonical publication dates.