// A straight sequence of steps, drawn as chips joined by arrows. The chips wrap onto the next line,
// so a flow of any length fits any screen. Use it for a sequence; use <LifecycleLoop> for a cycle that
// never ends, and a ```mermaid flowchart for a graph that branches (CONTRIBUTING.md → Diagrams).
//
//   <Flow
//     steps={[
//       '/evaluate',                                        // a step: just its name
//       { name: 'Build', detail: 'Make it work' },          // a name and a smaller detail line
//       { name: 'You approve the plan', kind: 'gate' },     // a person approves before the flow goes on
//       { name: 'Ticket or incident', kind: 'human' },      // a person, or an event from outside
//       { any: ['Platform document', 'Ticket or incident'] } // either of these starts the next step
//     ]}
//     loop={{ when: 'The client changes something', via: '/change-request', to: '/prd' }}  // optional
//   />

const MEANINGS = [
  { kind: 'step', label: 'A step' },
  { kind: 'gate', label: 'A person approves' },
  { kind: 'human', label: 'A person, or an event from outside' }
]

const asStep = s => (typeof s === 'string' ? { name: s } : s)

function Chip({ step }) {
  const { name, detail, kind = 'step' } = asStep(step)
  return (
    <span className={`hub-chip hub-chip-${kind}`}>
      <span className="hub-chip-body">
        <b>{name}</b>
        {detail && <span>{detail}</span>}
      </span>
    </span>
  )
}

export function Flow({ steps, loop }) {
  const kinds = new Set(['step'])
  for (const s of steps) {
    for (const one of s.any ?? [s]) kinds.add(asStep(one).kind ?? 'step')
  }
  if (loop) kinds.add('human')
  const legend = MEANINGS.filter(m => kinds.has(m.kind))

  return (
    <figure className="hub-diagram hub-flow">
      <div className="hub-diagram-canvas">
        <ol className="hub-flow-steps">
          {steps.map((s, i) => (
            <li key={i}>
              {s.any ? (
                <span className="hub-flow-any" aria-label="Any of these">
                  {s.any.map((one, j) => <Chip key={j} step={one} />)}
                </span>
              ) : (
                <Chip step={s} />
              )}
              {i < steps.length - 1 && <span className="hub-flow-arrow" aria-hidden="true" />}
            </li>
          ))}
        </ol>
        {loop && (
          <p className="hub-flow-loop">
            <span className="hub-flow-loop-mark" aria-hidden="true">↺</span>
            <span>{loop.when}:</span>
            <Chip step={{ name: loop.via, kind: 'human' }} />
            <span className="hub-flow-loop-back">
              then back to <b>{loop.to}</b>
            </span>
          </p>
        )}
      </div>
      {legend.length > 1 && (
        <figcaption className="hub-diagram-legend">
          {legend.map(m => (
            <span key={m.kind}>
              <i className={`hub-diagram-key hub-diagram-key-${m.kind}`} aria-hidden="true" />
              {m.label}
            </span>
          ))}
        </figcaption>
      )}
    </figure>
  )
}
