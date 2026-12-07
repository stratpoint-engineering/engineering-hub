// Checks every ```mermaid block in src/content: it must parse, and it must follow
// CONTRIBUTING.md → Diagrams. Run with `pnpm check:diagrams`. Exits 1 on any problem.
import fs from 'node:fs'
import path from 'node:path'
import { JSDOM } from 'jsdom'

// Mermaid's parser needs a DOM (it sanitizes labels with DOMPurify).
const dom = new JSDOM('<!doctype html><html><body></body></html>')
globalThis.window = dom.window
globalThis.document = dom.window.document
const { default: mermaid } = await import('mermaid')

const CLASSES = { gate: '{{', human: '([' } // a class and the shape it must have; step is every other box
const FORBIDDEN = [/^\s*classDef\b/, /^\s*style\b/, /^\s*linkStyle\b/, /%%\{\s*init/]

function files(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(e => {
    const p = path.join(dir, e.name)
    return e.isDirectory() ? files(p) : /\.mdx?$/.test(e.name) ? [p] : []
  })
}

function blocks(file) {
  const lines = fs.readFileSync(file, 'utf8').split('\n')
  const found = []
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].trim() !== '```mermaid') continue
    const start = i + 1
    let end = start
    while (end < lines.length && lines[end].trim() !== '```') end++
    found.push({ line: start, source: lines.slice(start, end).join('\n') })
    i = end
  }
  return found
}

function shapeOf(source, id) {
  const m = source.match(new RegExp(`(?:^|[\\s>|])${id}\\s*(\\{\\{|\\(\\[|\\[\\[|\\(\\(|\\[|\\(|\\{|>)`, 'm'))
  return m ? m[1] : null
}

function ruleProblems(source) {
  const problems = []
  const classed = {}
  for (const raw of source.split('\n')) {
    if (FORBIDDEN.some(re => re.test(raw))) {
      problems.push(`no colors or styles in a diagram, the renderer sets them: "${raw.trim()}"`)
    }
    const m = raw.match(/^\s*class\s+([\w,\s]+?)\s+(\w+)\s*;?\s*$/)
    if (!m) continue
    const [, ids, cls] = m
    if (!(cls in CLASSES)) {
      problems.push(`unknown class "${cls}": use gate or human (a box with no class is a step)`)
      continue
    }
    for (const id of ids.split(',').map(s => s.trim())) {
      classed[id] = cls
      const shape = shapeOf(source, id)
      if (shape !== CLASSES[cls]) {
        problems.push(`${id} is "${cls}", so it must be drawn as ${CLASSES[cls]} … ${cls === 'gate' ? '}}' : '])'}`)
      }
    }
  }
  // A hexagon or a rounded box carries a meaning, so it needs its class.
  for (const [open, cls] of [['{{', 'gate'], ['([', 'human']]) {
    const re = new RegExp(`(?:^|[\\s>|])(\\w+)\\s*${open.replace(/[{([]/g, c => '\\' + c)}`, 'gm')
    for (const m of source.matchAll(re)) {
      if (classed[m[1]] !== cls) problems.push(`${m[1]} is drawn as ${open} … but has no "class ${m[1]} ${cls}" line`)
    }
  }
  return problems
}

let count = 0
let failed = 0
let components = 0
// The IDP renders only Callout, Steps, Tabs, FileTree and Cards: a page with any other component loses its formatting there.
const IDP_COMPONENTS = new Set(['Callout', 'Steps', 'Tabs', 'Tab', 'FileTree', 'Cards', 'Card'])
for (const file of files(process.argv[2] || 'src/content')) {
  const text = fs.readFileSync(file, 'utf8').replace(/^```[\s\S]*?^```/gm, '').replace(/`[^`\n]*`/g, '')
  for (const m of text.matchAll(/^import .*$|<([A-Z][\w]*)(?:\.\w+)?[\s/>]/gm)) {
    const name = m[1]
    if (m[0].startsWith('import') ? !/from 'nextra\/components'/.test(m[0]) : !IDP_COMPONENTS.has(name)) {
      components++
      console.log(`${file}  the IDP cannot render this, use a \`\`\`mermaid diagram: ${m[0].trim()}`)
    }
  }
  for (const { line, source } of blocks(file)) {
    count++
    const problems = []
    try {
      await mermaid.parse(source)
    } catch (e) {
      problems.push(`does not parse: ${e.message.split('\n')[0]}`)
    }
    problems.push(...ruleProblems(source))
    if (problems.length) {
      failed++
      for (const p of problems) console.log(`${file}:${line}  ${p}`)
    }
  }
}
console.log(`${count} diagrams checked, ${failed} with problems; ${components} components the IDP cannot render`)
process.exit(failed || components ? 1 : 0)
