import { Tilt } from '@/components/ui/tilt'
import { useCanvas } from '@/design-canvas/CanvasProvider'
import type { Lang, MediaAsset } from '@/data/siteConfig'
import { cn } from '@/lib/utils'

interface VignettePhotoProps {
  asset: MediaAsset
  lang: Lang
  aspectClass?: string
  accent?: 'none' | 'vr' | 'laser' | 'warm'
  className?: string
  showCaption?: boolean
  astLabel?: string
  priority?: boolean
}

export function VignettePhoto({
  asset,
  lang,
  aspectClass = 'aspect-[4/3]',
  accent = 'none',
  className,
  showCaption = true,
  astLabel,
  priority = false,
}: VignettePhotoProps) {
  const { tokens } = useCanvas()

  const accentStyle =
    accent === 'vr'
      ? 'ring-2 ring-[#22d3ee]/45 shadow-[0_22px_50px_-14px_rgba(34,211,238,0.28),0_14px_30px_-10px_rgba(139,92,246,0.25)]'
      : accent === 'laser'
        ? 'ring-2 ring-[#c9852e]/50 shadow-[0_22px_50px_-14px_rgba(201,133,46,0.34),0_12px_28px_-12px_rgba(139,92,246,0.22)]'
        : accent === 'warm'
          ? 'ring-1 ring-[#c9852e]/25'
          : ''

  return (
    <Tilt
      rotationFactor={tokens.cardTiltIntensity}
      springOptions={{
        stiffness: tokens.springStiffness,
        damping: tokens.springDamping,
        mass: 0.9,
      }}
      className={cn('group relative will-change-transform', className)}
    >
      <figure
        className={cn(
          'lodge-frame blueprint-layer bg-[#241e19]',
          aspectClass,
          accentStyle,
        )}
      >
        <img
          src={asset.src}
          alt={asset.alt[lang]}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          className="h-full w-full object-cover"
        />

        {/* Soft lodge vignette edge — never hides the venue photo */}
        <div
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute inset-0',
            accent === 'vr'
              ? 'bg-[radial-gradient(ellipse_at_center,transparent_58%,rgba(19,28,38,0.42)_100%)]'
              : accent === 'laser'
                ? 'bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(28,18,16,0.46)_100%)]'
                : 'bg-[radial-gradient(ellipse_at_center,transparent_62%,rgba(28,21,15,0.28)_100%)]',
          )}
        />

        {/* Subtle framed bottom caption */}
        {showCaption && (
          <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1a1410]/82 via-[#1a1410]/40 to-transparent px-4 pt-8 pb-3 text-sm font-medium text-[#faf6ee]">
            <span className="inline-flex items-center gap-2">
              {accent === 'vr' && (
                <span className="size-2 rounded-full bg-[#22d3ee]" aria-hidden="true" />
              )}
              {accent === 'laser' && (
                <span className="size-2 rounded-full bg-[#e3a74f]" aria-hidden="true" />
              )}
              {asset.caption[lang]}
            </span>
          </figcaption>
        )}

        {/* Blueprint AST overlay tag (visible ONLY in WF #4 Blueprint mode) */}
        {tokens.blueprintMode && (
          <div className="pointer-events-none absolute top-2.5 start-2.5 rounded-md bg-[#1f1a16]/90 px-2 py-1 font-mono text-[10px] font-medium text-[#e3a74f]">
            {astLabel ?? `<Vignette src="${asset.source}" r="${tokens.borderRadius}px" />`}
          </div>
        )}
      </figure>
    </Tilt>
  )
}
