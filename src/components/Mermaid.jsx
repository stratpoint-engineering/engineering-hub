'use client'

// The hub's diagram renderer. Every ```mermaid block in src/content renders through this component:
// next.config.mjs points Nextra's '@theguild/remark-mermaid/mermaid' import here.
// Based on that package's component (MIT), with the hub's look and the three diagram meanings:
//   step  — any box with no class: work, a stage, a command
//   gate  — a hexagon {{ }} with `class X gate`: a person approves before the flow goes on
//   human — a rounded box ([ ]) with `class X human`: a person, or an event from outside
// A label written "Name<br/>detail" shows the name in bold and the detail smaller.
// The rules for authors are in CONTRIBUTING.md → Diagrams.
import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { Flow } from './Flow'
import { LifecycleLoop } from './LifecycleLoop'
import { readFlowchart } from './diagram-source'

function useIsVisible(ref) {
  const [isIntersecting, setIsIntersecting] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        observer.disconnect()
        setIsIntersecting(true)
      }
    })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [ref])
  return isIntersecting
}

const MEANINGS = [
  { cls: 'step', label: 'A step' },
  { cls: 'gate', label: 'A person approves' },
  { cls: 'human', label: 'A person, or an event from outside' }
]

// remark-mermaid passes the source with its newlines escaped.
const source = chart => chart.replaceAll('\\n', '\n')

// "Name<br/>detail" → bold name, smaller detail.
function withTitles(text) {
  return text.replace(/"([^"<>]+)<br\/?>([^"]+)"/g, '"<b>$1</b><br/><span class=\'detail\'>$2</span>"')
}

function meaningsIn(text) {
  const used = new Set(['step'])
  for (const m of text.matchAll(/^\s*class\s+[\w,\s]+?\s+(gate|human)\s*;?\s*$/gm)) used.add(m[1])
  return MEANINGS.filter(m => used.has(m.cls))
}

function hubConfig() {
  const style = getComputedStyle(document.documentElement)
  const color = name => style.getPropertyValue(name).trim()
  const font = getComputedStyle(document.body).fontFamily
  const bg = color('--bg-main')
  const tint = (c, pct) => `color-mix(in srgb, ${c} ${pct}%, ${bg})`
  const node = (cls, c, width) => {
    const shapes = ['rect', 'polygon', 'path', 'circle', 'ellipse'].map(s => `.node.${cls} ${s}`).join(', ')
    return `${shapes} { fill: ${tint(c, 9)} !important; stroke: ${c} !important; stroke-width: ${width}px !important; }`
  }
  const step = color('--diagram-step')
  return {
    startOnLoad: false,
    securityLevel: 'strict',
    fontFamily: font,
    theme: 'base',
    flowchart: { curve: 'basis', padding: 14, nodeSpacing: 40, rankSpacing: 44, htmlLabels: true, useMaxWidth: false },
    themeVariables: {
      fontFamily: font,
      fontSize: '14px',
      background: bg,
      primaryColor: bg,
      primaryTextColor: color('--text-primary'),
      primaryBorderColor: step,
      lineColor: color('--text-muted'),
      textColor: color('--text-secondary'),
      edgeLabelBackground: bg,
      clusterBkg: 'transparent',
      clusterBorder: color('--border'),
      titleColor: color('--text-muted')
    },
    themeCSS: [
      node('default', step, 1.5),
      node('gate', color('--diagram-gate'), 2),
      node('human', color('--diagram-human'), 2),
      '.node rect { rx: 10px; ry: 10px; }',
      '.node.human rect { rx: 999px; ry: 999px; }',
      '.node rect, .node polygon, .node path { filter: drop-shadow(0 1px 2px rgb(0 0 0 / 0.10)); }',
      '.nodeLabel, .nodeLabel p, .label p { margin: 0; line-height: 1.35; }',
      `.nodeLabel b { font-weight: 600; color: ${color('--text-primary')}; }`,
      `.nodeLabel .detail { font-size: 12.5px; color: ${color('--text-muted')}; }`,
      '.flowchart-link { stroke-width: 1.5px; }',
      `.edgeLabel, .edgeLabel p { font-size: 12.5px; color: ${color('--text-muted')}; background: ${bg} !important; }`,
      '.edgeLabel .label, .edgeLabel p { padding: 1px 8px; border-radius: 999px; }',
      `.cluster rect { rx: 12px; ry: 12px; stroke-dasharray: 4 4; stroke: ${color('--border')} !important; }`,
      `.cluster .nodeLabel, .cluster-label .nodeLabel { font-size: 12px; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase; color: ${color('--text-muted')}; }`
    ].join('\n')
  }
}

// Every ```mermaid block comes here. A straight chain is drawn as <Flow> chips and a `%% hub: loop` chain as the
// infinity loop (see diagram-source.js); everything else is drawn by Mermaid.
export function Mermaid({ chart }) {
  const text = source(chart)
  const plan = readFlowchart(text)
  // The loop shows the step names; the page's own table carries what each step means.
  if (plan?.type === 'loop') return <LifecycleLoop steps={plan.steps.map(({ name }) => ({ name }))} halves={plan.halves} />
  if (plan?.type === 'flow') return <Flow steps={plan.steps} loop={plan.loop} />
  return <MermaidChart chart={chart} />
}

function MermaidChart({ chart }) {
  const id = useId()
  const [failed, setFailed] = useState(false)
  const [scrolls, setScrolls] = useState(false)
  const containerRef = useRef(null)
  const isVisible = useIsVisible(containerRef)
  const text = source(chart)

  // Fit a wide diagram to the card, but never below 80% of its size: past that the card scrolls
  // sideways, so the text stays readable.
  const fit = useCallback(() => {
    const box = containerRef.current
    const el = box?.querySelector('svg')
    if (!el) return
    const natural = el.viewBox.baseVal.width
    const room = box.parentElement.clientWidth - 32
    const width = natural > room ? Math.max(room, natural * 0.8) : natural
    el.style.width = `${width}px`
    el.style.height = 'auto'
    setScrolls(width > room + 1)
  }, [])

  useEffect(() => {
    if (!isVisible) return
    // Light and dark mode switch by changing <html>'s class: render again with the new colors.
    const observer = new MutationObserver(renderChart)
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'data-theme'] })
    const resize = new ResizeObserver(fit)
    resize.observe(containerRef.current.parentElement)
    renderChart()
    return () => {
      observer.disconnect()
      resize.disconnect()
    }

    async function renderChart() {
      const { default: mermaid } = await import('mermaid')
      try {
        mermaid.initialize(hubConfig())
        // Rendered off the page, then put in the card and sized in the same step.
        const { svg } = await mermaid.render(id.replaceAll(':', ''), withTitles(text))
        if (!containerRef.current) return
        containerRef.current.innerHTML = svg
        fit()
        setFailed(false)
      } catch (error) {
        console.error('Error while rendering mermaid', error)
        setFailed(true)
      }
    }
  }, [text, isVisible, fit])

  const legend = meaningsIn(text)
  return (
    <figure className="hub-diagram">
      <div className={scrolls ? 'hub-diagram-canvas hub-diagram-scrolls' : 'hub-diagram-canvas'}>
        <div ref={containerRef} />
        {/* If it cannot render, the source stays readable. */}
        {failed && <pre className="hub-diagram-source">{text}</pre>}
      </div>
      {legend.length > 1 && (
        <figcaption className="hub-diagram-legend">
          {legend.map(m => (
            <span key={m.cls}>
              <i className={`hub-diagram-key hub-diagram-key-${m.cls}`} aria-hidden="true" />
              {m.label}
            </span>
          ))}
        </figcaption>
      )}
    </figure>
  )
}
