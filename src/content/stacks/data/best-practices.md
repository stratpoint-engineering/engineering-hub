---
title: Data Best Practices
---

# Data Best Practices

These are the rules every Data project at Stratpoint follows. Reviewers check them on every pull request.

## Rules for every Stratpoint project

- **ALL-01** One task, one branch, one pull request.
- **ALL-02** Commit messages follow Conventional Commits.
- **ALL-03** A person reads and approves the plan before any change is applied.
- **ALL-04** Every acceptance criterion has a test, named after it.
- **ALL-05** A pull request is reviewed by a person before it merges. The AI reviews come first, not instead.
- **ALL-06** No password, key, token or personal data in code, commits, logs or agent sessions.
- **ALL-07** The agent changes files in a branch. It never runs against production, a client environment or a live database.
- **ALL-08** A check that could not run is reported as not run. It is never counted as passed.

## Reading and writing data

- **DATA-01** Queries in checks and tasks read staging or a read replica, never production.
- **DATA-02** A migration or a write against a shared database is never run from a laptop or by the agent.

## Pipelines

- **DATA-03** Pipeline operations are idempotent: running one twice gives the same result.
- **DATA-04** Every pipeline handles errors, logs what it did and can be monitored.

## Data quality

- **DATA-05** Incoming data is validated: schema, data types, constraints and business rules.
- **DATA-06** Quality is measured on completeness, accuracy, consistency, timeliness and uniqueness.

## Modelling

- **DATA-07** Names are consistent, data types are appropriate and constraints are declared.

## Answers

- **DATA-08** A number is run twice and reconciled with its source before it is reported.
- **DATA-09** An answer states the question, the number, the definition and the caveats.

## Governance and security

- **DATA-10** Data is encrypted at rest and in transit.
- **DATA-11** Access is role-based, with column-level and row-level security where needed.
- **DATA-12** Retention and lineage are documented.

## Where these come from

The rules for every project come from [Our Position on AI](/working-with-ai/our-position-on-ai) and [How We Build](/working-with-ai/how-we-build). The Data rules come from the Data standard in `engineering-standards/standards/data`. The Data Capability Lead owns this page: propose a new rule with a pull request.

## Use these rules with Nexus

This page is also the rule file the Nexus AI reviews read. The tech lead copies it into the project once, right after `/scaffold`:

```bash
curl -fsSL https://raw.githubusercontent.com/stratpoint-engineering/engineering-hub/main/src/content/stacks/data/best-practices.md -o knowledge/rules/stratpoint-data.md
```

All five Nexus reviews read every file in `knowledge/rules/`. When this page changes, run the command again and commit the result.
