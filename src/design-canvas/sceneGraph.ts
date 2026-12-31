// =============================================================================
// WF #4 — Agentic Design Canvas Scene Graph & Undoable Transaction Engine
// Inspired by Sheet (MIT SQLite/typed undoable MCP transactions), OpenPencil
// (live vector/layout + DESIGN.md sync), and Crystal (JSX-like text AST).
//
// Everything editable in the Studio / DialKit drawer lives here as typed,
// Git-diffable state — zero hardcoded magic numbers scattered in components.
// =============================================================================

export interface CanvasTokens {
  springStiffness: number
  springDamping: number
  shadowDepth: number
  borderRadius: number
  cardTiltIntensity: number
  themeWarmth: number
  sectionSpacing: number
  blueprintMode: boolean
}

export interface LayerNode {
  id: string
  name: string
  kind: 'section' | 'media-frame' | 'interactive' | 'overlay'
  visible: boolean
  editableTokens: Array<keyof CanvasTokens>
  componentRef: string
}

export interface CanvasTransaction {
  id: string
  timestamp: string
  type: 'SET_TOKEN' | 'TOGGLE_LAYER' | 'SET_BLUEPRINT' | 'APPLY_PRESET' | 'RESET'
  summary: string
  prevSnapshot: {
    tokens: CanvasTokens
    visibleLayers: Record<string, boolean>
  }
}

export interface CanvasPreset {
  id: string
  label: string
  description: string
  tokens: Partial<CanvasTokens>
}

export const DEFAULT_CANVAS_TOKENS: CanvasTokens = {
  springStiffness: 260,
  springDamping: 24,
  shadowDepth: 1,
  borderRadius: 18,
  cardTiltIntensity: 7,
  themeWarmth: 0.55,
  sectionSpacing: 1,
  blueprintMode: false,
}

export const CANVAS_PRESETS: CanvasPreset[] = [
  {
    id: 'golan-hearth',
    label: 'Golan Hearth',
    description: 'Default warm winter-evening timber & basalt lodge balance.',
    tokens: { ...DEFAULT_CANVAS_TOKENS },
  },
  {
    id: 'tactile-editorial',
    label: 'Soft Editorial',
    description: 'Higher warmth, softer shadows, rounder frames, calmer springs.',
    tokens: {
      springStiffness: 180,
      springDamping: 26,
      shadowDepth: 0.75,
      borderRadius: 24,
      cardTiltIntensity: 4,
      themeWarmth: 0.85,
      sectionSpacing: 1.15,
      blueprintMode: false,
    },
  },
  {
    id: 'snappy-arcade',
    label: 'Lively Lodge',
    description: 'Crisper detent springs, deeper elevation, livelier 3D card tilt.',
    tokens: {
      springStiffness: 380,
      springDamping: 20,
      shadowDepth: 1.35,
      borderRadius: 14,
      cardTiltIntensity: 11,
      themeWarmth: 0.4,
      sectionSpacing: 0.92,
      blueprintMode: false,
    },
  },
  {
    id: 'blueprint-ast',
    label: 'Blueprint AST',
    description: 'Peels rendered warmth back to show live scene-graph frames.',
    tokens: {
      blueprintMode: true,
      shadowDepth: 0.3,
      cardTiltIntensity: 2,
    },
  },
]

export const SCENE_LAYERS: LayerNode[] = [
  {
    id: 'hero-canvas',
    name: 'Hero · Golan Vista & Vignettes',
    kind: 'section',
    visible: true,
    editableTokens: ['borderRadius', 'shadowDepth', 'cardTiltIntensity', 'themeWarmth'],
    componentRef: '<HeroCanvas />',
  },
  {
    id: 'activity-pillars',
    name: 'Activity Pillars · layoutId Tabs',
    kind: 'interactive',
    visible: true,
    editableTokens: ['springStiffness', 'springDamping', 'cardTiltIntensity', 'borderRadius'],
    componentRef: '<ActivityShowcase />',
  },
  {
    id: 'package-builder',
    name: 'Party & Event Package Builder',
    kind: 'interactive',
    visible: true,
    editableTokens: ['springStiffness', 'springDamping', 'shadowDepth', 'borderRadius'],
    componentRef: '<PackageBuilder />',
  },
  {
    id: 'prices-hours',
    name: 'Pricing, Hours & Kosher Menu',
    kind: 'section',
    visible: true,
    editableTokens: ['sectionSpacing', 'borderRadius', 'shadowDepth'],
    componentRef: '<PricesAndMenu />',
  },
  {
    id: 'groups-community',
    name: 'Groups, IDF, Camps & About Us',
    kind: 'section',
    visible: true,
    editableTokens: ['themeWarmth', 'sectionSpacing', 'cardTiltIntensity'],
    componentRef: '<GroupsAndAbout />',
  },
  {
    id: 'contact-footer',
    name: 'Birthday Club, Contact & Map',
    kind: 'section',
    visible: true,
    editableTokens: ['borderRadius', 'shadowDepth'],
    componentRef: '<ContactAndFooter />',
  },
]

export const DEFAULT_VISIBLE_LAYERS: Record<string, boolean> = Object.fromEntries(
  SCENE_LAYERS.map((layer) => [layer.id, layer.visible]),
)

export function applyCanvasTokensToRoot(tokens: CanvasTokens): void {
  const root = document.documentElement
  root.style.setProperty('--canvas-radius', `${tokens.borderRadius}px`)
  root.style.setProperty('--canvas-shadow-depth', String(tokens.shadowDepth))
  root.style.setProperty('--canvas-spacing', String(tokens.sectionSpacing))
  root.style.setProperty('--canvas-warmth', String(tokens.themeWarmth))
  root.style.setProperty('--canvas-tilt-max', `${tokens.cardTiltIntensity}deg`)

  // Smoothly modulate parchment canvas warmth without leaving warm lodge palette
  const warmthOffset = Math.round((tokens.themeWarmth - 0.55) * 14)
  const r = Math.min(252, Math.max(236, 246 + warmthOffset))
  const g = Math.min(246, Math.max(228, 240 + Math.round(warmthOffset * 0.45)))
  const b = Math.min(238, Math.max(210, 228 - Math.round(warmthOffset * 1.1)))
  root.style.setProperty('--surface-canvas', `rgb(${r}, ${g}, ${b})`)

  root.dataset.blueprint = tokens.blueprintMode ? 'true' : 'false'
}

export function generateUnifiedGitDiff(
  baseline: CanvasTokens,
  current: CanvasTokens,
  baselineLayers: Record<string, boolean>,
  currentLayers: Record<string, boolean>,
): string {
  const lines: string[] = [
    'diff --git a/tokens.json b/tokens.json',
    '--- a/tokens.json',
    '+++ b/tokens.json',
    '@@ -42,10 +42,10 @@',
    '   "canvas": {',
  ]

  let changed = false
  ;(Object.keys(baseline) as Array<keyof CanvasTokens>).forEach((key) => {
    const a = baseline[key]
    const b = current[key]
    if (a !== b) {
      changed = true
      lines.push(`-    "${key}": ${JSON.stringify(a)},`)
      lines.push(`+    "${key}": ${JSON.stringify(b)},`)
    } else {
      lines.push(`     "${key}": ${JSON.stringify(b)},`)
    }
  })

  lines.push('   }')

  const layerChanges = Object.keys(baselineLayers).filter(
    (id) => baselineLayers[id] !== currentLayers[id],
  )
  if (layerChanges.length > 0) {
    changed = true
    lines.push('diff --git a/src/design-canvas/sceneGraph.ts b/src/design-canvas/sceneGraph.ts')
    lines.push('@@ layer visibility @@')
    layerChanges.forEach((id) => {
      lines.push(`-  { id: "${id}", visible: ${baselineLayers[id]} }`)
      lines.push(`+  { id: "${id}", visible: ${currentLayers[id]} }`)
    })
  }

  if (!changed) {
    return '// No uncommitted edits vs default DESIGN.md scene graph.'
  }

  return lines.join('\n')
}

export function generateDesignMdPatch(tokens: CanvasTokens): string {
  return [
    '## Live Tuned Token Snapshot (WF #4 Studio)',
    `- Spring physics: \`{ stiffness: ${tokens.springStiffness}, damping: ${tokens.springDamping}, mass: 0.9 }\``,
    `- Shadow depth multiplier: \`${tokens.shadowDepth.toFixed(2)}\``,
    `- Corner radius: \`${tokens.borderRadius}px\``,
    `- 3D card tilt max: \`${tokens.cardTiltIntensity}deg\``,
    `- Theme warmth: \`${Math.round(tokens.themeWarmth * 100)}%\``,
    `- Section spacing scale: \`${tokens.sectionSpacing.toFixed(2)}x\``,
    `- Blueprint AST peel mode: \`${tokens.blueprintMode ? 'on' : 'off'}\``,
  ].join('\n')
}
