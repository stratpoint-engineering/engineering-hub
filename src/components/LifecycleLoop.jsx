// A life cycle drawn as an infinite loop (a figure 8, like the DevOps loop).
// The first half of the steps go round the left loop, the rest round the right loop,
// and the last step flows back into the first. Use it for a cycle that never ends;
// use a ```mermaid flowchart for everything else (CONTRIBUTING.md → Diagrams).
//
//   <LifecycleLoop
//     steps={[{ name: 'Requirements', detail: 'What do we build?' }, …]}   // an even number, 4 to 10
//     halves={['Define and build', 'Prove, ship and run']}                 // optional, one per loop
//     caption="…"                                                          // optional
//   />

// The figure 8 is a lemniscate of Bernoulli centred on the crossing (480, 240): two round loops whose
// strands cross at right angles. The left loop runs from the crossing up and to the left, round, and
// back; then the right loop, up and to the right, round, and back.
const CX = 480
const CY = 240
const A = 390
function lemniscate(from, to) {
  const pts = []
  for (let k = 0; k <= 160; k++) {
    const t = from + ((to - from) * k) / 160
    const q = 1 + Math.sin(t) ** 2
    pts.push([CX + (A * Math.cos(t)) / q, CY + (A * Math.sin(t) * Math.cos(t)) / q])
  }
  return pts
}
const LEFT = lemniscate(Math.PI / 2, (3 * Math.PI) / 2)
const RIGHT = lemniscate((3 * Math.PI) / 2, (5 * Math.PI) / 2)

const d = pts => 'M' + pts.map(p => p.map(v => v.toFixed(1)).join(',')).join(' L')

// A loop with the distance travelled to each point, so labels and arrowheads are spaced by real length.
function sample(pts) {
  let total = 0
  const dist = pts.map((p, i) => (total += i ? Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0))
  return { pts, dist, total }
}

function pointAt({ pts, dist }, length) {
  let i = dist.findIndex(v => v >= length)
  if (i <= 0) i = 1
  const t = (length - dist[i - 1]) / (dist[i] - dist[i - 1] || 1)
  return [0, 1].map(k => pts[i - 1][k] + t * (pts[i][k] - pts[i - 1][k]))
}

// Label centers, evenly spaced along the loop and clear of the crossing where the ribbons overlap.
const centers = (loop, n) => Array.from({ length: n }, (_, k) => loop.total * (0.14 + (0.72 * k) / Math.max(n - 1, 1)))

// A short path through each label's place, for its text. Text must read left to right:
// a piece that runs leftwards is reversed.
function labelPaths(curves, n) {
  const loop = sample(curves)
  const half = (loop.total * 0.36) / Math.max(n - 1, 1)
  return centers(loop, n).map(c => {
    const pts = Array.from({ length: 13 }, (_, j) => pointAt(loop, c - half + (2 * half * j) / 12))
    if (pts[pts.length - 1][0] < pts[0][0]) pts.reverse()
    return 'M' + pts.map(p => p.map(v => v.toFixed(1)).join(',')).join(' L')
  })
}

// Arrowheads halfway between labels, pointing the way the loop runs.
function arrows(curves, n) {
  const loop = sample(curves)
  const cs = centers(loop, n)
  const places = cs.slice(0, -1).map((c, k) => (c + cs[k + 1]) / 2)
  return places.map(l => {
    const [x, y] = pointAt(loop, l)
    const [x2, y2] = pointAt(loop, l + 2)
    return { x, y, angle: (Math.atan2(y2 - y, x2 - x) * 180) / Math.PI }
  })
}

export function LifecycleLoop({ steps, halves = [], caption }) {
  const half = Math.ceil(steps.length / 2)
  const labels = [...labelPaths(LEFT, half), ...labelPaths(RIGHT, steps.length - half)]
  const heads = [...arrows(LEFT, half), ...arrows(RIGHT, steps.length - half)]
  const id = 'loop-' + steps.map(s => s.name).join('-').toLowerCase().replace(/[^a-z]+/g, '-').slice(0, 40)
  const order = steps.map(s => s.name).join(', then ')

  return (
    <figure className="hub-diagram hub-loop">
      <div className="hub-diagram-canvas">
        <svg viewBox="40 60 880 360" role="img" aria-label={`A loop that never ends: ${order}, then back to ${steps[0].name}.`}>
          <defs>
            {labels.map((p, i) => <path key={i} id={`${id}-t${i}`} d={p} />)}
          </defs>

          {/* Both loops, then the strand that runs from bottom left to top right drawn again on top,
              with an outline in the card color, so one strand passes over the other at the crossing. */}
          <path d={d(LEFT)} className="hub-loop-ribbon hub-loop-ribbon-left" />
          <path d={d(RIGHT)} className="hub-loop-ribbon hub-loop-ribbon-right" />
          <path d={d([...LEFT.slice(-22), ...RIGHT.slice(1, 22)])} className="hub-loop-gap" />
          <path d={d(LEFT.slice(-22))} className="hub-loop-ribbon hub-loop-ribbon-left hub-loop-butt" />
          <path d={d(RIGHT.slice(0, 22))} className="hub-loop-ribbon hub-loop-ribbon-right hub-loop-butt" />
          <path d={d(LEFT)} className="hub-loop-flow" />
          <path d={d(RIGHT)} className="hub-loop-flow" />

          {halves.map((h, i) => (
            <text key={h} x={i ? CX + A * 0.56 : CX - A * 0.56} y={CY} className="hub-loop-half">{h}</text>
          ))}

          {heads.map((h, i) => (
            <path
              key={i}
              className="hub-loop-head"
              d="M-5,-7 L4,0 L-5,7"
              transform={`translate(${h.x.toFixed(1)},${h.y.toFixed(1)}) rotate(${h.angle.toFixed(1)})`}
            />
          ))}

          {steps.map((s, i) => (
            <text key={s.name} className="hub-loop-step">
              <textPath href={`#${id}-t${i}`} startOffset="50%">
                <tspan className="hub-loop-number">{i + 1}</tspan> {s.name}
              </textPath>
            </text>
          ))}
        </svg>

        {/* On a narrow screen the loop would be too small to read: the same steps as a list. */}
        <ol className="hub-loop-list">
          {steps.map(s => (
            <li key={s.name}>
              <b>{s.name}</b>
              {s.detail && <span>{s.detail}</span>}
            </li>
          ))}
          <li className="hub-loop-again">↻ back to {steps[0].name}</li>
        </ol>
      </div>
      {(caption || steps.some(s => s.detail)) && (
        <figcaption className="hub-loop-caption">
          {steps.some(s => s.detail) && (
            <dl>
              {steps.map(s => (
                <div key={s.name}>
                  <dt>{s.name}</dt>
                  <dd>{s.detail}</dd>
                </div>
              ))}
            </dl>
          )}
          {caption && <p>{caption}</p>}
        </figcaption>
      )}
    </figure>
  )
}
