// Reads a ```mermaid flowchart and decides how the hub draws it. Every diagram is written as standard Mermaid,
// so any other viewer (the IDP, GitHub) still shows it as a Mermaid diagram. The hub draws two shapes its own way:
//   - a straight chain of steps → <Flow> chips that wrap to any width
//   - a chain with a `%% hub: loop` line → <LifecycleLoop>, the infinity loop
// Anything else, or anything this reader does not understand, is drawn by Mermaid.
// The rules for authors are in CONTRIBUTING.md → Diagrams.

const NODE = /^([A-Za-z_]\w*)\s*(?:\{\{\s*"([^"]*)"\s*\}\}|\(\[\s*"([^"]*)"\s*\]\)|\[\s*"([^"]*)"\s*\])?$/
const EDGE = /\s*(-\.->|-->)(?:\|"?([^|"]*)"?\|)?\s*/

function toStep(node) {
  const [name, ...rest] = node.label.split(/<br\s*\/?>/)
  const step = { name: name.trim() }
  if (rest.length) step.detail = rest.join(' ').trim()
  if (node.kind !== 'step') step.kind = node.kind
  return step
}

export function readFlowchart(text) {
  const lines = text.split('\n').map(l => l.trim()).filter(Boolean)
  const hints = lines.filter(l => l.startsWith('%% hub:')).map(l => l.slice(7).trim())
  const body = lines.filter(l => !l.startsWith('%%'))
  if (!/^flowchart\s+(LR|TB|TD)$/.test(body.shift() ?? '')) return null

  const nodes = new Map()
  const edges = []
  const kinds = {}
  const node = ref => {
    const m = ref.match(NODE)
    if (!m) throw new Error('not a simple node')
    const [, id, hex, pill, box] = m
    const known = nodes.get(id)
    const label = hex ?? pill ?? box
    if (!known) nodes.set(id, { id, label: label ?? id, shape: hex != null ? 'hex' : pill != null ? 'pill' : 'box' })
    else if (label != null) Object.assign(known, { label, shape: hex != null ? 'hex' : pill != null ? 'pill' : 'box' })
    return id
  }

  try {
    for (const line of body) {
      const cls = line.match(/^class\s+([\w,\s]+?)\s+(\w+)\s*;?$/)
      if (cls) {
        for (const id of cls[1].split(',')) kinds[id.trim()] = cls[2]
        continue
      }
      if (/^(subgraph|end|style|classDef|linkStyle|click)\b/.test(line) || line.includes('<-->')) return null
      const parts = line.split(EDGE)
      // parts: node, op, label, node, op, label, node …
      let from = node(parts[0])
      for (let i = 1; i < parts.length; i += 3) {
        const to = node(parts[i + 2])
        edges.push({ from, to, dotted: parts[i] === '-.->', label: parts[i + 1]?.trim() || '' })
        from = to
      }
    }
  } catch {
    return null
  }

  for (const n of nodes.values()) n.kind = kinds[n.id] === 'gate' || kinds[n.id] === 'human' ? kinds[n.id] : 'step'

  // The solid edges must form one straight chain. Several starts may lead into the same step ("any of these").
  const solid = edges.filter(e => !e.dotted)
  const outOf = id => solid.filter(e => e.from === id)
  const into = id => solid.filter(e => e.to === id)
  const inChain = [...nodes.keys()].filter(id => outOf(id).length || into(id).length)
  if (inChain.length < 2) return null
  if (inChain.some(id => outOf(id).length > 1)) return null
  const starts = inChain.filter(id => !into(id).length)
  let first
  if (starts.length === 1) first = starts[0]
  else {
    const next = new Set(starts.map(id => outOf(id)[0]?.to))
    if (next.size !== 1) return null
    first = null
  }
  const chain = []
  let at = first ?? outOf(starts[0])[0].to
  const seen = new Set(first ? [] : starts) // "any of these" starts are not part of the walk
  while (at && !seen.has(at)) {
    seen.add(at)
    chain.push(at)
    if (at !== (first ?? chain[0]) && into(at).length > 1) return null
    at = outOf(at)[0]?.to
  }
  if (seen.size !== inChain.length) return null

  const steps = chain.map(id => toStep(nodes.get(id)))
  if (!first) steps.unshift({ any: starts.map(id => toStep(nodes.get(id))) })

  if (hints.includes('loop')) {
    if (!first) return null
    const halves = hints.find(h => h.startsWith('halves '))?.slice(7).split('|').map(s => s.trim())
    return { type: 'loop', steps, halves }
  }

  // Dotted edges: at most one way back, through one step outside the chain (for example a change request).
  const dotted = edges.filter(e => e.dotted)
  let loop
  if (dotted.length) {
    const outside = [...nodes.keys()].filter(id => !inChain.includes(id))
    if (dotted.length !== 2 || outside.length !== 1) return null
    const via = outside[0]
    const inbound = dotted.find(e => e.to === via)
    const outbound = dotted.find(e => e.from === via)
    if (!inbound || !outbound || !chain.includes(inbound.from) || !chain.includes(outbound.to)) return null
    const when = inbound.label || 'later'
    loop = { when: when[0].toUpperCase() + when.slice(1), via: nodes.get(via).label, to: nodes.get(outbound.to).label.split(/<br\s*\/?>/)[0] }
  }
  return { type: 'flow', steps, loop }
}
