import { useState } from 'react'
import { CalendarDays, Globe, Menu, Phone, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { COPY, SITE_CONFIG, type Lang } from '@/data/siteConfig'
import { cn } from '@/lib/utils'

interface HeaderNavProps {
  lang: Lang
  onToggleLang: () => void
  onNavigate: (sectionId: string) => void
  onOpenInquiry: (presetText: string) => void
}

export function HeaderNav({ lang, onToggleLang, onNavigate, onOpenInquiry }: HeaderNavProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [bookingOpen, setBookingOpen] = useState(false)

  const handleNav = (id: string) => {
    setMobileMenuOpen(false)
    onNavigate(id)
  }

  return (
    <>
      {/* Scroll-linked top hairline (CSS animation-timeline after animation shorthand) */}
      <div
        aria-hidden="true"
        className="scroll-progress-bar fixed top-0 inset-x-0 z-50 h-0.5 bg-gradient-to-r from-[#2f4f3a] via-[#c9852e] to-[#2f4f3a]"
      />

      {/* Opening Summer, 2028 Banner — editable via siteConfig.ts */}
      {SITE_CONFIG.openingBanner.enabled && (
        <div className="bg-[#1f1a16] text-[#faf6ee]">
          <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-6">
            <p className="flex items-center gap-2 font-medium">
              <Sparkles className="size-3.5 shrink-0 text-[#e3a74f]" aria-hidden="true" />
              <span>{SITE_CONFIG.openingBanner.message[lang]}</span>
            </p>
            <button
              type="button"
              onClick={() => handleNav('newsletter')}
              className="rounded-full bg-[#e3a74f] px-3 py-1 text-[11px] font-bold text-[#1f1a16] hover:bg-[#f0ba6a] press-detent cursor-pointer"
            >
              {SITE_CONFIG.openingBanner.cta[lang]}
            </button>
          </div>
        </div>
      )}

      {/* Main Sticky Lodge Header */}
      <header className="sticky top-0 z-40 border-b border-[#362a1f]/10 bg-[#f6f0e4]/92 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-3 px-4 sm:h-[72px] sm:px-6">
          {/* Brand Wordmark — always Latin GO.Land */}
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="flex items-center gap-2.5 text-start press-detent cursor-pointer"
          >
            <span className="flex size-9 items-center justify-center rounded-full bg-[#2f4f3a] text-[#faf6ee] shadow-sm sm:size-10">
              <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true" fill="none">
                <circle cx="12" cy="12" r="8.5" stroke="#e3a74f" strokeWidth="1.75" />
                <circle cx="12" cy="8.5" r="2" fill="#faf6ee" />
                <circle cx="9.2" cy="14" r="1.4" fill="#faf6ee" />
                <circle cx="14.8" cy="14" r="1.4" fill="#faf6ee" />
              </svg>
            </span>
            <span className="flex flex-col leading-none">
              <span className="brand-mark text-xl font-black tracking-[-0.03em] text-[#221c16] sm:text-2xl">
                GO<span className="text-[#c9852e]">.</span>Land
              </span>
              <span className="hidden text-[11px] font-medium text-[#5b5044] sm:block">
                {COPY.tagline[lang]}
              </span>
            </span>
          </button>

          {/* Desktop nav */}
          <nav aria-label={lang === 'he' ? 'ניווט ראשי' : 'Main navigation'} className="hidden items-center gap-1 lg:flex">
            {COPY.nav.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className="rounded-full px-3 py-2 text-sm font-medium text-[#3b3127] transition-colors hover:bg-[#e4d8c2]/75 hover:text-[#221c16] press-detent cursor-pointer"
              >
                {item.label[lang]}
              </button>
            ))}
          </nav>

          {/* Right actions: Language switcher + Book dialog + mobile drawer */}
          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              data-testid="lang-toggle"
              onClick={onToggleLang}
              className="h-10 rounded-full border-[#362a1f]/20 bg-[#faf6ee] px-3 text-xs font-semibold text-[#221c16] hover:bg-[#e4d8c2] press-detent"
            >
              <Globe className="size-3.5 text-[#2f4f3a]" data-icon="inline-start" />
              <span>{lang === 'en' ? 'עברית' : 'EN'}</span>
            </Button>

            {/* Wix Bookings Launcher Dialog */}
            <Dialog open={bookingOpen} onOpenChange={setBookingOpen}>
              <DialogTrigger asChild>
                <Button
                  type="button"
                  size="sm"
                  className="hidden h-10 rounded-full bg-[#2f4f3a] px-4 text-xs font-semibold text-[#faf6ee] hover:bg-[#233c2c] press-detent sm:inline-flex"
                >
                  <CalendarDays className="size-3.5" data-icon="inline-start" />
                  {lang === 'he' ? 'הזמנה אונליין' : 'Book Online'}
                </Button>
              </DialogTrigger>
              <DialogContent className="border-[#362a1f]/15 bg-[#faf6ee] text-[#221c16] sm:max-w-md">
                <DialogHeader>
                  <DialogTitle className="font-display text-xl font-bold">
                    {lang === 'he' ? 'הזמנה ב-GO.Land' : 'Book at GO.Land'}
                  </DialogTitle>
                  <DialogDescription className="text-sm text-[#5b5044]">
                    {lang === 'he'
                      ? 'הזמנות למסיבות, אירועים, VR ולייזר טאג מתחברות ישירות ל-Wix Bookings עם הפתיחה. בינתיים אפשר לשלוח לנו בקשת תאריך או לדבר בוואטסאפ.'
                      : 'Online booking for parties, events, VR and laser tag sessions connects via Wix Bookings at launch. Meanwhile, send us a date request or reach out on WhatsApp.'}
                  </DialogDescription>
                </DialogHeader>
                <div className="flex flex-col gap-2.5 pt-2">
                  {[
                    {
                      label: lang === 'he' ? 'סשן VR (15 דקות · ₪45)' : 'VR Arena Session (15 min · ₪45)',
                      preset: 'VR Arena session (up to 6 players)',
                    },
                    {
                      label: lang === 'he' ? 'לייזר טאג (30 דקות · ₪45)' : 'Laser Tag Game (30 min · ₪45)',
                      preset: 'Laser Tag game (up to 24 players)',
                    },
                    {
                      label: lang === 'he' ? 'יום הולדת (שעתיים · ₪2,000)' : 'Birthday Party (2 hrs · ₪2,000)',
                      preset: 'Birthday Party — 2 hours, up to 20 children (₪2,000)',
                    },
                    {
                      label: lang === 'he' ? 'בר/בת מצווה (5 שעות · ₪6,000)' : 'Bar Mitzvah Party (5 hrs · ₪6,000)',
                      preset: 'Bar Mitzvah Party — 5 hours, up to 50 children (₪6,000)',
                    },
                  ].map((option) => (
                    <button
                      key={option.preset}
                      type="button"
                      onClick={() => {
                        setBookingOpen(false)
                        onOpenInquiry(option.preset)
                      }}
                      className="flex items-center justify-between rounded-xl bg-[#efe7d8] px-4 py-3 text-start text-sm font-semibold text-[#221c16] transition-colors hover:bg-[#e4d8c2] press-detent cursor-pointer"
                    >
                      <span>{option.label}</span>
                      <span className="text-xs font-medium text-[#2f4f3a]">
                        {lang === 'he' ? 'בחירה' : 'Request'}
                      </span>
                    </button>
                  ))}
                  <div className="flex items-center gap-2 pt-2">
                    <Button
                      asChild
                      variant="outline"
                      className="h-11 flex-1 rounded-full border-[#362a1f]/20 bg-[#faf6ee]"
                    >
                      <a href={SITE_CONFIG.contact.phoneHref}>
                        <Phone className="size-4" data-icon="inline-start" />
                        {lang === 'he' ? 'חיוג' : 'Call'}
                      </a>
                    </Button>
                    <Button
                      asChild
                      className="h-11 flex-1 rounded-full bg-[#2f4f3a] text-[#faf6ee] hover:bg-[#233c2c]"
                    >
                      <a href={SITE_CONFIG.contact.whatsappHref} target="_blank" rel="noreferrer">
                        WhatsApp
                      </a>
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>

            {/* Mobile Sheet Menu */}
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  aria-label={lang === 'he' ? 'פתיחת תפריט' : 'Open menu'}
                  className="size-11 rounded-full border-[#362a1f]/20 bg-[#faf6ee] text-[#221c16] lg:hidden press-detent"
                >
                  <Menu className="size-5" />
                </Button>
              </SheetTrigger>
              <SheetContent
                side={lang === 'he' ? 'left' : 'right'}
                className="w-[300px] border-[#362a1f]/15 bg-[#f6f0e4] text-[#221c16]"
              >
                <SheetHeader className="text-start">
                  <SheetTitle className="brand-mark text-2xl font-black text-[#221c16]">
                    GO<span className="text-[#c9852e]">.</span>Land
                  </SheetTitle>
                  <SheetDescription className="text-sm text-[#5b5044]">
                    {COPY.tagline[lang]}
                  </SheetDescription>
                </SheetHeader>
                <nav className="mt-6 flex flex-col gap-1">
                  {COPY.nav.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleNav(item.id)}
                      className={cn(
                        'flex h-12 items-center rounded-xl px-4 text-start text-base font-semibold text-[#221c16] transition-colors hover:bg-[#e4d8c2] press-detent cursor-pointer',
                      )}
                    >
                      {item.label[lang]}
                    </button>
                  ))}
                  <div className="my-3 h-px bg-[#362a1f]/12" />
                  {COPY.secondaryNav.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleNav(item.id)}
                      className="flex h-11 items-center rounded-xl px-4 text-start text-sm font-medium text-[#5b5044] transition-colors hover:bg-[#e4d8c2] hover:text-[#221c16] press-detent cursor-pointer"
                    >
                      {item.label[lang]}
                    </button>
                  ))}
                </nav>
                <div className="mt-6 flex flex-col gap-2">
                  <Button
                    asChild
                    className="h-12 rounded-full bg-[#2f4f3a] text-sm font-semibold text-[#faf6ee]"
                  >
                    <a href={SITE_CONFIG.contact.whatsappHref} target="_blank" rel="noreferrer">
                      WhatsApp · {SITE_CONFIG.contact.phoneDisplay}
                    </a>
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
    </>
  )
}
