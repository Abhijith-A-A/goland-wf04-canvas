import { useCallback, useEffect, useRef, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { Toaster } from '@/components/ui/sonner'
import { TooltipProvider } from '@/components/ui/tooltip'
import { CanvasProvider, useCanvas } from '@/design-canvas/CanvasProvider'
import { StudioDrawer } from '@/components/canvas-studio/StudioDrawer'
import { MobileThumbDock } from '@/components/lodge/MobileThumbDock'
import { HeaderNav } from '@/components/sections/HeaderNav'
import { HeroCanvas } from '@/components/sections/HeroCanvas'
import { ActivityShowcase } from '@/components/sections/ActivityShowcase'
import { PackageBuilder } from '@/components/sections/PackageBuilder'
import { PricesAndMenu } from '@/components/sections/PricesAndMenu'
import { GroupsAndAbout } from '@/components/sections/GroupsAndAbout'
import { ContactAndFooter } from '@/components/sections/ContactAndFooter'
import type { Lang } from '@/data/siteConfig'

gsap.registerPlugin(ScrollTrigger)

declare global {
  interface Window {
    __motionQA?: {
      seek: (progress: number) => void
      getState: () => {
        progress: number
        scrollY: number
        maxScroll: number
        lang: Lang
        dir: 'ltr' | 'rtl'
        blueprint: boolean
      }
      reset: () => void
    }
  }
}

function getInitialLang(): Lang {
  if (typeof window === 'undefined') return 'en'
  const param = new URLSearchParams(window.location.search).get('lang')
  if (param === 'he' || param === 'en') return param
  const stored = window.localStorage.getItem('goland-lang')
  if (stored === 'he' || stored === 'en') return stored
  return 'en'
}

function GoLandCanvasApp() {
  const [lang, setLang] = useState<Lang>(getInitialLang)
  const [selectedPackageId, setSelectedPackageId] = useState<'birthday' | 'barmitzvah' | 'corporate'>('birthday')
  const [prefillMessage, setPrefillMessage] = useState('')
  const [prefillType, setPrefillType] = useState('')
  const lenisRef = useRef<Lenis | null>(null)
  const { tokens, visibleLayers, setToken } = useCanvas()

  const dir: 'ltr' | 'rtl' = lang === 'he' ? 'rtl' : 'ltr'

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = dir
    window.localStorage.setItem('goland-lang', lang)
  }, [lang, dir])

  // Lenis smooth scroll synced cleanly with GSAP ScrollTrigger (disabled under reduced-motion)
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })
    lenisRef.current = lenis

    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  // Gentle GSAP ScrollTrigger reveal polish on major bands (respects reduced-motion)
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.gsap-band').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0.92, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              end: 'top 55%',
              toggleActions: 'play none none reverse',
            },
          },
        )
      })
    })

    return () => ctx.revert()
  }, [visibleLayers])

  // Deterministic Browser Motion QA Hook
  useEffect(() => {
    window.__motionQA = {
      seek: (progress: number) => {
        const clamped = Math.max(0, Math.min(1, progress))
        const maxScroll = Math.max(
          0,
          document.documentElement.scrollHeight - window.innerHeight,
        )
        const targetY = Math.round(maxScroll * clamped)
        if (lenisRef.current) {
          lenisRef.current.scrollTo(targetY, { immediate: true })
        }
        window.scrollTo({ top: targetY, behavior: 'instant' as ScrollBehavior })
        ScrollTrigger.update()
      },
      getState: () => {
        const maxScroll = Math.max(
          1,
          document.documentElement.scrollHeight - window.innerHeight,
        )
        return {
          progress: Number((window.scrollY / maxScroll).toFixed(3)),
          scrollY: Math.round(window.scrollY),
          maxScroll,
          lang,
          dir,
          blueprint: tokens.blueprintMode,
        }
      },
      reset: () => {
        setToken('blueprintMode', false, 'QA reset')
        if (lenisRef.current) {
          lenisRef.current.scrollTo(0, { immediate: true })
        }
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
      },
    }
    return () => {
      delete window.__motionQA
    }
  }, [lang, dir, tokens.blueprintMode, setToken])

  const handleNavigate = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId)
    if (!el) return
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -72, duration: 0.9 })
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [])

  const handleOpenInquiry = useCallback(
    (presetText: string, partyType = '') => {
      setPrefillMessage(presetText)
      setPrefillType(partyType)
      handleNavigate('contact')
    },
    [handleNavigate],
  )

  const handleJumpToPackages = useCallback(
    (pkg?: 'birthday' | 'barmitzvah' | 'corporate') => {
      if (pkg) setSelectedPackageId(pkg)
      handleNavigate('packages')
    },
    [handleNavigate],
  )

  const toggleLang = useCallback(() => {
    setLang((prev) => (prev === 'en' ? 'he' : 'en'))
  }, [])

  return (
    <div dir={dir} className="min-h-screen bg-[var(--surface-canvas)] text-[var(--ink-primary)] overflow-x-clip">
      <HeaderNav
        lang={lang}
        onToggleLang={toggleLang}
        onNavigate={handleNavigate}
        onOpenInquiry={handleOpenInquiry}
      />

      <main>
        {visibleLayers['hero-canvas'] !== false && (
          <HeroCanvas lang={lang} onNavigate={handleNavigate} />
        )}

        {visibleLayers['activity-pillars'] !== false && (
          <div className="gsap-band">
            <ActivityShowcase
              lang={lang}
              onJumpToPackages={handleJumpToPackages}
              onOpenInquiry={handleOpenInquiry}
              onJumpToMenu={() => handleNavigate('food-bar')}
            />
          </div>
        )}

        {visibleLayers['package-builder'] !== false && (
          <div className="gsap-band">
            <PackageBuilder
              lang={lang}
              selectedPackageId={selectedPackageId}
              onSelectPackageId={setSelectedPackageId}
              onSendPlan={(summary, type) => handleOpenInquiry(summary, type)}
            />
          </div>
        )}

        {visibleLayers['prices-hours'] !== false && (
          <div className="gsap-band">
            <PricesAndMenu lang={lang} />
          </div>
        )}

        {visibleLayers['groups-community'] !== false && (
          <div className="gsap-band">
            <GroupsAndAbout lang={lang} onOpenInquiry={handleOpenInquiry} />
          </div>
        )}

        {visibleLayers['contact-footer'] !== false && (
          <ContactAndFooter
            lang={lang}
            prefillMessage={prefillMessage}
            prefillType={prefillType}
            onNavigate={handleNavigate}
          />
        )}
      </main>

      <MobileThumbDock lang={lang} onNavigate={handleNavigate} />
      <StudioDrawer dir={dir} />
      <Toaster position={dir === 'rtl' ? 'top-left' : 'top-right'} richColors />
    </div>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <TooltipProvider>
        <CanvasProvider>
          <GoLandCanvasApp />
        </CanvasProvider>
      </TooltipProvider>
    </MotionConfig>
  )
}
