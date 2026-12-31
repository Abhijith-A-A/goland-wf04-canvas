import { Clock, ShieldCheck, UtensilsCrossed } from 'lucide-react'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Badge } from '@/components/ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Marquee } from '@/components/ui/marquee'
import { VignettePhoto } from '@/components/lodge/VignettePhoto'
import { COPY, MEDIA, SITE_CONFIG, type Lang } from '@/data/siteConfig'

interface PricesAndMenuProps {
  lang: Lang
}

export function PricesAndMenu({ lang }: PricesAndMenuProps) {
  const marqueeItems =
    lang === 'he'
      ? [
          '10 מסלולי באולינג · נעליים כלולות',
          'זירת VR ל-6 שחקנים',
          'לייזר טאג דו-מפלסי · מעל 17 מצבים',
          'מטבח בשרי כשר גלאט · מועצה דתית גולן',
          '30% הנחה לחיילים בהצגת חוגר',
          'נפתחים בקיץ 2028 · קניון דלק קצרין',
        ]
      : [
          '10 Bowling Lanes · Shoes Included',
          '6-Player Multiplayer VR Arena',
          'Two-Level Laser Tag · 17+ Modes',
          'Glatt Kosher Meat Kitchen · Moatza Datit Golan',
          '30% Off With Valid IDF ID',
          'Opening Summer, 2028 · Delek Mall Katzrin',
        ]

  return (
    <section className="parchment-canvas relative overflow-x-clip">
      {/* Subtle architectural marquee strip — warm lodge rhythm */}
      <div className="border-b border-[#362a1f]/10 bg-[#2f4f3a] py-3 text-[#faf6ee]">
        <Marquee pauseOnHover className="[--duration:34s] [--gap:2.5rem]">
          {marqueeItems.map((text) => (
            <span
              key={text}
              className="inline-flex items-center gap-3 text-xs font-semibold tracking-wide text-[#faf6ee]/95 sm:text-sm"
            >
              <span className="size-1.5 rounded-full bg-[#e3a74f]" aria-hidden="true" />
              {text}
            </span>
          ))}
        </Marquee>
      </div>

      {/* Prices & Hours */}
      <div id="prices-hours" className="section-rhythm mx-auto max-w-[1240px] px-4 sm:px-6">
        <div className="flex flex-col gap-3 max-w-2xl">
          <h2 className="font-display text-[clamp(2rem,4.6vw,3.15rem)] font-black tracking-[-0.025em] text-[#221c16] leading-[1.06]">
            {COPY.homePrices.heading[lang]}
          </h2>
          <p className="text-base leading-relaxed text-[#5b5044]">
            {COPY.homePrices.sub[lang]}
          </p>
        </div>

        {/* Desktop Table + Mobile Card View for Prices */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-start">
          <div className="lodge-surface-bright blueprint-layer overflow-hidden p-4 sm:p-6 lg:col-span-7">
            <h3 className="font-display text-lg font-bold text-[#221c16]">
              {lang === 'he' ? 'מחירון פעילויות מלא' : 'Activity Prices'}
            </h3>

            {/* Mobile stacked cards (< sm) */}
            <div className="mt-4 flex flex-col gap-2.5 sm:hidden">
              {SITE_CONFIG.fullPrices.map((row) => (
                <div
                  key={row.id}
                  className="flex flex-col gap-1 rounded-xl bg-[#efe7d8] p-3.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-sm font-bold text-[#221c16]">{row.activity[lang]}</span>
                  </div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="text-[#5b5044]">{row.detail[lang]}</span>
                    <span className="shrink-0 font-display text-sm font-bold tabular-nums text-[#2f4f3a]">
                      {row.price[lang]}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Tablet/Desktop Table */}
            <div className="mt-4 hidden sm:block overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-[#362a1f]/12 hover:bg-transparent">
                    <TableHead className="font-display text-xs font-bold uppercase text-[#2f4f3a]">
                      {lang === 'he' ? 'פעילות' : 'Activity'}
                    </TableHead>
                    <TableHead className="font-display text-xs font-bold uppercase text-[#2f4f3a] text-end">
                      {lang === 'he' ? 'מחיר' : 'Price'}
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {SITE_CONFIG.fullPrices.map((row) => (
                    <TableRow key={row.id} className="border-[#362a1f]/10 hover:bg-[#efe7d8]/55">
                      <TableCell className="py-3.5">
                        <div className="font-semibold text-[#221c16]">{row.activity[lang]}</div>
                        <div className="text-xs text-[#5b5044]">{row.detail[lang]}</div>
                      </TableCell>
                      <TableCell className="py-3.5 text-end font-display text-sm font-bold tabular-nums text-[#2f4f3a] whitespace-nowrap">
                        {row.price[lang]}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            <p className="mt-4 rounded-xl bg-[#efe7d8]/75 p-3.5 text-xs leading-relaxed text-[#3b3127]">
              {SITE_CONFIG.peakHoursNote[lang]}
            </p>
          </div>

          {/* Opening Hours Card */}
          <div className="lodge-surface blueprint-layer p-5 sm:p-6 lg:col-span-5 flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <Clock className="size-5 text-[#2f4f3a]" aria-hidden="true" />
              <h3 className="font-display text-lg font-bold text-[#221c16]">
                {lang === 'he' ? 'שעות פתיחה' : 'Opening Hours'}
              </h3>
            </div>

            <div className="flex flex-col gap-2.5">
              {SITE_CONFIG.openingHours.map((row) => (
                <div
                  key={row.id}
                  className="flex flex-col gap-0.5 rounded-xl bg-[#faf6ee] px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-3"
                >
                  <span className="text-sm font-bold text-[#221c16]">{row.day[lang]}</span>
                  <span className="text-xs font-medium tabular-nums text-[#5b5044] sm:text-end">
                    {row.hours[lang]}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex items-start gap-2 rounded-xl bg-[#2f4f3a]/10 p-3.5 text-xs font-semibold text-[#233c2c]">
              <ShieldCheck className="mt-0.5 size-4 shrink-0 text-[#2f4f3a]" aria-hidden="true" />
              <span>{SITE_CONFIG.shabbatNote[lang]}</span>
            </div>

            {/* FAQ quick accordion */}
            <Accordion type="single" collapsible className="pt-1">
              <AccordionItem value="quick-info" className="border-[#362a1f]/12">
                <AccordionTrigger className="py-3 text-xs font-semibold text-[#221c16] hover:no-underline">
                  {lang === 'he'
                    ? 'מה כלול בכל משחק באולינג?'
                    : 'What is included in each bowling game?'}
                </AccordionTrigger>
                <AccordionContent className="text-xs leading-relaxed text-[#5b5044]">
                  {lang === 'he'
                    ? 'נעליים, ניקוד אלקטרוני ושירות כלולים בכל מחיר. אוכל ושתייה מגיעים ישר למסלול. בכרטיסייה: משחקים 10 משחקים וה-11 חינם.'
                    : 'Shoe rental, electronic scoring and service are included in every price. Food and drinks come straight to your lane. With the punch card, bowl 10 games and the 11th is free.'}
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>

        {/* Glatt Kosher Food & Bar Menu Section */}
        <div id="food-bar" className="mt-16 pt-4 grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <VignettePhoto
              asset={MEDIA.kosherPlatter}
              lang={lang}
              aspectClass="aspect-[4/3]"
              accent="warm"
              astLabel="<PhotoSlot id='kosher-menu' cert='glatt' />"
            />
          </div>

          <div className="lodge-surface-bright blueprint-layer p-5 sm:p-7 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <UtensilsCrossed className="size-5 text-[#2f4f3a]" aria-hidden="true" />
                <h2 className="font-display text-2xl font-black text-[#221c16] sm:text-3xl">
                  {lang === 'he' ? 'אוכל ובר' : 'Food & Bar'}
                </h2>
              </div>
              <Badge className="bg-[#2f4f3a] text-[#faf6ee] border-0">
                {lang === 'he' ? 'כשר גלאט · מועצה דתית גולן' : 'Glatt Kosher · Moatza Datit Golan'}
              </Badge>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-[#5b5044] sm:text-base">
              {COPY.activities.foodBar.body[lang]}
            </p>

            <Tabs defaultValue="mains" className="mt-5">
              <TabsList className="grid w-full grid-cols-2 bg-[#efe7d8]">
                <TabsTrigger value="mains" className="text-xs sm:text-sm font-semibold">
                  {lang === 'he' ? 'מנות עיקריות' : 'Main items'}
                </TabsTrigger>
                <TabsTrigger value="sides" className="text-xs sm:text-sm font-semibold">
                  {lang === 'he' ? 'תוספות, חטיפים ושתייה' : 'Sides, snacks & drinks'}
                </TabsTrigger>
              </TabsList>

              <TabsContent value="mains" className="mt-4">
                <div className="flex flex-col gap-2">
                  {SITE_CONFIG.menuMains.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3 rounded-xl bg-[#efe7d8]/80 px-4 py-3"
                    >
                      <span className="text-sm font-semibold text-[#221c16]">{item.name[lang]}</span>
                      <span className="shrink-0 font-display text-sm font-bold tabular-nums text-[#2f4f3a]">
                        {item.price}
                      </span>
                    </div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="sides" className="mt-4">
                <div className="flex flex-col gap-2">
                  {SITE_CONFIG.menuSides.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3 rounded-xl bg-[#efe7d8]/80 px-4 py-3"
                    >
                      <span className="text-sm font-semibold text-[#221c16]">{item.name[lang]}</span>
                      <span className="shrink-0 font-display text-sm font-bold tabular-nums text-[#2f4f3a]">
                        {item.price}
                      </span>
                    </div>
                  ))}
                </div>
              </TabsContent>
            </Tabs>

            <p className="mt-4 text-xs font-semibold text-[#2f4f3a]">
              {COPY.activities.foodBar.glattLine[lang]}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
