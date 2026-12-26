# Portfolio Project Workflow (`AGENTS.md`)

Permanent workflow rules for future requested portfolio code changes in this repository (`mrinmoy_portfolio`).

## Automatic Delivery Workflow

Whenever a completed portfolio code change is requested (and local-only work is **not** explicitly requested):

1. **Implement** the requested changes cleanly inside the existing project architecture. Keep portfolio facts centralized in `src/data/portfolio.ts` and never invent experience, certifications, or metrics.
2. **Test locally** — run `tsc --noEmit`, ESLint (`next lint`), and verify affected sections/links/responsive layouts in the browser.
3. **Run the production build** (`next build`) and confirm zero errors before committing.
4. **Review changed files** (`git status` and `git diff --staged`). Never stage or commit secrets, `.env*` files, API keys, `node_modules/`, `.next/`, or unrelated personal files (e.g., `Antigravity_50_Skills_Guide.pdf`).
5. **Commit** the completed task with a clear, meaningful commit message.
6. **Push** safely to the verified GitHub `main` branch on the configured remote (`portfolio` -> `https://github.com/mrinmoykumarmaity/mrinmoy_portfolio.git`). **Never force push.**
7. **Verify the Vercel deployment** at `https://mrinmoyai.vercel.app/` when accessible. Never claim deployment success without checking the live response.

## Safety Guardrails

- Do **not** push incomplete work, failing builds, or unrelated edits.
- Do **not** push when the user explicitly asks for local-only changes.
- Preserve existing Git history and report any merge conflicts or authentication errors without overwriting work.
