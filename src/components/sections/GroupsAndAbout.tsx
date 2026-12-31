import { HeartHandshake, Shield, SunMedium, Users } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { BrushDivider } from '@/components/lodge/BrushDivider'
import { VignettePhoto } from '@/components/lodge/VignettePhoto'
import { COPY, MEDIA, type Lang } from '@/data/siteConfig'

interface GroupsAndAboutProps {
  lang: Lang
  onOpenInquiry: (preset: string) => void
}

export function GroupsAndAbout({ lang, onOpenInquiry }: GroupsAndAboutProps) {
  return (
    <>
      <BrushDivider from="var(--surface-canvas)" to="var(--surface-basalt)" />

      {/* Groups & Events · Soldiers & IDF · Camps — dark basalt lodge contrast band */}
      <section id="groups" className="basalt-lodge-band section-rhythm relative overflow-x-clip">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="flex flex-col gap-5 lg:col-span-6">
              <h2 className="font-display text-[clamp(2rem,4.6vw,3.2rem)] font-black tracking-[-0.025em] text-[#faf6ee] leading-[1.06]">
                {COPY.groups.heading[lang]}
              </h2>
              <p className="text-base leading-relaxed text-[#e4d8c2]">
                {COPY.groups.lead[lang]}
              </p>

              <div className="rounded-2xl bg-[#2d241e] p-5 shadow-[0_18px_40px_-20px_rgba(0,0,0,0.6)]">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-display text-base font-bold text-[#faf6ee]">
                    <Users className="size-4 text-[#e3a74f]" aria-hidden="true" />
                    {lang === 'he' ? 'אירועי חברה וצוותים' : 'Corporate Event'}
                  </span>
                  <span className="font-display text-sm font-bold tabular-nums text-[#e3a74f]">
                    ₪1,300
                  </span>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[#d0c3ae]">
                  {COPY.groups.corpDetails[lang]}
                </p>
              </div>

              <p className="text-sm leading-relaxed text-[#d0c3ae]">
                {COPY.groups.schoolsNote[lang]}
              </p>
              <p className="text-xs leading-relaxed text-[#c2b39c]">
                {COPY.groups.sponsorNote[lang]}
              </p>

              <div className="pt-1">
                <Button
                  type="button"
                  size="lg"
                  onClick={() => onOpenInquiry('Group / Corporate event inquiry')}
                  className="h-12 rounded-full bg-[#e3a74f] px-6 text-sm font-bold text-[#1f1a16] hover:bg-[#f0ba6a] press-detent"
                >
                  {lang === 'he' ? 'תכננו אירוע לקבוצה שלכם' : 'Plan Your Group Event'}
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <VignettePhoto
                asset={MEDIA.laserTagWestern}
                lang={lang}
                aspectClass="aspect-[16/10]"
                accent="laser"
                astLabel="<PhotoSlot id='western-arena' band='basalt' />"
              />
            </div>
          </div>

          {/* Two asymmetric community cards: Soldiers & IDF + Holiday Camps */}
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <div
              id="idf"
              className="blueprint-layer rounded-2xl bg-[#2d241e] p-6 shadow-[0_20px_44px_-22px_rgba(0,0,0,0.55)] flex flex-col justify-between gap-5"
            >
              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-display text-xl font-bold text-[#faf6ee]">
                    <Shield className="size-5 text-[#e3a74f]" aria-hidden="true" />
                    {COPY.groups.idf.title[lang]}
                  </span>
                  <Badge className="bg-[#e3a74f] text-[#1f1a16] border-0 font-bold">
                    {lang === 'he' ? '30% הנחה' : '30% Off'}
                  </Badge>
                </div>
                <p className="font-script-locale text-2xl text-[#e3a74f]">
                  {COPY.groups.idf.sub[lang]}
                </p>
                <p className="text-sm leading-relaxed text-[#e4d8c2]">
                  {COPY.groups.idf.body[lang]}
                </p>
                <p className="text-xs leading-relaxed text-[#d0c3ae]">
                  {COPY.groups.idf.units[lang]}
                </p>
              </div>
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenInquiry('IDF unit outing / gibush (20–50 soldiers)')}
                className="h-11 w-fit rounded-full border-[#e3a74f]/40 bg-transparent px-5 text-xs font-semibold text-[#faf6ee] hover:bg-[#e3a74f]/15 hover:text-[#faf6ee] press-detent"
              >
                {lang === 'he' ? 'תיאום ערב יחידה' : 'Book a Unit Outing'}
              </Button>
            </div>

            <div
              id="camps"
              className="blueprint-layer rounded-2xl bg-[#26352b] p-6 shadow-[0_20px_44px_-22px_rgba(0,0,0,0.55)] flex flex-col justify-between gap-5"
            >
              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-display text-xl font-bold text-[#faf6ee]">
                    <SunMedium className="size-5 text-[#e3a74f]" aria-hidden="true" />
                    {COPY.groups.camps.title[lang]}
                  </span>
                  <Badge className="bg-[#faf6ee]/15 text-[#faf6ee] border-0 font-display font-bold tabular-nums">
                    {lang === 'he' ? '₪400 לשבוע' : '₪400 / week'}
                  </Badge>
                </div>
                <p className="font-script-locale text-2xl text-[#f1c47d]">
                  {COPY.groups.camps.sub[lang]}
                </p>
                <p className="text-sm leading-relaxed text-[#e4d8c2]">
                  {COPY.groups.camps.body[lang]}
                </p>
              </div>
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenInquiry('Holiday camp registration inquiry')}
                className="h-11 w-fit rounded-full border-[#faf6ee]/30 bg-transparent px-5 text-xs font-semibold text-[#faf6ee] hover:bg-[#faf6ee]/12 hover:text-[#faf6ee] press-detent"
              >
                {lang === 'he' ? 'פרטים והרשמה לקייטנות' : 'Ask About Camp Dates'}
              </Button>
            </div>
          </div>
        </div>
      </section>

      <BrushDivider from="var(--surface-basalt)" to="var(--surface-canvas)" flip />

      {/* About Us — Built by neighbors, for neighbors */}
      <section id="about" className="parchment-canvas section-rhythm relative overflow-x-clip">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="relative lg:col-span-5">
              <VignettePhoto
                asset={MEDIA.partyLoft}
                lang={lang}
                aspectClass="aspect-[4/3]"
                accent="warm"
                astLabel="<PhotoSlot id='community-loft' />"
              />
              <img
                src={MEDIA.oliveSprig.src}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-8 -start-6 z-0 w-24 sm:w-28 mix-blend-multiply opacity-75 -scale-x-100 select-none"
              />
            </div>

            <div className="flex flex-col gap-4 lg:col-span-7">
              <div className="inline-flex items-center gap-2 text-[#2f4f3a]">
                <HeartHandshake className="size-5" aria-hidden="true" />
                <span className="font-script-locale text-2xl sm:text-3xl">
                  {COPY.about.heading[lang]}
                </span>
              </div>
              <h2 className="font-display text-[clamp(1.85rem,4vw,2.75rem)] font-black tracking-[-0.02em] text-[#221c16] leading-[1.12]">
                <span className="brand-mark">GO.Land</span> —{' '}
                {lang === 'he' ? 'שכנים שבונים לבית שלנו' : 'Katzrin, Golan Heights'}
              </h2>
              <p className="text-base leading-relaxed text-[#3b3127]">{COPY.about.p1[lang]}</p>
              <p className="text-base leading-relaxed text-[#5b5044]">{COPY.about.p2[lang]}</p>
              <div className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-3">
                <div className="lodge-surface p-4">
                  <div className="font-display text-2xl font-black tabular-nums text-[#2f4f3a]">
                    10%
                  </div>
                  <div className="mt-1 text-xs leading-snug text-[#5b5044]">
                    {lang === 'he' ? 'מהתזרים החיובי לצדקה' : 'positive cash flow to charity'}
                  </div>
                </div>
                <div className="lodge-surface p-4">
                  <div className="font-display text-2xl font-black text-[#2f4f3a]">
                    {lang === 'he' ? 'גלאט' : 'Glatt'}
                  </div>
                  <div className="mt-1 text-xs leading-snug text-[#5b5044]">
                    {lang === 'he' ? 'כשרות מועצה דתית גולן' : 'Moatza Datit Golan'}
                  </div>
                </div>
                <div className="lodge-surface col-span-2 p-4 sm:col-span-1">
                  <div className="font-display text-2xl font-black text-[#2f4f3a]">
                    {lang === 'he' ? 'שומר שבת' : 'Shabbat'}
                  </div>
                  <div className="mt-1 text-xs leading-snug text-[#5b5044]">
                    {lang === 'he' ? 'סגור בשבתות ובחגים' : 'observant hours'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
