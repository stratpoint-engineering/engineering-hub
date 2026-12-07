# Contributing to Stratpoint Engineering Hub

## Workflow

1. Create a branch from `main`: `git checkout -b feat/your-topic`
2. Make your changes in `src/content/`
3. Run `pnpm dev` to preview locally
4. Open a Pull Request — no direct pushes to `main`
5. At least one review required before merge

## Content Guidelines

- Docs are written in MDX (`.mdx`). Best Practices pages are plain Markdown (`.md`), because they are copied into projects as rule files
- Each role has four pages under `src/content/working-with-ai/roles/<role>/`: `start-here`, `training`, `commands`, `done-means`
- Each position has a `roadmap` by career level and a technical `cheat-sheet` under `src/content/positions/<position>/`
- Each stack has `index.mdx`, `default-stacks.mdx`, `best-practices.md` and `code-review-checklist.mdx` under `src/content/stacks/<stack>/`
- The menu has four numbered sections: Engineering at Stratpoint, Your Position, Your Stack, Working With AI. Everything about AI, Nexus and the Nexus roles goes in Working With AI. Put a new page in the section an engineer would look for it
- Use only the components the portal renders: Callout, Steps, Tabs, FileTree, Cards, code blocks and Mermaid
- Update `public/llms.txt` when you add or remove a page
- Keep language clear, concise, and actionable
- Include code examples where applicable

## Branch Naming

| Type | Pattern |
|------|---------|
| Feature / new content | `feat/topic` |
| Fix / correction | `fix/topic` |
| Improvement | `chore/topic` |

## Commit Messages

Follow [Conventional Commits](https://www.conventionalcommits.org):

```
feat(web): add a default stack
fix(mobile): correct Flutter setup steps
docs(cloud): update the Cloud cheat sheet
```
