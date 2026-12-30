<!-- intent-skills:start -->
## Skill Loading

Use the repository’s installed Intent. If it is unavailable, report the missing dependency instead of downloading a replacement.
Before editing files for a substantial task:
- Run `pnpm exec intent list` from the workspace root to see available local skills.
- If a listed skill matches the task, run `pnpm exec intent load <package>#<skill>` before changing files.
- Use the loaded `SKILL.md` guidance while making the change.
- Monorepos: when working across packages, run the skill check from the workspace root and prefer the local skill for the package being changed.
- Multiple matches: prefer the most specific local skill for the package or concern you are changing; load additional skills only when the task spans multiple packages or concerns.
<!-- intent-skills:end -->

## Development workflow

Follow [開発の進め方](docs/development-workflow.md). Prioritize the developer’s learning and understanding.
For design, implementation, and review, follow the [architecture guide](docs/architecture.md) and the decisions linked there.

- For consultation, investigation, and review, explain findings and suggest next steps without editing files. Run relevant checks without auto-fixing.
- Let the developer design and write application logic, types, and tests. Offer hints first. Provide complete solutions or implement human-owned work only when explicitly requested, limited to that request.
- Propose UI designs and agree on the UX together. When asked, implement markup and styling while preserving component logic. Tooling, infrastructure, and documentation can also be delegated.

## Agent skills

### Issue tracker

Track issues and specs in GitHub Issues for `takumin0423/yondemite`. See `docs/agents/issue-tracker.md`.

### Domain docs

Use a single-context layout with `GLOSSARY.md` and `docs/adr/`. See `docs/agents/domain.md`.
