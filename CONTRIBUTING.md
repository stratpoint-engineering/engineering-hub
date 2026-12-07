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
- Use only the components the portal and the IDP both render: Callout, Steps, Tabs, FileTree, Cards, code blocks and Mermaid diagrams
- Update `public/llms.txt` when you add or remove a page
- Keep language clear, concise, and actionable
- Include code examples where applicable

## Diagrams

Write every diagram as a ` ```mermaid ` flowchart, and nothing else. The same file is read by the hub, by the IDP (Docs → Engineering Hub) and by GitHub, and only Mermaid renders in all three. Never use a custom component in a page: the IDP cannot render one, and drops the whole page's formatting.

The hub draws three kinds of flowchart its own way. The other viewers show them as normal Mermaid diagrams.

| You are drawing | Write | The hub draws |
|---|---|---|
| A straight sequence of steps | A chain: `A --> B --> C`. Several steps may lead into the first one ("any of these"), and one dotted way back may go through a step outside the chain | Chips joined by arrows, which wrap to fit any screen |
| A cycle that never ends | The chain, with the line `%% hub: loop` (and optionally `%% hub: halves Left label \| Right label`) | An infinity loop, like the DevOps loop |
| A graph that branches or merges | Any flowchart. Use `flowchart TB` when it is wide | The Mermaid diagram, in the hub's colors |

Every diagram uses the same three meanings:

| Meaning | Write | Shape |
|---|---|---|
| A step: work, a stage, a command | `A["/plan"]` | A box |
| A person approves before the flow goes on | `G{{"You approve the plan"}}` and `class G gate` | An orange hexagon |
| A person, or an event from outside (a client change, a ticket) | `C(["/change-request"])` and `class C human` | A green rounded box |

- Write a box as a name and a short detail: `"Build<br/>Make it work"`. The hub shows the name in bold.
- Never set colors, styles or a theme in a diagram. The hub sets them, in light and dark mode.
- A legend appears on its own when a diagram uses more than one meaning.
- Run `pnpm check:diagrams` before you open a pull request. It parses every diagram, checks the rules above, and fails on a custom component in a page.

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
