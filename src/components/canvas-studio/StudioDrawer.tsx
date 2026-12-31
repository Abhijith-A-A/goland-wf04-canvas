import { useState } from 'react'
import {
  Check,
  Code2,
  Copy,
  Download,
  Eye,
  EyeOff,
  Layers,
  Redo2,
  RotateCcw,
  SlidersHorizontal,
  Undo2,
} from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { Slider } from '@/components/ui/slider'
import { Switch } from '@/components/ui/switch'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useCanvas } from '@/design-canvas/CanvasProvider'
import { CANVAS_PRESETS, SCENE_LAYERS } from '@/design-canvas/sceneGraph'
import { cn } from '@/lib/utils'

interface StudioDrawerProps {
  dir: 'ltr' | 'rtl'
}

export function StudioDrawer({ dir }: StudioDrawerProps) {
  const {
    tokens,
    visibleLayers,
    history,
    future,
    studioOpen,
    setStudioOpen,
    setToken,
    toggleLayer,
    applyPreset,
    undo,
    redo,
    reset,
    getGitDiff,
    getDesignMdPatch,
    getSnapshotJson,
    hasChanges,
  } = useCanvas()

  const [copiedKey, setCopiedKey] = useState<string | null>(null)

  const handleCopy = async (label: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedKey(label)
      toast.success(`${label} copied to clipboard`)
      setTimeout(() => setCopiedKey(null), 1800)
    } catch {
      toast.error('Clipboard permission blocked in this browser.')
    }
  }

  const handleDownloadJson = () => {
    const blob = new Blob([getSnapshotJson()], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'goland-canvas-tokens.json'
    a.click()
    URL.revokeObjectURL(url)
    toast.success('Downloaded goland-canvas-tokens.json')
  }

  const gitDiffText = getGitDiff()
  const jsonText = getSnapshotJson()
  const designMdText = getDesignMdPatch()

  return (
    <Sheet open={studioOpen} onOpenChange={setStudioOpen}>
      {/* Unobtrusive floating toggle badge — tucked neatly opposite WhatsApp & above mobile dock */}
      <SheetTrigger asChild>
        <button
          type="button"
          data-testid="studio-trigger"
          aria-label="Open WF #4 Live Canvas & Motion Studio"
          className={cn(
            'fixed z-40 inline-flex h-9 items-center gap-1.5 rounded-full bg-[#1f1a16]/92 px-3 text-xs font-semibold tracking-wide text-[#faf6ee] shadow-[0_10px_28px_-8px_rgba(0,0,0,0.45)] backdrop-blur-md hover:bg-[#2f4f3a] press-detent cursor-pointer md:h-11 md:gap-2 md:px-3.5',
            'bottom-20 md:bottom-5 start-4',
            hasChanges && 'ring-2 ring-[#e3a74f]',
          )}
        >
          <SlidersHorizontal className="size-3.5 text-[#e3a74f]" />
          <span className="font-mono text-[11px]">Studio</span>
          {history.length > 0 && (
            <span className="inline-flex size-5 items-center justify-center rounded-full bg-[#e3a74f] font-mono text-[10px] font-bold text-[#1f1a16]">
              {history.length}
            </span>
          )}
        </button>
      </SheetTrigger>

      <SheetContent
        side={dir === 'rtl' ? 'left' : 'right'}
        dir="ltr"
        className="w-[340px] sm:w-[400px] border-[#362a1f]/15 bg-[#faf6ee] p-0 text-[#221c16] flex flex-col"
      >
        <SheetHeader className="border-b border-[#362a1f]/12 bg-[#efe7d8] px-5 pt-5 pb-4 text-left">
          <div className="flex items-center justify-between gap-2 pe-6">
            <SheetTitle className="font-display text-lg font-bold text-[#221c16] flex items-center gap-2">
              <Layers className="size-4 text-[#2f4f3a]" />
              Canvas Studio
            </SheetTitle>
            <span className="rounded-full bg-[#2f4f3a]/12 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#2f4f3a]">
              WF #4 AST
            </span>
          </div>
          <SheetDescription className="text-xs text-[#5b5044]">
            Live DialKit inspector for <code className="font-mono text-[11px]">sceneGraph.ts</code> &amp;{' '}
            <code className="font-mono text-[11px]">tokens.json</code> — undoable typed transactions.
          </SheetDescription>

          {/* Undo / Redo / Reset toolbar */}
          <div className="flex items-center gap-2 pt-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={history.length === 0}
              onClick={undo}
              className="h-8 rounded-full border-[#362a1f]/20 bg-[#faf6ee] px-3 text-xs press-detent"
            >
              <Undo2 className="size-3.5" data-icon="inline-start" />
              Undo ({history.length})
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={future.length === 0}
              onClick={redo}
              className="h-8 rounded-full border-[#362a1f]/20 bg-[#faf6ee] px-3 text-xs press-detent"
            >
              <Redo2 className="size-3.5" data-icon="inline-start" />
              Redo
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              disabled={!hasChanges}
              onClick={reset}
              className="ms-auto h-8 rounded-full px-2.5 text-xs text-[#a64628] hover:bg-[#a64628]/10 press-detent"
            >
              <RotateCcw className="size-3.5" data-icon="inline-start" />
              Reset
            </Button>
          </div>
        </SheetHeader>

        <Tabs defaultValue="controls" className="flex flex-1 flex-col overflow-hidden">
          <div className="px-5 pt-3">
            <TabsList className="grid w-full grid-cols-3 bg-[#efe7d8]">
              <TabsTrigger value="controls" className="text-xs">Dials</TabsTrigger>
              <TabsTrigger value="layers" className="text-xs">Layers</TabsTrigger>
              <TabsTrigger value="export" className="text-xs">Git Diff</TabsTrigger>
            </TabsList>
          </div>

          <ScrollArea className="flex-1 px-5 py-4">
            <TabsContent value="controls" className="mt-0 flex flex-col gap-5">
              {/* Blueprint Peel Switch */}
              <div className="flex items-center justify-between gap-3 rounded-xl bg-[#efe7d8] p-3.5">
                <div className="flex flex-col gap-0.5">
                  <Label htmlFor="blueprint-peel" className="text-xs font-semibold text-[#221c16]">
                    Blueprint AST Peel
                  </Label>
                  <span className="text-[11px] text-[#5b5044]">
                    Peel warmth to inspect dashed frames &amp; node refs
                  </span>
                </div>
                <Switch
                  id="blueprint-peel"
                  checked={tokens.blueprintMode}
                  onCheckedChange={(checked) =>
                    setToken('blueprintMode', checked, checked ? 'Enable Blueprint AST peel' : 'Restore Warm Lodge render')
                  }
                />
              </div>

              {/* Quick presets */}
              <div className="flex flex-col gap-2">
                <span className="font-mono text-[11px] font-medium text-[#5b5044]">
                  Scene Presets
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {CANVAS_PRESETS.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => applyPreset(preset.id)}
                      className="rounded-xl bg-[#efe7d8] px-3 py-2 text-left transition-colors hover:bg-[#e4d8c2] press-detent cursor-pointer"
                    >
                      <div className="text-xs font-semibold text-[#221c16]">{preset.label}</div>
                      <div className="mt-0.5 text-[10px] leading-tight text-[#5b5044] line-clamp-2">
                        {preset.description}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <Separator className="bg-[#362a1f]/12" />

              {/* DialKit sliders */}
              <div className="flex flex-col gap-4">
                <DialSlider
                  label="Spring Stiffness"
                  valueLabel={`${tokens.springStiffness}`}
                  value={tokens.springStiffness}
                  min={100}
                  max={480}
                  step={10}
                  onChange={(v) => setToken('springStiffness', v)}
                />
                <DialSlider
                  label="Spring Damping"
                  valueLabel={`${tokens.springDamping}`}
                  value={tokens.springDamping}
                  min={12}
                  max={40}
                  step={1}
                  onChange={(v) => setToken('springDamping', v)}
                />
                <DialSlider
                  label="Shadow Depth"
                  valueLabel={`${tokens.shadowDepth.toFixed(2)}×`}
                  value={tokens.shadowDepth}
                  min={0.2}
                  max={1.6}
                  step={0.05}
                  onChange={(v) => setToken('shadowDepth', v)}
                />
                <DialSlider
                  label="Border Radius"
                  valueLabel={`${tokens.borderRadius}px`}
                  value={tokens.borderRadius}
                  min={6}
                  max={28}
                  step={1}
                  onChange={(v) => setToken('borderRadius', v)}
                />
                <DialSlider
                  label="Card Tilt Intensity"
                  valueLabel={`${tokens.cardTiltIntensity}°`}
                  value={tokens.cardTiltIntensity}
                  min={0}
                  max={14}
                  step={1}
                  onChange={(v) => setToken('cardTiltIntensity', v)}
                />
                <DialSlider
                  label="Theme Warmth"
                  valueLabel={`${Math.round(tokens.themeWarmth * 100)}%`}
                  value={tokens.themeWarmth}
                  min={0}
                  max={1}
                  step={0.05}
                  onChange={(v) => setToken('themeWarmth', v)}
                />
                <DialSlider
                  label="Section Spacing"
                  valueLabel={`${tokens.sectionSpacing.toFixed(2)}×`}
                  value={tokens.sectionSpacing}
                  min={0.8}
                  max={1.25}
                  step={0.05}
                  onChange={(v) => setToken('sectionSpacing', v)}
                />
              </div>
            </TabsContent>

            <TabsContent value="layers" className="mt-0 flex flex-col gap-3">
              <div className="flex flex-col gap-2">
                {SCENE_LAYERS.map((layer) => {
                  const isVisible = visibleLayers[layer.id] !== false
                  return (
                    <div
                      key={layer.id}
                      className={cn(
                        'flex items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 transition-colors',
                        isVisible ? 'bg-[#efe7d8]' : 'bg-[#e4d8c2]/45 opacity-65',
                      )}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-xs font-semibold text-[#221c16]">
                          {layer.name}
                        </div>
                        <div className="font-mono text-[10px] text-[#5b5044]">
                          {layer.componentRef} · {layer.kind}
                        </div>
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => toggleLayer(layer.id)}
                        aria-label={`${isVisible ? 'Hide' : 'Show'} ${layer.name}`}
                        className="size-8 rounded-full hover:bg-[#e4d8c2] press-detent"
                      >
                        {isVisible ? <Eye className="size-4 text-[#2f4f3a]" /> : <EyeOff className="size-4 text-[#5b5044]" />}
                      </Button>
                    </div>
                  )
                })}
              </div>

              <Separator className="bg-[#362a1f]/12" />

              <div className="flex flex-col gap-2">
                <span className="font-mono text-[11px] font-medium text-[#5b5044]">
                  Transaction History ({history.length})
                </span>
                {history.length === 0 ? (
                  <p className="rounded-xl bg-[#efe7d8]/60 p-3 text-xs text-[#5b5044]">
                    Adjust any dial or layer to record undoable typed transactions.
                  </p>
                ) : (
                  <div className="flex flex-col gap-1.5">
                    {history.slice(0, 8).map((tx) => (
                      <div
                        key={tx.id}
                        className="flex items-center justify-between gap-2 rounded-lg bg-[#efe7d8]/75 px-2.5 py-1.5 text-[11px]"
                      >
                        <span className="truncate text-[#221c16]">{tx.summary}</span>
                        <span className="shrink-0 font-mono text-[10px] text-[#5b5044]">
                          {tx.timestamp}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </TabsContent>

            <TabsContent value="export" className="mt-0 flex flex-col gap-4">
              <div className="flex flex-wrap gap-2">
                <Button
                  type="button"
                  size="sm"
                  onClick={handleDownloadJson}
                  className="h-9 rounded-full bg-[#2f4f3a] text-xs text-[#faf6ee] hover:bg-[#233c2c] press-detent"
                >
                  <Download className="size-3.5" data-icon="inline-start" />
                  Export JSON
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => handleCopy('Git Diff', gitDiffText)}
                  className="h-9 rounded-full border-[#362a1f]/20 bg-[#faf6ee] text-xs press-detent"
                >
                  {copiedKey === 'Git Diff' ? (
                    <Check className="size-3.5 text-[#2f4f3a]" data-icon="inline-start" />
                  ) : (
                    <Copy className="size-3.5" data-icon="inline-start" />
                  )}
                  Copy Diff
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => handleCopy('DESIGN.md', designMdText)}
                  className="h-9 rounded-full border-[#362a1f]/20 bg-[#faf6ee] text-xs press-detent"
                >
                  <Code2 className="size-3.5" data-icon="inline-start" />
                  DESIGN.md
                </Button>
              </div>

              <div className="flex flex-col gap-1.5">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#5b5044]">
                  Unified Git Diff
                </span>
                <pre className="max-h-48 overflow-auto rounded-xl bg-[#1f1a16] p-3 font-mono text-[10px] leading-relaxed text-[#e3d7c3]">
                  {gitDiffText}
                </pre>
              </div>

              <div className="flex flex-col gap-1.5">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#5b5044]">
                  Live tokens.json Snapshot
                </span>
                <pre className="max-h-44 overflow-auto rounded-xl bg-[#1f1a16] p-3 font-mono text-[10px] leading-relaxed text-[#c6e2cf]">
                  {jsonText}
                </pre>
              </div>
            </TabsContent>
          </ScrollArea>
        </Tabs>
      </SheetContent>
    </Sheet>
  )
}

interface DialSliderProps {
  label: string
  valueLabel: string
  value: number
  min: number
  max: number
  step: number
  onChange: (value: number) => void
}

function DialSlider({ label, valueLabel, value, min, max, step, onChange }: DialSliderProps) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between text-xs">
        <Label className="font-medium text-[#221c16]">{label}</Label>
        <span className="font-mono text-[11px] font-semibold tabular-nums text-[#2f4f3a]">
          {valueLabel}
        </span>
      </div>
      <Slider
        value={[value]}
        min={min}
        max={max}
        step={step}
        onValueChange={(vals) => {
          const next = vals[0]
          if (typeof next === 'number') onChange(next)
        }}
        className="cursor-pointer"
      />
    </div>
  )
}
