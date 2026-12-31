import { CalendarHeart, Coins, MessageCircle, Phone } from 'lucide-react'
import { SITE_CONFIG, type Lang } from '@/data/siteConfig'

interface MobileThumbDockProps {
  lang: Lang
  onNavigate: (id: string) => void
}

export function MobileThumbDock({ lang, onNavigate }: MobileThumbDockProps) {
  return (
    <>
      {/* Persistent Floating WhatsApp Button — ALWAYS visible across views */}
      <a
        href={SITE_CONFIG.contact.whatsappHref}
        target="_blank"
        rel="noreferrer"
        aria-label={`WhatsApp ${SITE_CONFIG.contact.phoneDisplay}`}
        data-testid="floating-whatsapp"
        className="fixed bottom-20 end-4 z-40 inline-flex size-13 items-center justify-center rounded-full bg-[#25D366] text-[#112217] shadow-[0_14px_30px_-8px_rgba(37,211,102,0.55)] transition-transform duration-200 hover:scale-105 press-detent md:bottom-5 md:end-5 md:size-14"
      >
        <MessageCircle className="size-6 fill-current" aria-hidden="true" />
      </a>

      {/* Mobile-First Thumb-Zone Bottom Navigation (< md only, 48x48+ tap targets) */}
      <nav
        aria-label={lang === 'he' ? 'ניווט מהיר בנייד' : 'Mobile quick actions'}
        className="fixed inset-x-0 bottom-0 z-40 border-t border-[#362a1f]/14 bg-[#faf6ee]/95 backdrop-blur-md pb-[env(safe-area-inset-bottom)] md:hidden"
      >
        <div className="grid h-16 grid-cols-4 items-center px-1">
          <a
            href={SITE_CONFIG.contact.phoneHref}
            className="flex h-12 min-w-12 flex-col items-center justify-center gap-0.5 rounded-xl text-[11px] font-semibold text-[#221c16] active:bg-[#e4d8c2]"
          >
            <Phone className="size-5 text-[#2f4f3a]" aria-hidden="true" />
            <span>{lang === 'he' ? 'חיוג' : 'Call'}</span>
          </a>

          <a
            href={SITE_CONFIG.contact.whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="flex h-12 min-w-12 flex-col items-center justify-center gap-0.5 rounded-xl text-[11px] font-semibold text-[#221c16] active:bg-[#e4d8c2]"
          >
            <MessageCircle className="size-5 text-[#25a255]" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => onNavigate('prices-hours')}
            className="flex h-12 min-w-12 flex-col items-center justify-center gap-0.5 rounded-xl text-[11px] font-semibold text-[#221c16] active:bg-[#e4d8c2] cursor-pointer"
          >
            <Coins className="size-5 text-[#c9852e]" aria-hidden="true" />
            <span>{lang === 'he' ? 'מחירים' : 'Prices'}</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('packages')}
            className="flex h-12 min-w-12 flex-col items-center justify-center gap-0.5 rounded-xl text-[11px] font-semibold text-[#221c16] active:bg-[#e4d8c2] cursor-pointer"
          >
            <CalendarHeart className="size-5 text-[#a64628]" aria-hidden="true" />
            <span>{lang === 'he' ? 'מסיבה' : 'Book'}</span>
          </button>
        </div>
      </nav>
    </>
  )
}
