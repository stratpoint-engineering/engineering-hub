---
title: AI / ML Best Practices
---

# AI / ML Best Practices

These are the rules every AI / ML project at Stratpoint follows. Reviewers check them on every pull request.

## Rules for every Stratpoint project

- **ALL-01** One task, one branch, one pull request.
- **ALL-02** Commit messages follow Conventional Commits.
- **ALL-03** A person reads and approves the plan before any change is applied.
- **ALL-04** Every acceptance criterion has a test, named after it.
- **ALL-05** A pull request is reviewed by a person before it merges. The AI reviews come first, not instead.
- **ALL-06** No password, key, token or personal data in code, commits, logs or agent sessions.
- **ALL-07** The agent changes files in a branch. It never runs against production, a client environment or a live database.
- **ALL-08** A check that could not run is reported as not run. It is never counted as passed.

## Versioning

- **AIML-01** Code is versioned in Git, data with DVC and models in MLflow.
- **AIML-02** Experiments are tracked.

## Code quality

- **AIML-03** Code has type hints and documentation strings.
- **AIML-04** Code has unit tests and is reviewed.

## Validation

- **AIML-05** Every model has a stated validation strategy and a held-out test set.
- **AIML-06** Performance metrics are reported with the method used to measure them.

## Data and privacy

- **AIML-07** Data sources are documented and checked for privacy compliance.
- **AIML-08** Personal data is handled, retained and anonymised according to policy.

## Fairness and transparency

- **AIML-09** Models are checked for bias before release.
- **AIML-10** Model documentation states its limitations and constraints.

## Operations

- **AIML-11** Deployed models are monitored for performance and data drift.
- **AIML-12** Every deployment has a rollback.

## Where these come from

The rules for every project come from [Our Position on AI](/working-with-ai/our-position-on-ai) and [How We Build](/working-with-ai/how-we-build). The AI / ML rules come from the AI / ML standard in `engineering-standards/standards/ai-ml`. The AI / ML Capability Lead owns this page: propose a new rule with a pull request.

## Use these rules with Nexus

This page is also the rule file the Nexus AI reviews read. The tech lead copies it into the project once, right after `/scaffold`:

```bash
curl -fsSL https://raw.githubusercontent.com/stratpoint-engineering/engineering-hub/main/src/content/stacks/ai-ml/best-practices.md -o knowledge/rules/stratpoint-ai-ml.md
```

All five Nexus reviews read every file in `knowledge/rules/`. When this page changes, run the command again and commit the result.
