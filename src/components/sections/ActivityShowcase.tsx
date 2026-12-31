import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  Cake,
  Crosshair,
  Headset,
  UtensilsCrossed,
  Disc3,
  Check,
  Sparkles,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { CardBody, CardContainer, CardItem } from '@/components/ui/3d-card'
import { MagicCard } from '@/components/ui/magic-card'
import { LaserTagCarousel } from '@/components/lodge/LaserTagCarousel'
import { VignettePhoto } from '@/components/lodge/VignettePhoto'
import { useCanvas } from '@/design-canvas/CanvasProvider'
import { COPY, MEDIA, SITE_CONFIG, type ActivityKey, type Lang } from '@/data/siteConfig'
import { cn } from '@/lib/utils'

interface ActivityShowcaseProps {
  lang: Lang
  onJumpToPackages: (pkg?: 'birthday' | 'barmitzvah' | 'corporate') => void
  onOpenInquiry: (preset: string) => void
  onJumpToMenu: () => void
}

const ICONS: Record<ActivityKey, typeof Disc3> = {
  bowling: Disc3,
  vr: Headset,
  'laser-tag': Crosshair,
  parties: Cake,
  'food-bar': UtensilsCrossed,
}

export function ActivityShowcase({
  lang,
  onJumpToPackages,
  onOpenInquiry,
  onJumpToMenu,
}: ActivityShowcaseProps) {
  const [active, setActive] = useState<ActivityKey>('bowling')
  const { tokens } = useCanvas()
  const reduce = useReducedMotion()

  return (
    <section id="activities" className="parchment-canvas section-rhythm relative overflow-x-clip">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        {/* Heading & Intro verbatim from brief */}
        <div className="flex flex-col gap-3 max-w-2xl">
          <h2 className="font-display text-[clamp(2rem,4.6vw,3.3rem)] font-black tracking-[-0.025em] text-[#221c16] leading-[1.06]">
            {COPY.activities.heading[lang]}
          </h2>
          <p className="text-base leading-relaxed text-[#5b5044] sm:text-lg">
            {COPY.activities.intro[lang]}
          </p>
        </div>

        {/* Shared-element layoutId tab rail — smooth horizontal scroll on 390px */}
        <div
          role="tablist"
          aria-label={lang === 'he' ? 'פעילויות GO.Land' : 'GO.Land Activities'}
          className="mt-7 flex gap-2 overflow-x-auto pb-2 no-scrollbar"
        >
          {COPY.activities.tabs.map((tab) => {
            const Icon = ICONS[tab.id]
            const isSelected = active === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                data-testid={`activity-tab-${tab.id}`}
                aria-selected={isSelected}
                onClick={() => setActive(tab.id)}
                className={cn(
                  'relative inline-flex h-12 shrink-0 items-center gap-2 rounded-full bg-[#efe7d8] px-5 text-sm font-semibold transition-colors duration-200 cursor-pointer press-detent',
                  isSelected
                    ? 'text-[#faf6ee]'
                    : 'text-[#3b3127] hover:bg-[#e4d8c2]',
                )}
              >
                {isSelected && (
                  <motion.span
                    layoutId="active-pillar-pill"
                    transition={reduce ? { duration: 0.01 } : { type: 'spring', stiffness: Math.max(tokens.springStiffness, 360), damping: Math.max(tokens.springDamping, 30), mass: 0.7 }}
                    className={cn(
                      'absolute inset-0 z-10 rounded-full',
                      tab.id === 'vr'
                        ? 'bg-[#1a2f3a] shadow-[0_8px_22px_-8px_rgba(34,211,238,0.55)]'
                        : tab.id === 'laser-tag'
                          ? 'bg-[#2a1f1b] shadow-[0_8px_22px_-8px_rgba(201,133,46,0.55)]'
                          : 'bg-[#2f4f3a] shadow-[0_8px_20px_-8px_rgba(47,79,58,0.5)]',
                    )}
                    aria-hidden="true"
                  />
                )}
                <Icon className="relative z-20 size-4 shrink-0" aria-hidden="true" />
                <span className="relative z-20 whitespace-nowrap">{tab.label[lang]}</span>
              </button>
            )
          })}
        </div>

        {/* Animated Shared-Element Activity Panel */}
        <div className="mt-8 blueprint-layer rounded-[calc(var(--canvas-radius)*1.2)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.985 }}
              transition={reduce ? { duration: 0.15 } : { duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
              className="lodge-surface-bright p-5 sm:p-8 lg:p-10"
            >
              {active === 'bowling' && (
                <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
                  <div className="flex flex-col gap-5 lg:col-span-6">
                    <div>
                      <p className="font-script-locale text-2xl sm:text-3xl text-[#2f4f3a]">
                        {COPY.activities.bowling.sub[lang]}
                      </p>
                      <p className="mt-3 text-base leading-relaxed text-[#3b3127]">
                        {COPY.activities.bowling.body[lang]}
                      </p>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      {COPY.activities.bowling.specials.map((special) => (
                        <MagicCard
                          key={special.id}
                          gradientColor="rgba(201, 133, 46, 0.18)"
                          gradientFrom="#c9852e"
                          gradientTo="#2f4f3a"
                          className="rounded-2xl bg-[#efe7d8] p-4"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="font-display text-sm font-bold text-[#221c16]">
                              {special.title[lang]}
                            </h3>
                            <span className="shrink-0 rounded-full bg-[#2f4f3a] px-2.5 py-0.5 font-display text-[11px] font-bold tabular-nums text-[#faf6ee]">
                              {special.price}
                            </span>
                          </div>
                          <p className="mt-2 text-xs leading-relaxed text-[#5b5044]">
                            {special.desc[lang]}
                          </p>
                        </MagicCard>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col gap-4 lg:col-span-6">
                    <VignettePhoto
                      asset={MEDIA.bowlingLanes}
                      lang={lang}
                      aspectClass="aspect-[16/10]"
                      accent="warm"
                      priority
                      astLabel="<PhotoSlot id='bowling-lanes' source='venue' />"
                    />
                    <div className="flex flex-wrap gap-3">
                      <Button
                        type="button"
                        onClick={() => onOpenInquiry('Bowling lane reservation')}
                        className="h-12 rounded-full bg-[#2f4f3a] px-6 text-sm font-semibold text-[#faf6ee] hover:bg-[#233c2c] press-detent"
                      >
                        {lang === 'he' ? 'הזמנת מסלול' : 'Reserve a Lane'}
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => onJumpToPackages('birthday')}
                        className="h-12 rounded-full border-[#362a1f]/20 bg-[#faf6ee] px-5 text-sm font-semibold press-detent"
                      >
                        {lang === 'he' ? 'באולינג למסיבה' : 'Add to a Party'}
                      </Button>
                    </div>
                  </div>
                </div>
              )}

              {active === 'vr' && (
                <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                  <div className="flex flex-col gap-5 lg:col-span-6">
                    <div>
                      <p className="font-script-locale text-2xl sm:text-3xl text-[#1e5f74]">
                        {COPY.activities.vr.sub[lang]}
                      </p>
                      <p className="mt-2 text-base font-semibold text-[#221c16]">
                        {COPY.activities.vr.pillarCopy[lang]}
                      </p>
                      <p className="mt-3 text-base leading-relaxed text-[#3b3127]">
                        {COPY.activities.vr.body[lang]}
                      </p>
                    </div>

                    {/* Aceternity 3D Card — framed neon cyan/violet accent ONLY inside VR bezel */}
                    <CardContainer containerClassName="py-2 w-full justify-start" className="w-full">
                      <CardBody className="h-auto w-full rounded-2xl bg-[#18222c] p-5 text-[#faf6ee] ring-2 ring-[#22d3ee]/45 shadow-[0_20px_46px_-18px_rgba(34,211,238,0.35)]">
                        <CardItem translateZ="28" className="flex w-full items-center justify-between">
                          <span className="font-display text-base font-bold text-[#faf6ee]">
                            {lang === 'he' ? 'נתוני משחק' : 'VR Session Specs'}
                          </span>
                          <Badge className="bg-[#22d3ee]/18 text-[#7ee8fa] border-0">
                            {lang === 'he' ? 'עד 6 שחקנים' : 'Up to 6 players'}
                          </Badge>
                        </CardItem>
                        <div className="mt-4 grid grid-cols-3 gap-3">
                          {COPY.activities.vr.specs.map((spec) => (
                            <CardItem
                              key={spec.label.en}
                              translateZ="20"
                              className="rounded-xl bg-[#22303e] p-3"
                            >
                              <div className="text-[11px] text-[#a7c4d6]">{spec.label[lang]}</div>
                              <div className="mt-1 font-display text-sm font-bold tabular-nums text-[#faf6ee]">
                                {spec.value[lang]}
                              </div>
                            </CardItem>
                          ))}
                        </div>
                      </CardBody>
                    </CardContainer>

                    <div className="flex flex-wrap gap-3">
                      <Button
                        type="button"
                        onClick={() => onOpenInquiry('VR Arena session (15 min, ₪45/person)')}
                        className="h-12 rounded-full bg-[#1a2f3a] px-6 text-sm font-semibold text-[#faf6ee] hover:bg-[#244150] press-detent"
                      >
                        {COPY.activities.vr.ctaPrimary[lang]}
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => onJumpToPackages('corporate')}
                        className="h-12 rounded-full border-[#1e5f74]/35 bg-[#faf6ee] px-5 text-sm font-semibold text-[#1a2f3a] press-detent"
                      >
                        {COPY.activities.vr.ctaSecondary[lang]}
                      </Button>
                    </div>
                  </div>

                  <div className="lg:col-span-6">
                    <VignettePhoto
                      asset={MEDIA.vrArena}
                      lang={lang}
                      aspectClass="aspect-[16/10]"
                      accent="vr"
                      priority
                      astLabel="<PhotoSlot id='vr-arena' accent='cyan-bezel' />"
                    />
                  </div>
                </div>
              )}

              {active === 'laser-tag' && (
                <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                  <div className="flex flex-col gap-5 lg:col-span-5">
                    <div>
                      <p className="font-script-locale text-2xl sm:text-3xl text-[#a64628]">
                        {COPY.activities.laserTag.sub[lang]}
                      </p>
                      <p className="mt-3 text-base leading-relaxed text-[#3b3127]">
                        {COPY.activities.laserTag.body[lang]}
                      </p>
                      <p className="mt-3 font-display text-base font-bold text-[#221c16]">
                        {COPY.activities.laserTag.highlight[lang]}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-[#5b5044]">
                        {COPY.activities.laserTag.modes[lang]}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                      {COPY.activities.laserTag.specs.map((spec) => (
                        <div key={spec.label.en} className="rounded-xl bg-[#efe7d8] p-3">
                          <div className="text-[11px] text-[#5b5044]">{spec.label[lang]}</div>
                          <div className="mt-1 font-display text-xs font-bold tabular-nums text-[#221c16]">
                            {spec.value[lang]}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-2.5">
                      <Button
                        type="button"
                        onClick={() => onOpenInquiry('Laser Tag game (30 min, ₪45/person)')}
                        className="h-12 rounded-full bg-[#2a1f1b] px-5 text-sm font-semibold text-[#faf6ee] hover:bg-[#3f2f28] press-detent"
                      >
                        {COPY.activities.laserTag.ctaBook[lang]}
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => onJumpToPackages('birthday')}
                        className="h-12 rounded-full border-[#362a1f]/20 bg-[#faf6ee] px-4 text-sm font-semibold press-detent"
                      >
                        {COPY.activities.laserTag.ctaParty[lang]}
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        onClick={() => onOpenInquiry('Laser Tag tournaments and leagues inquiry')}
                        className="h-12 rounded-full px-4 text-sm font-semibold text-[#a64628] hover:bg-[#a64628]/10 press-detent"
                      >
                        {COPY.activities.laserTag.ctaLeague[lang]}
                      </Button>
                    </div>
                  </div>

                  {/* All 3 authentic Laser Tag photos in buttery Embla swipe carousel */}
                  <div className="lg:col-span-7">
                    <LaserTagCarousel
                      slides={[
                        MEDIA.laserTagWestern,
                        MEDIA.laserTagEntrance,
                        MEDIA.laserTagMezzanine,
                      ]}
                      lang={lang}
                    />
                  </div>
                </div>
              )}

              {active === 'parties' && (
                <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                  <div className="flex flex-col gap-5 lg:col-span-6">
                    <div>
                      <p className="font-script-locale text-2xl sm:text-3xl text-[#2f4f3a]">
                        {COPY.activities.parties.sub[lang]}
                      </p>
                      <p className="mt-3 text-base leading-relaxed text-[#3b3127]">
                        {COPY.activities.parties.body[lang]}
                      </p>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      {SITE_CONFIG.packages.slice(0, 2).map((pkg) => (
                        <div key={pkg.id} className="rounded-2xl bg-[#efe7d8] p-4">
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="font-display text-base font-bold text-[#221c16]">
                              {pkg.title[lang]}
                            </h3>
                            <span className="font-display text-sm font-bold tabular-nums text-[#2f4f3a]">
                              ₪{pkg.basePrice.toLocaleString()}
                            </span>
                          </div>
                          <p className="mt-1 text-xs font-medium text-[#a64628]">
                            {pkg.duration[lang]} · {pkg.capacity[lang]}
                          </p>
                          <p className="mt-2 text-xs leading-relaxed text-[#5b5044]">
                            {pkg.includes[lang]}
                          </p>
                          <p className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#2f4f3a]">
                            <Sparkles className="size-3.5 text-[#c9852e]" aria-hidden="true" />
                            {pkg.addonLabel[lang]}: +₪{pkg.addonPrice.toLocaleString()}
                          </p>
                        </div>
                      ))}
                    </div>

                    <p className="text-xs leading-relaxed text-[#5b5044]">
                      {COPY.activities.parties.clubNote[lang]}
                    </p>

                    <div className="flex flex-wrap gap-3">
                      <Button
                        type="button"
                        onClick={() => onJumpToPackages('birthday')}
                        className="h-12 rounded-full bg-[#2f4f3a] px-6 text-sm font-semibold text-[#faf6ee] hover:bg-[#233c2c] press-detent"
                      >
                        {lang === 'he' ? 'בניית חבילת מסיבה' : 'Customize Party Package'}
                      </Button>
                    </div>
                  </div>

                  <div className="lg:col-span-6">
                    <VignettePhoto
                      asset={MEDIA.partyLoft}
                      lang={lang}
                      aspectClass="aspect-[16/10]"
                      accent="warm"
                      priority
                      astLabel="<PhotoSlot id='party-loft' source='venue' />"
                    />
                  </div>
                </div>
              )}

              {active === 'food-bar' && (
                <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                  <div className="flex flex-col gap-5 lg:col-span-6">
                    <div>
                      <p className="font-script-locale text-2xl sm:text-3xl text-[#2f4f3a]">
                        {COPY.activities.foodBar.sub[lang]}
                      </p>
                      <p className="mt-3 text-base leading-relaxed text-[#3b3127]">
                        {COPY.activities.foodBar.body[lang]}
                      </p>
                    </div>

                    <ul className="grid gap-2 text-sm text-[#221c16] sm:grid-cols-2">
                      {SITE_CONFIG.menuMains.map((item) => (
                        <li
                          key={item.id}
                          className="flex items-center justify-between gap-2 rounded-xl bg-[#efe7d8] px-3.5 py-2.5"
                        >
                          <span className="inline-flex items-center gap-2 font-medium">
                            <Check className="size-4 shrink-0 text-[#2f4f3a]" aria-hidden="true" />
                            <span>{item.name[lang]}</span>
                          </span>
                          <span className="shrink-0 font-display text-xs font-bold tabular-nums text-[#2f4f3a]">
                            {item.price}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-3">
                      <Button
                        type="button"
                        onClick={onJumpToMenu}
                        className="h-12 rounded-full bg-[#2f4f3a] px-6 text-sm font-semibold text-[#faf6ee] hover:bg-[#233c2c] press-detent"
                      >
                        {lang === 'he' ? 'לתפריט המלא' : 'See Full Menu'}
                      </Button>
                    </div>
                  </div>

                  <div className="lg:col-span-6">
                    <VignettePhoto
                      asset={MEDIA.kosherPlatter}
                      lang={lang}
                      aspectClass="aspect-[4/3]"
                      accent="warm"
                      priority
                      astLabel="<PhotoSlot id='kosher-platter' dairy='none' />"
                    />
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
