import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import {
  applyCanvasTokensToRoot,
  CANVAS_PRESETS,
  DEFAULT_CANVAS_TOKENS,
  DEFAULT_VISIBLE_LAYERS,
  generateDesignMdPatch,
  generateUnifiedGitDiff,
  type CanvasTokens,
  type CanvasTransaction,
} from './sceneGraph'

interface CanvasContextValue {
  tokens: CanvasTokens
  visibleLayers: Record<string, boolean>
  history: CanvasTransaction[]
  future: CanvasTransaction[]
  studioOpen: boolean
  setStudioOpen: (open: boolean) => void
  setToken: <K extends keyof CanvasTokens>(key: K, value: CanvasTokens[K], label?: string) => void
  toggleLayer: (layerId: string) => void
  applyPreset: (presetId: string) => void
  undo: () => void
  redo: () => void
  reset: () => void
  getGitDiff: () => string
  getDesignMdPatch: () => string
  getSnapshotJson: () => string
  hasChanges: boolean
}

const CanvasContext = createContext<CanvasContextValue | null>(null)

function makeTxId() {
  return `tx-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`
}

function nowTime() {
  return new Date().toLocaleTimeString('en-GB', { hour12: false })
}

export function CanvasProvider({ children }: { children: React.ReactNode }) {
  const [tokens, setTokens] = useState<CanvasTokens>(DEFAULT_CANVAS_TOKENS)
  const [visibleLayers, setVisibleLayers] = useState<Record<string, boolean>>(
    DEFAULT_VISIBLE_LAYERS,
  )
  const [history, setHistory] = useState<CanvasTransaction[]>([])
  const [future, setFuture] = useState<CanvasTransaction[]>([])
  const [studioOpen, setStudioOpen] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false
    return new URLSearchParams(window.location.search).get('studio') === '1'
  })

  useEffect(() => {
    applyCanvasTokensToRoot(tokens)
  }, [tokens])

  const pushHistory = useCallback(
    (
      type: CanvasTransaction['type'],
      summary: string,
      prevTokens: CanvasTokens,
      prevLayers: Record<string, boolean>,
    ) => {
      const tx: CanvasTransaction = {
        id: makeTxId(),
        timestamp: nowTime(),
        type,
        summary,
        prevSnapshot: {
          tokens: { ...prevTokens },
          visibleLayers: { ...prevLayers },
        },
      }
      setHistory((prev) => [tx, ...prev].slice(0, 40))
      setFuture([])
    },
    [],
  )

  const setToken = useCallback(
    <K extends keyof CanvasTokens>(key: K, value: CanvasTokens[K], label?: string) => {
      setTokens((prev) => {
        if (prev[key] === value) return prev
        pushHistory(
          key === 'blueprintMode' ? 'SET_BLUEPRINT' : 'SET_TOKEN',
          label ?? `Set ${String(key)} → ${String(value)}`,
          prev,
          visibleLayers,
        )
        return { ...prev, [key]: value }
      })
    },
    [pushHistory, visibleLayers],
  )

  const toggleLayer = useCallback(
    (layerId: string) => {
      setVisibleLayers((prev) => {
        const nextVal = !prev[layerId]
        pushHistory(
          'TOGGLE_LAYER',
          `${nextVal ? 'Show' : 'Hide'} layer ${layerId}`,
          tokens,
          prev,
        )
        return { ...prev, [layerId]: nextVal }
      })
    },
    [pushHistory, tokens],
  )

  const applyPreset = useCallback(
    (presetId: string) => {
      const preset = CANVAS_PRESETS.find((p) => p.id === presetId)
      if (!preset) return
      setTokens((prev) => {
        pushHistory('APPLY_PRESET', `Apply preset "${preset.label}"`, prev, visibleLayers)
        return { ...prev, ...preset.tokens }
      })
    },
    [pushHistory, visibleLayers],
  )

  const undo = useCallback(() => {
    setHistory((prevHist) => {
      if (prevHist.length === 0) return prevHist
      const [latest, ...rest] = prevHist
      const redoTx: CanvasTransaction = {
        ...latest,
        summary: `Redo: ${latest.summary}`,
        prevSnapshot: {
          tokens: { ...tokens },
          visibleLayers: { ...visibleLayers },
        },
      }
      setFuture((f) => [redoTx, ...f].slice(0, 40))
      setTokens(latest.prevSnapshot.tokens)
      setVisibleLayers(latest.prevSnapshot.visibleLayers)
      return rest
    })
  }, [tokens, visibleLayers])

  const redo = useCallback(() => {
    setFuture((prevFut) => {
      if (prevFut.length === 0) return prevFut
      const [nextTx, ...rest] = prevFut
      const undoTx: CanvasTransaction = {
        ...nextTx,
        summary: nextTx.summary.replace(/^Redo:\s*/, ''),
        prevSnapshot: {
          tokens: { ...tokens },
          visibleLayers: { ...visibleLayers },
        },
      }
      setHistory((h) => [undoTx, ...h].slice(0, 40))
      setTokens(nextTx.prevSnapshot.tokens)
      setVisibleLayers(nextTx.prevSnapshot.visibleLayers)
      return rest
    })
  }, [tokens, visibleLayers])

  const reset = useCallback(() => {
    pushHistory('RESET', 'Reset canvas to DESIGN.md defaults', tokens, visibleLayers)
    setTokens(DEFAULT_CANVAS_TOKENS)
    setVisibleLayers(DEFAULT_VISIBLE_LAYERS)
  }, [pushHistory, tokens, visibleLayers])

  const getGitDiff = useCallback(
    () =>
      generateUnifiedGitDiff(
        DEFAULT_CANVAS_TOKENS,
        tokens,
        DEFAULT_VISIBLE_LAYERS,
        visibleLayers,
      ),
    [tokens, visibleLayers],
  )

  const getDesignMdPatch = useCallback(() => generateDesignMdPatch(tokens), [tokens])

  const getSnapshotJson = useCallback(
    () =>
      JSON.stringify(
        {
          workflow: 'WF04-Agentic-Canvas',
          brand: 'GO.Land',
          timestamp: new Date().toISOString(),
          tokens,
          visibleLayers,
        },
        null,
        2,
      ),
    [tokens, visibleLayers],
  )

  const hasChanges = useMemo(() => {
    const tokenChanged = (Object.keys(DEFAULT_CANVAS_TOKENS) as Array<keyof CanvasTokens>).some(
      (k) => tokens[k] !== DEFAULT_CANVAS_TOKENS[k],
    )
    const layerChanged = Object.keys(DEFAULT_VISIBLE_LAYERS).some(
      (k) => visibleLayers[k] !== DEFAULT_VISIBLE_LAYERS[k],
    )
    return tokenChanged || layerChanged
  }, [tokens, visibleLayers])

  const value = useMemo<CanvasContextValue>(
    () => ({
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
    }),
    [
      tokens,
      visibleLayers,
      history,
      future,
      studioOpen,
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
    ],
  )

  return <CanvasContext.Provider value={value}>{children}</CanvasContext.Provider>
}

export function useCanvas() {
  const ctx = useContext(CanvasContext)
  if (!ctx) throw new Error('useCanvas must be used inside CanvasProvider')
  return ctx
}
