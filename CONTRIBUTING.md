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
- Use only the components the portal renders: Callout, Steps, Tabs, FileTree, Cards, code blocks, and the three diagram types below
- Update `public/llms.txt` when you add or remove a page
- Keep language clear, concise, and actionable
- Include code examples where applicable

## Diagrams

Every diagram in the hub uses one of three types. Pick the one that matches what you are drawing:

| You are drawing | Use | Example |
|---|---|---|
| A straight sequence of steps | `<Flow>`: chips joined by arrows, which wrap to fit any screen | A role's commands, the career levels |
| A cycle that never ends | `<LifecycleLoop>`: a figure 8, like the DevOps loop | The project life cycle |
| A graph that branches, merges or loops back | A ` ```mermaid ` flowchart, drawn top to bottom (`flowchart TB`) when it is wide | Nexus: How We Build, the Architect's hand-offs |

Every diagram uses the same three meanings, in the same shapes and colors:

| Meaning | `<Flow>` | Mermaid |
|---|---|---|
| A step: work, a stage, a command | `'/plan'` or `{ name, detail }` | A box with no class: `A["/plan"]` |
| A person approves before the flow goes on | `{ name, kind: 'gate' }` | A hexagon with its class: `G{{"You approve the plan"}}` and `class G gate` |
| A person, or an event from outside (a client change, a ticket) | `{ name, kind: 'human' }` | A rounded box with its class: `C(["/change-request"])` and `class C human` |

- Write a box as a name and a short detail: `{ name: 'Build', detail: 'Make it work' }`, or `"Build<br/>Make it work"` in Mermaid. The name shows in bold.
- Never set colors, styles or a theme in a diagram. The components set them, in light and dark mode.
- A legend appears on its own when a diagram uses more than one meaning.
- Import the component at the top of the page: `import { Flow } from '@/components/Flow'` or `import { LifecycleLoop } from '@/components/LifecycleLoop'`. Mermaid needs no import.
- Run `pnpm check:diagrams` before you open a pull request. It parses every Mermaid diagram and checks the rules above.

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
