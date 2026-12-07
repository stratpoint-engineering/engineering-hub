import nextra from 'nextra'

const withNextra = nextra({
  contentDirBasePath: '/',
  defaultShowCopyCode: true
})

// Pages moved in the 2027 restructure. Old bookmarks and shared links land on the new page.
const stacks = ['web', 'mobile', 'backend', 'data', 'cloud', 'ai-ml']
const movedPages = [
  { source: '/engineering-principles', destination: '/engineering/engineering-principles' },
  { source: '/ai-sdlc-framework', destination: '/working-with-ai/the-ai-sdlc' },
  {
    source: '/backend/golden-paths/java-springboot',
    destination: '/stacks/backend/golden-paths/java-springboot'
  },
  ...stacks.flatMap((stack) => [
    { source: `/${stack}`, destination: `/stacks/${stack}` },
    { source: `/${stack}/best-practices`, destination: `/stacks/${stack}/best-practices` },
    { source: `/${stack}/code-review-checklist`, destination: `/stacks/${stack}/code-review-checklist` },
    // The golden paths were replaced by one default-stacks page per stack.
    { source: `/${stack}/golden-paths/:path*`, destination: `/stacks/${stack}/default-stacks` },
    { source: `/${stack}/onboarding`, destination: `/stacks/${stack}` }
  ])
]

export default withNextra({
  reactStrictMode: true,
  images: { unoptimized: true },
  // Every ```mermaid block renders through the hub's own component, with the hub's colors.
  turbopack: {
    resolveAlias: { '@theguild/remark-mermaid/mermaid': './src/components/Mermaid.jsx' }
  },
  async redirects() {
    return movedPages.map((r) => ({ ...r, permanent: true }))
  }
})
