---
title: Backend Best Practices
---

# Backend Best Practices

These are the rules every Backend project at Stratpoint follows. Reviewers check them on every pull request.

## Rules for every Stratpoint project

- **ALL-01** One task, one branch, one pull request.
- **ALL-02** Commit messages follow Conventional Commits.
- **ALL-03** A person reads and approves the plan before any change is applied.
- **ALL-04** Every acceptance criterion has a test, named after it.
- **ALL-05** A pull request is reviewed by a person before it merges. The AI reviews come first, not instead.
- **ALL-06** No password, key, token or personal data in code, commits, logs or agent sessions.
- **ALL-07** The agent changes files in a branch. It never runs against production, a client environment or a live database.
- **ALL-08** A check that could not run is reported as not run. It is never counted as passed.

## API design

- **BE-01** Resources are plural nouns, for example `/api/v1/users`, `/api/v1/users/{id}` and `/api/v1/users/{id}/orders`.
- **BE-02** Filtering, sorting and pagination use query parameters, for example `/api/v1/users?status=active&sort=lastName&page=0&size=20`.
- **BE-03** Every API is versioned in its path: `/api/v1/...`.
- **BE-04** HTTP methods keep their meaning: `GET` reads with no side effects, `POST` creates, `PUT` replaces, `PATCH` updates part of a resource, `DELETE` removes it.
- **BE-05** Status codes keep their meaning: `200`, `201` on create, `204` with no body, `400` for invalid input, `401` when not signed in, `403` when not allowed, `404`, `409` on a state conflict, `500` only for an unexpected error.
- **BE-06** Every response uses the same envelope: `status`, then `data` or `error`, then `meta`.

```json
{
  "status": "success",
  "data": {},
  "meta": {
    "timestamp": "2024-01-01T12:00:00Z",
    "pagination": { "page": 1, "size": 10, "totalElements": 100, "totalPages": 10 }
  }
}
```

```json
{
  "status": "error",
  "error": {
    "code": "USER_NOT_FOUND",
    "message": "User with ID 123 not found",
    "details": [{ "field": "id", "message": "No user exists with the provided ID" }]
  },
  "meta": { "timestamp": "2024-01-01T12:00:00Z", "traceId": "abc-123-xyz" }
}
```

## Security

- **BE-07** Authentication uses short-lived JWT access tokens with refresh token rotation.
- **BE-08** Access is role-based with the fewest roles needed, and checked at method level (for example `@PreAuthorize`).
- **BE-09** An account locks after repeated failed sign-ins.
- **BE-10** Every endpoint is HTTPS only in staging and production.
- **BE-11** CORS lists its origins. Never `*` in production.
- **BE-12** Every public endpoint is rate limited.
- **BE-13** Responses carry security headers: CSRF and XSS protection and a `Content-Security-Policy`.
- **BE-14** Sensitive data is encrypted at rest.
- **BE-15** Secrets live in a secrets manager (AWS Secrets Manager, HashiCorp Vault), never in code.
- **BE-16** All input is validated against a schema at every entry point.
- **BE-17** Logs never contain personal data, credentials, tokens or card data.

## Performance

- **BE-18** Every list endpoint is paginated. No unbounded result sets.
- **BE-19** ORM relationships load lazily by default.
- **BE-20** Data that is read often and changes rarely is cached.
- **BE-21** Every database connection comes from a pool.
- **BE-22** Every outbound HTTP call and database query has a timeout.
- **BE-23** Work that does not need to block the response (emails, events) runs asynchronously.

## Observability

- **BE-24** Logs are structured JSON in every environment except local development.
- **BE-25** Every log entry carries a `traceId` and a `correlationId`.
- **BE-26** Every service exposes health and metrics endpoints (for example `/actuator/health`, `/metrics`).
- **BE-27** Key business metrics (orders created, payments processed) are tracked next to technical metrics.
- **BE-28** Every call between services is traced.

## Where these come from

The rules for every project come from [Our Position on AI](/working-with-ai/our-position-on-ai) and [How We Build](/working-with-ai/how-we-build). The Backend rules come from the backend practices Stratpoint teams already follow, and the [Java Spring Boot reference](/stacks/backend/golden-paths/java-springboot) shows them in one stack. See also the [OWASP REST Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html). The Backend Capability Lead owns this page: propose a new rule with a pull request.

## Use these rules with Nexus

This page is also the rule file the Nexus AI reviews read. The tech lead copies it into the project once, right after `/scaffold`:

```bash
curl -fsSL https://raw.githubusercontent.com/stratpoint-engineering/engineering-hub/main/src/content/stacks/backend/best-practices.md -o knowledge/rules/stratpoint-backend.md
```

All five Nexus reviews read every file in `knowledge/rules/`. When this page changes, run the command again and commit the result.
