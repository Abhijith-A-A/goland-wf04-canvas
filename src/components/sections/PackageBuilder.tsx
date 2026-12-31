import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { CalendarCheck, Check, Plus, Users } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { NumberTicker } from '@/components/ui/number-ticker'
import { Switch } from '@/components/ui/switch'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { useCanvas } from '@/design-canvas/CanvasProvider'
import { COPY, SITE_CONFIG, type Lang } from '@/data/siteConfig'
import { cn } from '@/lib/utils'

interface PackageBuilderProps {
  lang: Lang
  selectedPackageId: 'birthday' | 'barmitzvah' | 'corporate'
  onSelectPackageId: (id: 'birthday' | 'barmitzvah' | 'corporate') => void
  onSendPlan: (summaryText: string, partyType: string) => void
}

export function PackageBuilder({
  lang,
  selectedPackageId,
  onSelectPackageId,
  onSendPlan,
}: PackageBuilderProps) {
  const [includeAddon, setIncludeAddon] = useState(false)
  const [customExtras, setCustomExtras] = useState<Record<string, boolean>>({})
  const { tokens } = useCanvas()

  useEffect(() => {
    setIncludeAddon(false)
  }, [selectedPackageId])

  const pkg =
    SITE_CONFIG.packages.find((p) => p.id === selectedPackageId) ?? SITE_CONFIG.packages[0]
  const total = pkg.basePrice + (includeAddon ? pkg.addonPrice : 0)

  const toggleExtra = (id: string) => {
    setCustomExtras((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const handleSend = () => {
    const extrasList = SITE_CONFIG.customOptionsNote
      .filter((opt) => customExtras[opt.id])
      .map((opt) => opt.label[lang])

    const parts = [
      `${pkg.title[lang]} (${pkg.duration[lang]}, ${pkg.capacity[lang]}) — ₪${pkg.basePrice.toLocaleString()}`,
    ]
    if (includeAddon) {
      parts.push(`+ ${pkg.addonLabel[lang]} (+₪${pkg.addonPrice.toLocaleString()})`)
    }
    if (extrasList.length > 0) {
      parts.push(
        lang === 'he'
          ? `תוספות לבקשת הצעת מחיר: ${extrasList.join(', ')}`
          : `Custom requests to quote: ${extrasList.join(', ')}`,
      )
    }
    parts.push(
      lang === 'he'
        ? `סה״כ מחיר פתיחה משוער: ₪${total.toLocaleString()}`
        : `Estimated opening total: ₪${total.toLocaleString()}`,
    )
    onSendPlan(parts.join('\n'), pkg.title.en)
  }

  return (
    <section
      id="parties"
      className="bg-[#efe7d8] section-rhythm relative overflow-x-clip border-y border-[#362a1f]/8"
    >
      <div id="packages" className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <div className="flex flex-col gap-3 max-w-2xl">
          <h2 className="font-display text-[clamp(2rem,4.6vw,3.15rem)] font-black tracking-[-0.025em] text-[#221c16] leading-[1.06]">
            {lang === 'he' ? 'המסיבה שידברו עליה כל השנה.' : "The party they'll talk about all year."}
          </h2>
          <p className="text-base leading-relaxed text-[#5b5044]">
            {COPY.activities.parties.body[lang]}
          </p>
        </div>

        {/* ToggleGroup package selector */}
        <div className="mt-7">
          <ToggleGroup
            type="single"
            value={selectedPackageId}
            onValueChange={(v) => {
              if (v === 'birthday' || v === 'barmitzvah' || v === 'corporate') {
                onSelectPackageId(v)
              }
            }}
            className="grid w-full grid-cols-1 gap-2.5 sm:grid-cols-3"
          >
            {SITE_CONFIG.packages.map((item) => {
              const isActive = item.id === selectedPackageId
              return (
                <ToggleGroupItem
                  key={item.id}
                  value={item.id}
                  data-testid={`pkg-${item.id}`}
                  className={cn(
                    'flex h-auto flex-col items-start gap-1 rounded-2xl px-4 py-3.5 text-start transition-[transform,background-color,box-shadow] duration-200 press-detent cursor-pointer border-0',
                    isActive
                      ? 'bg-[#2f4f3a] text-[#faf6ee] shadow-[0_14px_30px_-14px_rgba(47,79,58,0.65)] hover:bg-[#2f4f3a] hover:text-[#faf6ee] data-[state=on]:bg-[#2f4f3a] data-[state=on]:text-[#faf6ee]'
                      : 'bg-[#faf6ee] text-[#221c16] shadow-[0_4px_14px_-8px_rgba(34,24,15,0.2)] hover:bg-[#e4d8c2] hover:text-[#221c16]',
                  )}
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span className="font-display text-base font-bold">{item.title[lang]}</span>
                    <span className={cn('font-display text-sm font-bold tabular-nums', isActive ? 'text-[#f1c47d]' : 'text-[#2f4f3a]')}>
                      ₪{item.basePrice.toLocaleString()}
                    </span>
                  </div>
                  <span className={cn('text-xs', isActive ? 'text-[#e4d8c2]' : 'text-[#5b5044]')}>
                    {item.duration[lang]} · {item.capacity[lang]}
                  </span>
                </ToggleGroupItem>
              )
            })}
          </ToggleGroup>
        </div>

        {/* Builder Split Grid */}
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          {/* Controls */}
          <div className="lodge-surface-bright blueprint-layer p-5 sm:p-7 lg:col-span-7 flex flex-col gap-6">
            <div>
              <h3 className="font-display text-xl font-bold text-[#221c16] flex items-center gap-2">
                <Users className="size-5 text-[#2f4f3a]" aria-hidden="true" />
                {pkg.title[lang]}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5b5044]">{pkg.includes[lang]}</p>
            </div>

            {/* Official brief priced add-on toggle */}
            <div className="flex items-center justify-between gap-4 rounded-2xl bg-[#efe7d8] p-4">
              <div className="flex flex-col gap-1">
                <Label htmlFor="pkg-addon-switch" className="text-sm font-bold text-[#221c16] cursor-pointer">
                  <Plus className="me-1 inline size-4 text-[#c9852e]" aria-hidden="true" />
                  {pkg.addonLabel[lang]}
                </Label>
                <span className="font-display text-xs font-bold tabular-nums text-[#2f4f3a]">
                  +₪{pkg.addonPrice.toLocaleString()} {lang === 'he' ? 'מחיר פתיחה' : 'opening add-on'}
                </span>
              </div>
              <Switch
                id="pkg-addon-switch"
                data-testid="pkg-addon-switch"
                checked={includeAddon}
                onCheckedChange={setIncludeAddon}
              />
            </div>

            {/* Unpriced custom requests — explicitly labeled to avoid inventing prices */}
            <div className="flex flex-col gap-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-bold text-[#221c16]">
                  {lang === 'he' ? 'רוצים להתאים אישית?' : 'Want to add more?'}
                </span>
                <Badge variant="secondary" className="bg-[#e4d8c2] text-[#3b3127] border-0">
                  {lang === 'he' ? 'מחיר יאושר בפנייה' : 'Quoted on confirmation'}
                </Badge>
              </div>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {SITE_CONFIG.customOptionsNote.map((opt) => (
                  <label
                    key={opt.id}
                    className="flex min-h-12 cursor-pointer items-center gap-3 rounded-xl bg-[#efe7d8]/75 px-3.5 py-2.5 text-sm font-medium text-[#221c16] transition-colors hover:bg-[#e4d8c2]"
                  >
                    <Checkbox
                      checked={Boolean(customExtras[opt.id])}
                      onCheckedChange={() => toggleExtra(opt.id)}
                    />
                    <span>{opt.label[lang]}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Live Summary & Total Card */}
          <motion.div
            layout
            transition={{
              type: 'spring',
              stiffness: tokens.springStiffness,
              damping: tokens.springDamping,
            }}
            className="basalt-lodge-band blueprint-layer rounded-[calc(var(--canvas-radius)*1.1)] p-6 sm:p-8 lg:col-span-5 flex flex-col justify-between gap-6 shadow-[0_24px_50px_-20px_rgba(0,0,0,0.5)]"
          >
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#d0c3ae]">
                  {lang === 'he' ? 'סיכום חבילה' : 'Package Estimate'}
                </span>
                <Badge className="bg-[#e3a74f]/20 text-[#f1c47d] border-0">
                  {lang === 'he' ? 'מחיר פתיחה' : 'Opening Price'}
                </Badge>
              </div>

              <div className="flex items-baseline gap-1.5 text-[#faf6ee]" data-testid="pkg-total">
                <span className="font-display text-3xl font-bold text-[#e3a74f]">₪</span>
                <NumberTicker
                  value={total}
                  className="font-display text-5xl font-black tracking-[-0.03em] text-[#faf6ee]"
                />
              </div>

              <div className="flex flex-col gap-2 border-t border-[#faf6ee]/12 pt-4 text-sm text-[#e4d8c2]">
                <div className="flex items-center justify-between gap-2">
                  <span>{pkg.title[lang]}</span>
                  <span className="font-display font-semibold tabular-nums">₪{pkg.basePrice.toLocaleString()}</span>
                </div>
                {includeAddon && (
                  <div className="flex items-center justify-between gap-2 text-[#f1c47d]">
                    <span>{pkg.addonLabel[lang]}</span>
                    <span className="font-display font-semibold tabular-nums">+₪{pkg.addonPrice.toLocaleString()}</span>
                  </div>
                )}
                {Object.entries(customExtras).some(([, v]) => v) && (
                  <div className="flex items-start gap-2 pt-1 text-xs text-[#d0c3ae]">
                    <Check className="mt-0.5 size-3.5 shrink-0 text-[#e3a74f]" aria-hidden="true" />
                    <span>
                      {lang === 'he'
                        ? 'כל התוספות שסומנו יצורפו לבקשת הצעת המחיר.'
                        : 'Selected extras will be included in your quote request.'}
                    </span>
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <Button
                type="button"
                size="lg"
                onClick={handleSend}
                className="h-13 w-full rounded-full bg-[#e3a74f] text-sm font-bold text-[#1f1a16] hover:bg-[#f0ba6a] press-detent"
              >
                <CalendarCheck className="size-4" data-icon="inline-start" />
                {lang === 'he' ? 'שליחת התוכנית לבדיקת תאריך' : 'Send This Plan to Check a Date'}
              </Button>
              <p className="text-center text-xs text-[#d0c3ae]">
                {lang === 'he'
                  ? 'אתם מביאים את העוגה — אנחנו דואגים לכל השאר.'
                  : 'You bring the birthday cake — we handle the rest.'}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
