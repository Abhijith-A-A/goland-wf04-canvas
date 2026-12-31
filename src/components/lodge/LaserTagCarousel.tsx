import { useCallback, useEffect, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { VignettePhoto } from './VignettePhoto'
import type { Lang, MediaAsset } from '@/data/siteConfig'
import { cn } from '@/lib/utils'

interface LaserTagCarouselProps {
  slides: MediaAsset[]
  lang: Lang
}

export function LaserTagCarousel({ slides, lang }: LaserTagCarouselProps) {
  const isRtl = lang === 'he'
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    direction: isRtl ? 'rtl' : 'ltr',
    align: 'center',
  })
  const [selectedIndex, setSelectedIndex] = useState(0)

  const onSelect = useCallback(() => {
    if (!emblaApi) return
    setSelectedIndex(emblaApi.selectedScrollSnap())
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi) return
    onSelect()
    emblaApi.on('select', onSelect)
    emblaApi.on('reInit', onSelect)
    return () => {
      emblaApi.off('select', onSelect)
      emblaApi.off('reInit', onSelect)
    }
  }, [emblaApi, onSelect])

  useEffect(() => {
    if (emblaApi) {
      emblaApi.reInit({ loop: true, direction: isRtl ? 'rtl' : 'ltr', align: 'center' })
    }
  }, [emblaApi, isRtl])

  return (
    <div className="flex flex-col gap-3">
      <div ref={emblaRef} className="overflow-hidden rounded-[calc(var(--canvas-radius)*1.15)]">
        <div className="flex">
          {slides.map((asset, idx) => (
            <div key={asset.src} className="min-w-0 flex-[0_0_100%] px-1">
              <VignettePhoto
                asset={asset}
                lang={lang}
                accent="laser"
                aspectClass="aspect-[16/10]"
                astLabel={`<CarouselSlide index={${idx}} source="${asset.source}" />`}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 px-1">
        <div className="flex items-center gap-2" role="tablist" aria-label={lang === 'he' ? 'תמונות לייזר טאג' : 'Laser tag photos'}>
          {slides.map((asset, idx) => (
            <button
              key={asset.src}
              type="button"
              role="tab"
              aria-selected={idx === selectedIndex}
              aria-label={asset.caption[lang]}
              onClick={() => emblaApi?.scrollTo(idx)}
              className={cn(
                'h-2.5 rounded-full transition-[width,background-color] duration-200 press-detent cursor-pointer',
                idx === selectedIndex ? 'w-7 bg-[#c9852e]' : 'w-2.5 bg-[#5b5044]/30 hover:bg-[#5b5044]/55',
              )}
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={() => emblaApi?.scrollPrev()}
            aria-label={lang === 'he' ? 'תמונה קודמת' : 'Previous photo'}
            className="size-10 rounded-full border-[#362a1f]/20 bg-[#faf6ee] text-[#221c16] hover:bg-[#e4d8c2] press-detent"
          >
            {isRtl ? <ChevronRight className="size-4" /> : <ChevronLeft className="size-4" />}
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={() => emblaApi?.scrollNext()}
            aria-label={lang === 'he' ? 'תמונה הבאה' : 'Next photo'}
            className="size-10 rounded-full border-[#362a1f]/20 bg-[#faf6ee] text-[#221c16] hover:bg-[#e4d8c2] press-detent"
          >
            {isRtl ? <ChevronLeft className="size-4" /> : <ChevronRight className="size-4" />}
          </Button>
        </div>
      </div>
    </div>
  )
}
