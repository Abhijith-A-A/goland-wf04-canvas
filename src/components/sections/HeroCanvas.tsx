import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowDownRight, CalendarHeart, Compass, Layers } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { BlurFade } from '@/components/ui/blur-fade'
import { Magnetic } from '@/components/ui/magnetic'
import { ShimmerButton } from '@/components/ui/shimmer-button'
import { VignettePhoto } from '@/components/lodge/VignettePhoto'
import { useCanvas } from '@/design-canvas/CanvasProvider'
import { COPY, MEDIA, type Lang } from '@/data/siteConfig'

interface HeroCanvasProps {
  lang: Lang
  onNavigate: (sectionId: string) => void
}

export function HeroCanvas({ lang, onNavigate }: HeroCanvasProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { tokens, setToken } = useCanvas()

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  // Gentle GPU-only parallax layers
  const vistaY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 42])
  const pinsY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -28])
  const oliveRotate = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 8])

  return (
    <section
      id="home"
      ref={sectionRef}
      className="parchment-canvas relative overflow-x-clip pt-5 pb-12 sm:pt-12 sm:pb-16 lg:pt-16 lg:pb-24"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Narrative Column */}
          <div className="flex flex-col gap-3.5 sm:gap-5 lg:col-span-6">
            <BlurFade delay={0.04} inView={false}>
              <h1 className="font-display text-[clamp(2.8rem,7vw,5.2rem)] font-black leading-[0.98] tracking-[-0.03em] text-[#221c16]">
                <span className="brand-mark">
                  GO<span className="text-[#c9852e]">.</span>Land<span className="text-[#c9852e]">.</span>
                </span>
              </h1>
            </BlurFade>

            <BlurFade delay={0.1} inView={false}>
              <p className="font-script-locale text-[clamp(1.75rem,4vw,2.65rem)] leading-[1.08] text-[#2f4f3a]">
                {COPY.tagline[lang]}
              </p>
            </BlurFade>

            <BlurFade delay={0.16} inView={false}>
              <p className="max-w-[54ch] text-base leading-relaxed text-[#3b3127] sm:text-lg">
                {COPY.hero.lead1[lang]}
              </p>
            </BlurFade>

            <BlurFade delay={0.22} inView={false}>
              <p className="max-w-[54ch] text-sm leading-relaxed text-[#5b5044] sm:text-base">
                {COPY.hero.lead2[lang]}
              </p>
            </BlurFade>

            {/* Primary Calls to Action — verbatim from brief */}
            <BlurFade delay={0.28} inView={false}>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Magnetic intensity={0.25} range={90}>
                  <ShimmerButton
                    type="button"
                    onClick={() => onNavigate('packages')}
                    background="#2f4f3a"
                    shimmerColor="#e3a74f"
                    shimmerDuration="3.6s"
                    className="h-12 px-6 text-sm font-bold shadow-[0_14px_30px_-10px_rgba(47,79,58,0.55)]"
                  >
                    <CalendarHeart className="me-2 size-4 text-[#e3a74f]" aria-hidden="true" />
                    {COPY.hero.ctaParty[lang]}
                  </ShimmerButton>
                </Magnetic>

                <Button
                  type="button"
                  size="lg"
                  onClick={() => onNavigate('groups')}
                  className="h-12 rounded-full bg-[#c9852e] px-5 text-sm font-bold text-[#1f1a16] shadow-[0_10px_24px_-10px_rgba(201,133,46,0.5)] hover:bg-[#b57524] press-detent"
                >
                  <Compass className="size-4" data-icon="inline-start" />
                  {COPY.hero.ctaEvent[lang]}
                </Button>

                <Button
                  type="button"
                  variant="ghost"
                  size="lg"
                  onClick={() => onNavigate('prices-hours')}
                  className="h-12 rounded-full px-4 text-sm font-semibold text-[#2f4f3a] hover:bg-[#e4d8c2]/70 press-detent"
                >
                  {COPY.hero.ctaPrices[lang]}
                  <ArrowDownRight className="size-4" data-icon="inline-end" />
                </Button>
              </div>
            </BlurFade>

            {/* Subtle WF #4 Architectural Peel Toggle */}
            <BlurFade delay={0.34} inView={false}>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() =>
                    setToken(
                      'blueprintMode',
                      !tokens.blueprintMode,
                      !tokens.blueprintMode ? 'Peel to Blueprint AST' : 'Return to Warm Lodge',
                    )
                  }
                  className="inline-flex items-center gap-2 rounded-full bg-[#efe7d8] px-3.5 py-2 text-xs font-medium text-[#5b5044] shadow-[0_4px_14px_-6px_rgba(34,24,15,0.2)] transition-colors hover:bg-[#e4d8c2] hover:text-[#221c16] press-detent cursor-pointer"
                >
                  <Layers className="size-3.5 text-[#2f4f3a]" aria-hidden="true" />
                  <span>
                    {tokens.blueprintMode
                      ? lang === 'he'
                        ? 'חזרה לתצוגת בקתה חמה'
                        : 'Restore Warm Lodge View'
                      : lang === 'he'
                        ? 'מצב שרטוט קנבס (WF #4)'
                        : 'Peel to Blueprint Canvas'}
                  </span>
                </button>
              </div>
            </BlurFade>
          </div>

          {/* Layered Architectural Vignette Composition (NO full-page backgrounds!) */}
          <div className="relative lg:col-span-6">
            {/* Hand-painted olive sprig ornament peeking gracefully over the frame corner */}
            <motion.img
              src={MEDIA.oliveSprig.src}
              alt=""
              aria-hidden="true"
              style={{ rotate: oliveRotate }}
              className="pointer-events-none absolute -top-9 -end-4 z-20 w-24 sm:-top-11 sm:-end-6 sm:w-32 mix-blend-multiply opacity-90 select-none"
            />

            {/* Primary framed vista: Golan golden hour */}
            <motion.div style={{ y: vistaY }} className="relative z-10">
              <VignettePhoto
                asset={MEDIA.golanHills}
                lang={lang}
                aspectClass="aspect-[16/10]"
                accent="warm"
                priority
                astLabel="<Layer id='golan-vista' parallax='42px' />"
              />
            </motion.div>

            {/* Secondary overlapping vignette: wooden bowling pins & lodge columns */}
            <div className="mt-4 grid grid-cols-12 gap-3 sm:gap-4 sm:-mt-14 sm:px-4 relative z-20">
              <motion.div style={{ y: pinsY }} className="col-span-7 sm:col-span-6">
                <VignettePhoto
                  asset={MEDIA.bowlingPins}
                  lang={lang}
                  aspectClass="aspect-[4/3]"
                  accent="warm"
                  astLabel="<Layer id='bowling-pins' depth='2' />"
                />
              </motion.div>

              {/* Warm tactile fact note tucked neatly beside photo */}
              <div className="col-span-5 sm:col-span-6 flex items-end">
                <div className="lodge-surface-bright blueprint-layer w-full p-3.5 sm:p-4">
                  <p className="font-display text-sm font-bold text-[#221c16] sm:text-base">
                    {lang === 'he' ? 'קניון דלק, קצרין' : 'Delek Mall, Katzrin'}
                  </p>
                  <p className="mt-1 text-xs leading-snug text-[#5b5044] sm:text-sm">
                    {lang === 'he'
                      ? '10 מסלולים · זירת VR · לייזר טאג דו-מפלסי · מטבח כשר גלאט'
                      : '10 lanes · VR arena · 2-level laser tag · Glatt kosher kitchen'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
