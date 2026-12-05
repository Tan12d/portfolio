# Contributing

This is a personal portfolio; outside contributions are welcome as issues or small pull requests, with the owner's approval.

## Setup
Follow [INSTALLATION.md](INSTALLATION.md). The site runs without any keys.

## Workflow
1. Read the relevant docs (start with [PRD.md](PRD.md), [ARCHITECTURE.md](ARCHITECTURE.md), [CODE_STYLE.md](CODE_STYLE.md)).
2. Create a branch: `feature/<short-name>` or `fix/<short-name>`.
3. Make the smallest complete change; reuse existing components and tokens.
4. Validate as in [TESTING.md](TESTING.md): type check, browser check (both themes, phone and desktop, reduced motion).
5. Update the docs that your change affects, and add a line to [CHANGELOG.md](CHANGELOG.md).
6. Open a pull request describing what changed and how you checked it.

## Rules
- Never commit secrets or env files; never paste keys into issues or PRs.
- Don't add dependencies without a reason ([PACKAGES.md](PACKAGES.md)).
- Keep the design system ([DESIGN_SYSTEM.md](DESIGN_SYSTEM.md)) and accessibility ([ACCESSIBILITY.md](ACCESSIBILITY.md)) intact.
- Don't run `next build` while `next dev` is running.

## AI agents
AI coding agents follow [AGENTS.md](../AGENTS.md).

## Commit messages
Short imperative subject (e.g. "Add year picker to GitHub heatmap"), with an optional body explaining why.
