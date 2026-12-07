---
title: Cloud Best Practices
---

# Cloud Best Practices

These are the rules every Cloud project at Stratpoint follows. Reviewers check them on every pull request.

## Rules for every Stratpoint project

- **ALL-01** One task, one branch, one pull request.
- **ALL-02** Commit messages follow Conventional Commits.
- **ALL-03** A person reads and approves the plan before any change is applied.
- **ALL-04** Every acceptance criterion has a test, named after it.
- **ALL-05** A pull request is reviewed by a person before it merges. The AI reviews come first, not instead.
- **ALL-06** No password, key, token or personal data in code, commits, logs or agent sessions.
- **ALL-07** The agent changes files in a branch. It never runs against production, a client environment or a live database.
- **ALL-08** A check that could not run is reported as not run. It is never counted as passed.

## Infrastructure as code

- **CLOUD-01** All infrastructure is defined in code and changed through a pull request.
- **CLOUD-02** Remote state is locked.
- **CLOUD-03** Infrastructure code passes static analysis before it merges.

## Naming and tagging

- **CLOUD-04** Resources are named `{environment}-{region}-{service}-{resource}-{instance}`, for example `prod-us-east-1-web-ec2-01`.
- **CLOUD-05** Every resource is tagged with Environment, Owner, Cost center, Application, Service and Compliance.

## Access and secrets

- **CLOUD-06** Access follows least privilege, through roles.
- **CLOUD-07** Secrets live in a secrets manager and are rotated. They are never in code.

## Availability and recovery

- **CLOUD-08** Production workloads run across more than one availability zone.
- **CLOUD-09** Backups exist, recovery time and recovery point objectives are defined, and recovery is tested.

## The platform document

- **CLOUD-10** Only the tools the platform document names are used. A different tool is a departure and goes back to the architect.
- **CLOUD-11** Every change has a written rollback.

## Where these come from

The rules for every project come from [Our Position on AI](/working-with-ai/our-position-on-ai) and [How We Build](/working-with-ai/how-we-build). The Cloud rules come from the Cloud standard in `engineering-standards/standards/cloud`. The Cloud Capability Lead owns this page: propose a new rule with a pull request.

## Use these rules with Nexus

This page is also the rule file the Nexus AI reviews read. The tech lead copies it into the project once, right after `/scaffold`:

```bash
curl -fsSL https://raw.githubusercontent.com/stratpoint-engineering/engineering-hub/main/src/content/stacks/cloud/best-practices.md -o knowledge/rules/stratpoint-cloud.md
```

All five Nexus reviews read every file in `knowledge/rules/`. When this page changes, run the command again and commit the result.
