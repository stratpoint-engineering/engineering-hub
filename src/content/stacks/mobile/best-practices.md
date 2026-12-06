---
title: Mobile Best Practices
---

# Mobile Best Practices

These are the rules every Mobile project at Stratpoint follows. Reviewers check them on every pull request.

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

- **MOBILE-01** SwiftLint checks iOS code and ktlint checks Android code.
- **MOBILE-02** Classes, structs, protocols and files use PascalCase. Functions and variables use camelCase. Android constants use UPPER_SNAKE_CASE.

## Architecture

- **MOBILE-03** Code is split into presentation, domain and data layers.
- **MOBILE-04** The presentation layer follows MVVM.
- **MOBILE-05** State flows in one direction and is immutable.

## Security

- **MOBILE-06** Secrets are stored in the Keychain on iOS and the KeyStore on Android.
- **MOBILE-07** Network traffic uses TLS 1.3 with certificate pinning.
- **MOBILE-08** Authentication uses OAuth 2.0 or OIDC.

## Performance

- **MOBILE-09** Cold start is under 2 seconds, warm start under 1 second, hot start under 500 ms.
- **MOBILE-10** The interface renders at 60 frames per second.

## Testing

- **MOBILE-11** Unit test coverage is at least 80%.
- **MOBILE-12** API integration and database operations have integration tests.
- **MOBILE-13** Screen navigation and user interactions have UI tests.

## Reliability

- **MOBILE-14** Crash-free sessions stay above 99.5%.

## Accessibility

- **MOBILE-15** Screens work with VoiceOver and TalkBack, with content descriptions and a sensible focus order.
- **MOBILE-16** Colour contrast, text scaling and touch targets meet accessibility standards.

## Where these come from

The rules for every project come from [Our Position on AI](/working-with-ai/our-position-on-ai) and [How We Build](/working-with-ai/how-we-build). The Mobile rules come from the Mobile standard in `engineering-standards/standards/mobile`. The Mobile Capability Lead owns this page: propose a new rule with a pull request.

## Use these rules with Nexus

This page is also the rule file the Nexus AI reviews read. The tech lead copies it into the project once, right after `/scaffold`:

```bash
curl -fsSL https://raw.githubusercontent.com/stratpoint-engineering/engineering-hub/main/src/content/stacks/mobile/best-practices.md -o knowledge/rules/stratpoint-mobile.md
```

All five Nexus reviews read every file in `knowledge/rules/`. When this page changes, run the command again and commit the result.
