---
title: Web Best Practices
---

# Web Best Practices

These are the rules every Web project at Stratpoint follows. Reviewers check them on every pull request.

## Rules for every Stratpoint project

- **ALL-01** One task, one branch, one pull request.
- **ALL-02** Commit messages follow Conventional Commits.
- **ALL-03** A person reads and approves the plan before any change is applied.
- **ALL-04** Every acceptance criterion has a test, named after it.
- **ALL-05** A pull request is reviewed by a person before it merges. The AI reviews come first, not instead.
- **ALL-06** No password, key, token or personal data in code, commits, logs or agent sessions.
- **ALL-07** The agent changes files in a branch. It never runs against production, a client environment or a live database.
- **ALL-08** A check that could not run is reported as not run. It is never counted as passed.

## Code quality

- **WEB-01** ESLint runs with a strict configuration and Prettier formats the code.
- **WEB-02** Commit hooks run lint and tests before a commit is accepted.

## Testing

- **WEB-03** Unit test coverage is above 80%.
- **WEB-04** Every API endpoint has an integration test.
- **WEB-05** Critical user paths have an end-to-end test.

## Performance

- **WEB-06** Lighthouse scores are above 90.
- **WEB-07** Core Web Vitals are measured and kept within target.
- **WEB-08** Bundle size is monitored in CI.
- **WEB-09** API response time is under 100 ms.

## Security

- **WEB-10** The application follows the OWASP guidance.
- **WEB-11** Dependencies are audited regularly.
- **WEB-12** Security scanning runs in CI.

## Accessibility

- **WEB-13** User interfaces meet accessibility standards.

## Where these come from

The rules for every project come from [Our Position on AI](/working-with-ai/our-position-on-ai) and [How We Build](/working-with-ai/how-we-build). The Web rules come from the Web standard in `engineering-standards/standards/web`. The Web Capability Lead owns this page: propose a new rule with a pull request.

## Use these rules with Nexus

This page is also the rule file the Nexus AI reviews read. The tech lead copies it into the project once, right after `/scaffold`:

```bash
curl -fsSL https://raw.githubusercontent.com/stratpoint-engineering/engineering-hub/main/src/content/stacks/web/best-practices.md -o knowledge/rules/stratpoint-web.md
```

All five Nexus reviews read every file in `knowledge/rules/`. When this page changes, run the command again and commit the result.
