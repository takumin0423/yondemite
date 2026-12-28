# Issue tracker: GitHub

Use `gh` for issues and specs in `takumin0423/yondemite`.
Before creating the first issue in a session, check `gh repo view --json nameWithOwner`.
If the target differs, confirm it with the user before posting.

- Publish a spec or ticket with `gh issue create --title "..." --body "..."`.
- Fetch a ticket with `gh issue view <number> --json number,title,body,labels,comments`.
- Find open tickets with `gh issue list --state open`. Filter with `--label` as needed.
- Link child issues with `--parent <number>` and blockers with `--blocked-by <numbers>` when creating issues.
- Start work only when all blockers are closed.
- Use `gh issue edit` to manage labels. Explain the resolution with `gh issue comment` before running `gh issue close`.

**PRs as a request surface: no.**
