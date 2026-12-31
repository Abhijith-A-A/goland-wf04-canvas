import { useEffect, useState, type FormEvent } from 'react'
import {
  Accessibility,
  Cake,
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Send,
} from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { BrushDivider } from '@/components/lodge/BrushDivider'
import { COPY, SITE_CONFIG, type Lang } from '@/data/siteConfig'

const MONTHS = {
  en: [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ],
  he: [
    'ינואר', 'פברואר', 'מרץ', 'אפריל', 'מאי', 'יוני',
    'יולי', 'אוגוסט', 'ספטמבר', 'אוקטובר', 'נובמבר', 'דצמבר',
  ],
}

interface ContactAndFooterProps {
  lang: Lang
  prefillMessage: string
  prefillType: string
  onNavigate: (id: string) => void
}

function NewsletterForm({ lang, compact = false }: { lang: Lang; compact?: boolean }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [birthdayClub, setBirthdayClub] = useState(false)
  const [birthMonth, setBirthMonth] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !email.trim() || !email.includes('@')) {
      setError(
        lang === 'he'
          ? 'נא למלא שם וכתובת אימייל תקינה.'
          : 'Please enter your name and a valid email address.',
      )
      return
    }
    if (birthdayClub && !birthMonth) {
      setError(
        lang === 'he'
          ? 'נא לבחור את חודש יום ההולדת של הילד/ה.'
          : "Please select the child's birthday month.",
      )
      return
    }
    setError('')
    setSubmitted(true)
    toast.success(
      lang === 'he'
        ? `נרשמת! (יעד שליחה: ${SITE_CONFIG.contact.email})`
        : `Signed up! Target inbox: ${SITE_CONFIG.contact.email}`,
    )
  }

  if (submitted) {
    const mailBody = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nBirthday Club: ${birthdayClub ? `Yes (${birthMonth})` : 'No'}`,
    )
    return (
      <div
        data-testid={compact ? 'footer-newsletter-success' : 'home-newsletter-success'}
        className="flex flex-col gap-3 rounded-2xl bg-[#2f4f3a]/15 p-4 text-sm"
      >
        <div className="flex items-center gap-2 font-bold text-[#2f4f3a]">
          <CheckCircle2 className="size-5 shrink-0" aria-hidden="true" />
          <span className={compact ? 'text-[#f1c47d]' : 'text-[#2f4f3a]'}>
            {lang === 'he' ? 'תודה שהצטרפתם ל-GO.Land!' : "You're on the GO.Land list!"}
          </span>
        </div>
        <p className={compact ? 'text-xs text-[#e4d8c2]' : 'text-xs text-[#5b5044]'}>
          {lang === 'he'
            ? `הפרטים נשמרו לתצוגה מקדימה. החיבור האוטומטי ל-${SITE_CONFIG.contact.email} יופעל בהשקה.`
            : `Preview confirmation — live delivery to ${SITE_CONFIG.contact.email} connects on launch.`}
        </p>
        <a
          href={`mailto:${SITE_CONFIG.contact.email}?subject=GO.Land%20Newsletter%20Signup&body=${mailBody}`}
          className={
            compact
              ? 'text-xs font-semibold underline text-[#e3a74f]'
              : 'text-xs font-semibold underline text-[#2f4f3a]'
          }
        >
          {lang === 'he' ? 'שליחה ישירה באימייל' : 'Send via email app now'}
        </a>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3" noValidate>
      <div className={compact ? 'grid gap-2.5 sm:grid-cols-3' : 'grid gap-3 sm:grid-cols-2'}>
        <div className="flex flex-col gap-1">
          <Label htmlFor={compact ? 'fn-name' : 'hn-name'} className={compact ? 'text-xs text-[#e4d8c2]' : 'text-xs font-semibold text-[#221c16]'}>
            {lang === 'he' ? 'שם' : 'Name'}
          </Label>
          <Input
            id={compact ? 'fn-name' : 'hn-name'}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={lang === 'he' ? 'השם שלכם' : 'Your name'}
            className={compact ? 'h-11 bg-[#2d241e] border-[#faf6ee]/15 text-[#faf6ee] placeholder:text-[#a99c89]' : 'h-11 bg-[#faf6ee] border-[#362a1f]/18'}
          />
        </div>
        <div className="flex flex-col gap-1">
          <Label htmlFor={compact ? 'fn-email' : 'hn-email'} className={compact ? 'text-xs text-[#e4d8c2]' : 'text-xs font-semibold text-[#221c16]'}>
            {lang === 'he' ? 'אימייל' : 'Email'}
          </Label>
          <Input
            id={compact ? 'fn-email' : 'hn-email'}
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className={compact ? 'h-11 bg-[#2d241e] border-[#faf6ee]/15 text-[#faf6ee] placeholder:text-[#a99c89]' : 'h-11 bg-[#faf6ee] border-[#362a1f]/18'}
          />
        </div>
        <div className={compact ? 'flex flex-col gap-1' : 'flex flex-col gap-1 sm:col-span-2'}>
          <Label htmlFor={compact ? 'fn-phone' : 'hn-phone'} className={compact ? 'text-xs text-[#e4d8c2]' : 'text-xs font-semibold text-[#221c16]'}>
            {lang === 'he' ? 'טלפון' : 'Phone'}
          </Label>
          <Input
            id={compact ? 'fn-phone' : 'hn-phone'}
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="058-000-0000"
            className={compact ? 'h-11 bg-[#2d241e] border-[#faf6ee]/15 text-[#faf6ee] placeholder:text-[#a99c89]' : 'h-11 bg-[#faf6ee] border-[#362a1f]/18'}
          />
        </div>
      </div>

      <label
        className={
          compact
            ? 'flex min-h-11 cursor-pointer items-center gap-2.5 text-xs text-[#e4d8c2]'
            : 'flex min-h-11 cursor-pointer items-center gap-2.5 rounded-xl bg-[#efe7d8] px-3.5 py-2 text-sm font-medium text-[#221c16]'
        }
      >
        <Checkbox
          data-testid={compact ? 'footer-bday-check' : 'home-bday-check'}
          checked={birthdayClub}
          onCheckedChange={(v) => setBirthdayClub(Boolean(v))}
          className={
            compact
              ? 'border-[#d0c3ae]/70 bg-[#2d241e] data-[state=checked]:border-[#e3a74f] data-[state=checked]:bg-[#e3a74f] data-[state=checked]:text-[#1f1a16]'
              : ''
          }
        />
        <Cake className={compact ? 'size-4 text-[#e3a74f]' : 'size-4 text-[#c9852e]'} aria-hidden="true" />
        <span>{lang === 'he' ? 'הצטרפות למועדון ימי ההולדת' : 'Join the Birthday Club'}</span>
      </label>

      {birthdayClub && (
        <div className="flex flex-col gap-1.5">
          <Label className={compact ? 'text-xs text-[#e4d8c2]' : 'text-xs font-semibold text-[#221c16]'}>
            {lang === 'he' ? 'חודש יום ההולדת של הילד/ה' : "Child's birthday month"}
          </Label>
          <Select value={birthMonth} onValueChange={setBirthMonth}>
            <SelectTrigger className={compact ? 'h-11 bg-[#2d241e] border-[#faf6ee]/15 text-[#faf6ee]' : 'h-11 bg-[#faf6ee] border-[#362a1f]/18'}>
              <SelectValue placeholder={lang === 'he' ? 'בחירת חודש' : 'Select month'} />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {MONTHS[lang].map((m) => (
                  <SelectItem key={m} value={m}>
                    {m}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
      )}

      {error && (
        <p className={compact ? 'text-xs font-medium text-[#f4a582]' : 'text-xs font-medium text-[#a64628]'}>
          {error}
        </p>
      )}

      <Button
        type="submit"
        className={
          compact
            ? 'h-11 w-fit rounded-full bg-[#e3a74f] px-6 text-xs font-bold text-[#1f1a16] hover:bg-[#f0ba6a] press-detent'
            : 'h-12 w-full rounded-full bg-[#2f4f3a] text-sm font-bold text-[#faf6ee] hover:bg-[#233c2c] press-detent sm:w-fit sm:px-7'
        }
      >
        {lang === 'he' ? 'הרשמה לרשימה' : 'Join Our List'}
      </Button>
    </form>
  )
}

export function ContactAndFooter({
  lang,
  prefillMessage,
  prefillType,
  onNavigate,
}: ContactAndFooterProps) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [date, setDate] = useState('')
  const [guests, setGuests] = useState('')
  const [notes, setNotes] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (prefillMessage) {
      setNotes(prefillMessage)
      setSubmitted(false)
    }
  }, [prefillMessage, prefillType])

  const handleInquiry = (e: FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !phone.trim() || !notes.trim()) {
      setError(
        lang === 'he'
          ? 'נא למלא שם, טלפון ומה אתם מתכננים.'
          : 'Please include your name, phone number, and what you are planning.',
      )
      return
    }
    setError('')
    setSubmitted(true)
    toast.success(
      lang === 'he'
        ? `הבקשה הוכנה לשליחה אל ${SITE_CONFIG.contact.email}`
        : `Inquiry ready for ${SITE_CONFIG.contact.email}`,
    )
  }

  const mailtoInquiry = `mailto:${SITE_CONFIG.contact.email}?subject=${encodeURIComponent(
    `GO.Land Inquiry — ${name || 'Guest'}`,
  )}&body=${encodeURIComponent(
    `Name: ${name}\nPhone: ${phone}\nEmail: ${email}\nPreferred Date: ${date}\nGuests/Children: ${guests}\nPlan:\n${notes}`,
  )}`

  return (
    <>
      {/* Newsletter & Birthday Club Home Section */}
      <section id="newsletter" className="bg-[#efe7d8] section-rhythm border-t border-[#362a1f]/10">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="flex flex-col gap-3 lg:col-span-5">
              <h2 className="font-display text-[clamp(1.85rem,4vw,2.75rem)] font-black text-[#221c16] leading-[1.08]">
                {SITE_CONFIG.openingBanner.badge[lang]}
              </h2>
              <p className="text-base leading-relaxed text-[#5b5044]">
                {SITE_CONFIG.openingBanner.message[lang]}
              </p>
              <p className="text-xs leading-relaxed text-[#5b5044]">
                {COPY.activities.parties.clubNote[lang]}
              </p>
            </div>
            <div className="lodge-surface-bright p-5 sm:p-7 lg:col-span-7">
              <NewsletterForm lang={lang} />
            </div>
          </div>
        </div>
      </section>

      {/* Contact, Check a Date & Map Section */}
      <section id="contact" className="parchment-canvas section-rhythm overflow-x-clip">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="flex flex-col gap-3 max-w-2xl">
            <h2 className="font-display text-[clamp(2rem,4.6vw,3.15rem)] font-black tracking-[-0.025em] text-[#221c16] leading-[1.06]">
              {lang === 'he' ? 'בדקו תאריך או דברו איתנו' : 'Check a Date & Contact'}
            </h2>
            <p className="text-base text-[#5b5044]">
              {SITE_CONFIG.contact.address[lang]} ·{' '}
              <a href={SITE_CONFIG.contact.phoneHref} className="font-semibold text-[#2f4f3a] underline-offset-2 hover:underline">
                {SITE_CONFIG.contact.phoneDisplay}
              </a>{' '}
              ·{' '}
              <a href={`mailto:${SITE_CONFIG.contact.email}`} className="font-semibold text-[#2f4f3a] underline-offset-2 hover:underline">
                {SITE_CONFIG.contact.email}
              </a>
            </p>
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            {/* Contact / Check a Date form */}
            <div className="lodge-surface-bright blueprint-layer p-5 sm:p-7 lg:col-span-6">
              {submitted ? (
                <div data-testid="contact-success" className="flex flex-col gap-4 py-4">
                  <div className="inline-flex size-12 items-center justify-center rounded-full bg-[#2f4f3a]/15 text-[#2f4f3a]">
                    <CheckCircle2 className="size-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#221c16]">
                    {lang === 'he' ? 'קיבלנו את הפרטים!' : 'Got your request!'}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#5b5044]">
                    {lang === 'he'
                      ? `טופס זה מוגדר לשליחה אל ${SITE_CONFIG.contact.email}. לחצו למטה כדי לפתוח את האימייל מוכן או עברו לוואטסאפ.`
                      : `This form targets ${SITE_CONFIG.contact.email}. In preview mode, click below to open it ready in your email app or jump straight to WhatsApp.`}
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <Button asChild className="h-11 rounded-full bg-[#2f4f3a] text-[#faf6ee]">
                      <a href={mailtoInquiry}>
                        <Mail className="size-4" data-icon="inline-start" />
                        {lang === 'he' ? 'פתיחת אימייל' : 'Open Email Draft'}
                      </a>
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setSubmitted(false)}
                      className="h-11 rounded-full border-[#362a1f]/20"
                    >
                      {lang === 'he' ? 'פנייה חדשה' : 'Send Another'}
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleInquiry} className="flex flex-col gap-4" noValidate>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor="c-name" className="text-xs font-semibold">
                        {lang === 'he' ? 'שם' : 'Name'} *
                      </Label>
                      <Input
                        id="c-name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="h-11 bg-[#faf6ee] border-[#362a1f]/18"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor="c-phone" className="text-xs font-semibold">
                        {lang === 'he' ? 'טלפון' : 'Phone'} *
                      </Label>
                      <Input
                        id="c-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="h-11 bg-[#faf6ee] border-[#362a1f]/18"
                      />
                    </div>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor="c-email" className="text-xs font-semibold">
                        {lang === 'he' ? 'אימייל' : 'Email'}
                      </Label>
                      <Input
                        id="c-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="h-11 bg-[#faf6ee] border-[#362a1f]/18"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor="c-date" className="text-xs font-semibold">
                        {lang === 'he' ? 'תאריך מועדף' : 'Preferred date'}
                      </Label>
                      <Input
                        id="c-date"
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="h-11 bg-[#faf6ee] border-[#362a1f]/18"
                      />
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="c-guests" className="text-xs font-semibold">
                      {lang === 'he' ? 'מספר ילדים / משתתפים' : 'Number of children / guests'}
                    </Label>
                    <Input
                      id="c-guests"
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      placeholder={lang === 'he' ? 'לדוגמה: 20 ילדים' : 'e.g. 20 children'}
                      className="h-11 bg-[#faf6ee] border-[#362a1f]/18"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="c-notes" className="text-xs font-semibold">
                      {lang === 'he' ? 'מה אתם מתכננים?' : "What you're planning"} *
                    </Label>
                    <Textarea
                      id="c-notes"
                      rows={4}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={
                        lang === 'he'
                          ? 'יום הולדת, בר מצווה, ערב צוות, יחידה או סשן משחק...'
                          : 'Birthday party, bar mitzvah, corporate outing, unit event, or game session...'
                      }
                      className="bg-[#faf6ee] border-[#362a1f]/18"
                    />
                  </div>
                  {error && <p className="text-xs font-medium text-[#a64628]">{error}</p>}
                  <Button
                    type="submit"
                    size="lg"
                    className="h-12 w-full rounded-full bg-[#2f4f3a] text-sm font-bold text-[#faf6ee] hover:bg-[#233c2c] press-detent"
                  >
                    <Send className="size-4" data-icon="inline-start" />
                    {lang === 'he' ? 'שליחת פנייה' : 'Check a Date / Send Inquiry'}
                  </Button>
                </form>
              )}
            </div>

            {/* Map Embed + Mobile Deep Links */}
            <div className="flex flex-col gap-4 lg:col-span-6">
              <div className="lodge-frame aspect-[16/11] w-full bg-[#e4d8c2]">
                <iframe
                  title="GO.Land Delek Mall Katzrin Map"
                  src={SITE_CONFIG.contact.mapEmbedSrc}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                <Button
                  asChild
                  variant="outline"
                  className="h-12 rounded-2xl border-[#362a1f]/18 bg-[#faf6ee] text-xs font-semibold press-detent"
                >
                  <a href={SITE_CONFIG.contact.wazeHref} target="_blank" rel="noreferrer">
                    <Navigation className="size-4 text-[#2f4f3a]" data-icon="inline-start" />
                    Waze
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="h-12 rounded-2xl border-[#362a1f]/18 bg-[#faf6ee] text-xs font-semibold press-detent"
                >
                  <a href={SITE_CONFIG.contact.googleMapsHref} target="_blank" rel="noreferrer">
                    <MapPin className="size-4 text-[#c9852e]" data-icon="inline-start" />
                    {lang === 'he' ? 'מפות' : 'Maps'}
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="h-12 rounded-2xl border-[#362a1f]/18 bg-[#faf6ee] text-xs font-semibold press-detent"
                >
                  <a href={SITE_CONFIG.contact.phoneHref}>
                    <Phone className="size-4 text-[#2f4f3a]" data-icon="inline-start" />
                    {lang === 'he' ? 'חיוג' : 'Call'}
                  </a>
                </Button>
                <Button
                  asChild
                  className="h-12 rounded-2xl bg-[#2f4f3a] text-xs font-semibold text-[#faf6ee] hover:bg-[#233c2c] press-detent"
                >
                  <a href={SITE_CONFIG.contact.whatsappHref} target="_blank" rel="noreferrer">
                    <MessageCircle className="size-4" data-icon="inline-start" />
                    WhatsApp
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <BrushDivider from="var(--surface-canvas)" to="var(--surface-basalt)" />

      {/* Footer with Secondary Menu, Duplicate Newsletter + Birthday Club & Accessibility Dialog */}
      <footer className="basalt-lodge-band pt-12 pb-36 text-[#faf6ee] md:pb-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="flex flex-col gap-3 lg:col-span-4">
              <span className="brand-mark text-3xl font-black tracking-[-0.03em] text-[#faf6ee]">
                GO<span className="text-[#e3a74f]">.</span>Land
              </span>
              <p className="font-script-locale text-2xl text-[#e3a74f]">{COPY.tagline[lang]}</p>
              <p className="text-sm text-[#d0c3ae]">{SITE_CONFIG.contact.address[lang]}</p>
              <div className="flex flex-wrap gap-3 pt-1 text-xs text-[#d0c3ae]">
                {SITE_CONFIG.contact.socials.map((s) => (
                  <a
                    key={s.platform}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#e3a74f] transition-colors"
                  >
                    {s.platform}: {s.handle}
                    <ExternalLink className="size-3" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>

            <div className="lg:col-span-3">
              <h3 className="font-display text-sm font-bold text-[#faf6ee]">
                {lang === 'he' ? 'קישורים נוספים' : 'Community'}
              </h3>
              <ul className="mt-3 flex flex-col gap-2 text-sm text-[#d0c3ae]">
                <li>
                  <button type="button" onClick={() => onNavigate('about')} className="hover:text-[#e3a74f] cursor-pointer">
                    {lang === 'he' ? 'עלינו' : 'About Us'}
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onNavigate('idf')} className="hover:text-[#e3a74f] cursor-pointer">
                    {lang === 'he' ? 'חיילים וצה״ל' : 'Soldiers & IDF'}
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onNavigate('camps')} className="hover:text-[#e3a74f] cursor-pointer">
                    {lang === 'he' ? 'קייטנות' : 'Camps'}
                  </button>
                </li>
                <li>
                  <Dialog>
                    <DialogTrigger asChild>
                      <button
                        type="button"
                        data-testid="accessibility-trigger"
                        className="inline-flex items-center gap-1.5 hover:text-[#e3a74f] cursor-pointer"
                      >
                        <Accessibility className="size-4" aria-hidden="true" />
                        {lang === 'he' ? 'הצהרת נגישות' : 'Accessibility'}
                      </button>
                    </DialogTrigger>
                    <DialogContent className="border-[#362a1f]/15 bg-[#faf6ee] text-[#221c16] sm:max-w-lg">
                      <DialogHeader>
                        <DialogTitle className="font-display text-xl font-bold">
                          {COPY.accessibility.title[lang]}
                        </DialogTitle>
                        <DialogDescription className="text-sm leading-relaxed text-[#5b5044]">
                          {COPY.accessibility.body[lang]}
                        </DialogDescription>
                      </DialogHeader>
                      <div className="rounded-xl bg-[#efe7d8] p-4 font-mono text-sm font-semibold text-[#221c16]">
                        {SITE_CONFIG.accessibilityPlaceholder}
                      </div>
                      <p className="text-xs text-[#5b5044]">
                        {SITE_CONFIG.contact.address[lang]} · {SITE_CONFIG.contact.email}
                      </p>
                    </DialogContent>
                  </Dialog>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-5">
              <h3 className="font-display text-sm font-bold text-[#faf6ee]">
                {lang === 'he' ? 'רשימת התפוצה ומועדון ימי הולדת' : 'Newsletter & Birthday Club'}
              </h3>
              <div className="mt-3">
                <NewsletterForm lang={lang} compact />
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-2 border-t border-[#faf6ee]/12 pt-6 text-xs text-[#a99c89] sm:flex-row sm:items-center sm:justify-between">
            <span>
              © {new Date().getFullYear()} <span className="brand-mark">GO.Land</span> ·{' '}
              {SITE_CONFIG.shabbatNote[lang]}
            </span>
            <span>
              {SITE_CONFIG.contact.email} · {SITE_CONFIG.accessibilityPlaceholder}
            </span>
          </div>
        </div>
      </footer>
    </>
  )
}
