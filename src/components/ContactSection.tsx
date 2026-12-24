import { useEffect, useState, type FormEvent } from 'react';
import { Check, Clock, Copy, ExternalLink, Mail, MapPin, Phone, Send } from 'lucide-react';
import { CAFE_INFO } from '../data/cafeData';
import type { Language, Translations } from '../data/translations';
import {
  buildNoteSummaryText,
  validateInquiry,
  type CafeOpenStatus,
  type InquiryInput,
} from '../utils/cafeLogic';
import { KhmerOrnament } from './KhmerOrnament';

const LAST_NOTE_KEY = '1989cafe_last_note';

const INITIAL_FORM: InquiryInput = {
  name: '',
  contact: '',
  partySize: '2 Guests',
  preferredTime: 'Morning (7:00 AM – 10:30 AM)',
  message: '',
};

interface ContactSectionProps {
  lang: Language;
  t: Translations['contact'];
  openStatus: CafeOpenStatus;
  prefilledMessage: string;
  onConsumedPrefill: () => void;
}

export function ContactSection({
  lang,
  t,
  openStatus,
  prefilledMessage,
  onConsumedPrefill,
}: ContactSectionProps) {
  const [form, setForm] = useState<InquiryInput>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof InquiryInput, string>>>({});
  const [submittedNote, setSubmittedNote] = useState<InquiryInput | null>(() => {
    try {
      const saved = localStorage.getItem(LAST_NOTE_KEY);
      if (!saved) return null;
      const parsed = JSON.parse(saved) as Partial<InquiryInput>;
      if (parsed && typeof parsed.name === 'string' && typeof parsed.contact === 'string') {
        return {
          name: parsed.name,
          contact: parsed.contact,
          partySize: parsed.partySize || INITIAL_FORM.partySize,
          preferredTime: parsed.preferredTime || INITIAL_FORM.preferredTime,
          message: parsed.message || '',
        };
      }
    } catch {
      // Ignore storage errors
    }
    return null;
  });
  const [copiedNote, setCopiedNote] = useState(false);

  useEffect(() => {
    if (!prefilledMessage) return;
    setSubmittedNote(null);
    setForm((prev) => ({
      ...prev,
      message: prefilledMessage,
    }));
    onConsumedPrefill();
  }, [prefilledMessage, onConsumedPrefill]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = validateInquiry(form);
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }
    const savedNote = { ...form };
    setErrors({});
    setSubmittedNote(savedNote);
    try {
      localStorage.setItem(LAST_NOTE_KEY, JSON.stringify(savedNote));
    } catch {
      // Ignore storage quota errors
    }
  };

  const resetForm = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setSubmittedNote(null);
    setCopiedNote(false);
    try {
      localStorage.removeItem(LAST_NOTE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const handleCopyNote = async () => {
    if (!submittedNote) return;
    try {
      await navigator.clipboard.writeText(buildNoteSummaryText(submittedNote));
      setCopiedNote(true);
      setTimeout(() => setCopiedNote(false), 1800);
    } catch {
      // Ignore clipboard errors in restricted browsers
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="paper-texture-soft relative py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
        {/* Heading */}
        <div className="reveal-section mx-auto max-w-3xl text-center">
          <p className="text-xs sm:text-sm tracking-[0.2em] text-[#777653] font-medium">
            <span className={lang === 'km' ? 'font-khmer tracking-normal' : ''}>{t.eyebrow}</span>
            <span className="mx-2.5 text-[#B18A50]" aria-hidden="true">
              ·
            </span>
            <span className="font-khmer text-[#581F2B]">ទំនាក់ទំនង &amp; ទីតាំង</span>
          </p>
          <h2
            id="contact-heading"
            className={`mt-4 text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-tight text-[#581F2B] ${
              lang === 'km' ? 'font-khmer leading-[1.35]' : 'font-display'
            }`}
            style={{ textWrap: 'balance' }}
          >
            {t.heading}
          </h2>
          <KhmerOrnament tone="gold" className="my-6" />
          <p
            className={`mx-auto max-w-2xl text-base leading-relaxed text-[#38291F]/85 ${
              lang === 'km' ? 'font-khmer' : ''
            }`}
          >
            {t.intro}
          </p>
        </div>

        {/* Two-column layout: Details + Vintage Illustrated Map Card */}
        <div className="reveal-section mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left: Heritage Contact Ledger */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-[#F2E6CE] border border-[#A68B70]/55 p-7 sm:p-9 shadow-[0_10px_28px_-20px_rgba(56,41,31,0.35)]">
            <div className="space-y-7">
              <div className="flex items-start gap-4 border-b border-[#A68B70]/30 pb-6">
                <MapPin className="w-5 h-5 mt-0.5 text-[#581F2B] shrink-0" strokeWidth={1.6} />
                <div>
                  <h3
                    className={`text-lg font-semibold text-[#38291F] ${
                      lang === 'km' ? 'font-khmer' : 'font-display'
                    }`}
                  >
                    {t.addressTitle}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#38291F]/85">
                    {CAFE_INFO.addressLine1}
                    <br />
                    {CAFE_INFO.addressLine2}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 border-b border-[#A68B70]/30 pb-6">
                <Clock className="w-5 h-5 mt-0.5 text-[#581F2B] shrink-0" strokeWidth={1.6} />
                <div>
                  <h3
                    className={`text-lg font-semibold text-[#38291F] ${
                      lang === 'km' ? 'font-khmer' : 'font-display'
                    }`}
                  >
                    {t.hoursTitle}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#38291F]/85 tabular-nums">
                    <span
                      className={`block font-medium mb-1 ${
                        openStatus.isOpen ? 'text-[#4F613E]' : 'text-[#581F2B]'
                      } ${lang === 'km' ? 'font-khmer' : ''}`}
                    >
                      {lang === 'km' ? openStatus.labelKm : openStatus.labelEn}
                      <span className="ml-2 text-xs font-normal text-[#777653]">
                        ({openStatus.localTimeText} Siem Reap)
                      </span>
                    </span>
                    {CAFE_INFO.hoursWeekday}
                    <br />
                    <span className="text-[#777653]">{CAFE_INFO.hoursKitchen}</span>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 border-b border-[#A68B70]/30 pb-6">
                <Phone className="w-5 h-5 mt-0.5 text-[#581F2B] shrink-0" strokeWidth={1.6} />
                <div>
                  <h3
                    className={`text-lg font-semibold text-[#38291F] ${
                      lang === 'km' ? 'font-khmer' : 'font-display'
                    }`}
                  >
                    {t.phoneTitle}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#38291F]/85 tabular-nums">
                    <a
                      href={CAFE_INFO.phoneHref}
                      className="hover:text-[#581F2B] underline decoration-[#B18A50]/60 underline-offset-4"
                    >
                      {CAFE_INFO.phone}
                    </a>
                    <br />
                    <a
                      href={`mailto:${CAFE_INFO.email}`}
                      className="hover:text-[#581F2B] underline decoration-[#B18A50]/60 underline-offset-4"
                    >
                      {CAFE_INFO.email}
                    </a>
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
              <span
                className={`text-xs tracking-[0.15em] text-[#777653] ${
                  lang === 'km' ? 'font-khmer tracking-normal' : ''
                }`}
              >
                {t.followUs}
              </span>
              {CAFE_INFO.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#581F2B] hover:text-[#B18A50] underline decoration-[#A68B70]/60 underline-offset-4 transition-colors"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          {/* Right: Vintage Cartographic Siem Reap Map Card with direct Google Maps link */}
          <div className="lg:col-span-7 flex flex-col bg-[#F2E6CE] border border-[#A68B70]/55 p-3 sm:p-4 shadow-[0_10px_28px_-20px_rgba(56,41,31,0.35)]">
            <div className="relative flex-1 min-h-[320px] sm:min-h-[380px] w-full overflow-hidden border border-[#A68B70]/45 bg-[#EAE0C8]">
              {/* Illustrated 1989 Siem Reap neighborhood parchment map */}
              <svg
                viewBox="0 0 640 420"
                className="h-full w-full object-cover"
                role="img"
                aria-label="Illustrated vintage street map of Sangkat Sla Kram, Siem Reap showing the location of 1989 Cafe"
              >
                <defs>
                  <pattern
                    id="map-hatch"
                    width="12"
                    height="12"
                    patternUnits="userSpaceOnUse"
                    patternTransform="rotate(45)"
                  >
                    <line
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="12"
                      stroke="#A68B70"
                      strokeOpacity="0.14"
                      strokeWidth="1"
                    />
                  </pattern>
                </defs>

                {/* Base parchment & gentle blocks */}
                <rect width="640" height="420" fill="#ECE0C6" />
                <rect x="0" y="0" width="640" height="420" fill="url(#map-hatch)" />

                {/* Land parcels */}
                <rect x="40" y="45" width="150" height="105" fill="#E1D2B1" opacity="0.65" />
                <rect x="275" y="40" width="155" height="90" fill="#E1D2B1" opacity="0.55" />
                <rect x="455" y="65" width="150" height="130" fill="#D9D7BE" opacity="0.55" />
                <rect x="330" y="210" width="175" height="125" fill="#E1D2B1" opacity="0.62" />
                <rect x="65" y="245" width="145" height="115" fill="#D9D7BE" opacity="0.48" />

                {/* Siem Reap River winding north-south */}
                <path
                  d="M235 -10 C225 75, 258 135, 240 215 C220 300, 268 355, 252 435"
                  fill="none"
                  stroke="#9AA59C"
                  strokeWidth="26"
                  strokeLinecap="round"
                  opacity="0.55"
                />
                <path
                  d="M235 -10 C225 75, 258 135, 240 215 C220 300, 268 355, 252 435"
                  fill="none"
                  stroke="#6D7A6E"
                  strokeWidth="1.5"
                  strokeDasharray="6 6"
                  opacity="0.6"
                />

                {/* Vintage street grid */}
                <path d="M0 165 L640 165" stroke="#C6B192" strokeWidth="10" />
                <path d="M0 165 L640 165" stroke="#F7EFE0" strokeWidth="1.2" />

                <path d="M0 295 L640 280" stroke="#C6B192" strokeWidth="8" />
                <path d="M310 0 L315 420" stroke="#C6B192" strokeWidth="9" />
                <path d="M510 0 L500 420" stroke="#C6B192" strokeWidth="7" />
                <path d="M125 0 L135 420" stroke="#C6B192" strokeWidth="6" />
                <path d="M312 225 L505 225" stroke="#D1C0A5" strokeWidth="5" />

                {/* Subtle compass rose */}
                <g transform="translate(570 68)" opacity="0.72">
                  <circle r="24" fill="none" stroke="#581F2B" strokeWidth="1" />
                  <path d="M0 -28 L4 0 L0 28 L-4 0 Z" fill="#581F2B" fillOpacity="0.8" />
                  <path d="M-28 0 L0 4 L28 0 L0 -4 Z" fill="#B18A50" fillOpacity="0.75" />
                  <text
                    x="0"
                    y="-32"
                    textAnchor="middle"
                    fill="#581F2B"
                    fontSize="10"
                    fontFamily="Playfair Display, serif"
                    fontWeight="600"
                  >
                    N
                  </text>
                </g>

                {/* Geographic labels */}
                <text
                  x="220"
                  y="112"
                  fill="#545E55"
                  fontSize="11"
                  fontFamily="Lora, serif"
                  fontStyle="italic"
                  transform="rotate(-84 220 112)"
                >
                  Siem Reap River
                </text>
                <text
                  x="96"
                  y="206"
                  fill="#5A4637"
                  fontSize="12"
                  fontFamily="Playfair Display, serif"
                  fontWeight="600"
                >
                  Old Market Quarter
                </text>
                <text
                  x="338"
                  y="153"
                  fill="#5A4637"
                  fontSize="11"
                  fontFamily="Lora, serif"
                >
                  Angkor Tree Street
                </text>
                <text
                  x="398"
                  y="322"
                  fill="#5A4637"
                  fontSize="12"
                  fontFamily="Playfair Display, serif"
                  fontStyle="italic"
                >
                  Sangkat Sla Kram
                </text>

                {/* 1989 Cafe vintage pin marker */}
                <g transform="translate(410 225)">
                  <circle r="24" fill="#581F2B" fillOpacity="0.14" />
                  <circle r="15" fill="#581F2B" stroke="#F2E6CE" strokeWidth="2.5" />
                  <circle r="4.5" fill="#B18A50" />
                  <g transform="translate(0 -34)">
                    <rect
                      x="-58"
                      y="-18"
                      width="116"
                      height="28"
                      fill="#3E151E"
                      stroke="#B18A50"
                      strokeWidth="1.2"
                    />
                    <text
                      x="0"
                      y="1"
                      textAnchor="middle"
                      fill="#F7EFE0"
                      fontSize="12.5"
                      fontFamily="Playfair Display, serif"
                      fontWeight="600"
                    >
                      1989 Cafe
                    </text>
                  </g>
                </g>

                {/* Framing border */}
                <rect
                  x="12"
                  y="12"
                  width="616"
                  height="396"
                  fill="none"
                  stroke="#581F2B"
                  strokeOpacity="0.35"
                  strokeWidth="1"
                />
              </svg>
            </div>

            {/* Map footer cleanly separated beneath the illustrated frame */}
            <div className="mt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#3E151E] px-5 py-3.5 border border-[#B18A50]/65 text-[#F2E6CE]">
              <div className="text-xs sm:text-sm">
                <p className="font-display font-semibold text-[#F7EFE0]">
                  Sangkat Sla Kram, Siem Reap
                </p>
                <p className="text-[#F2E6CE]/75 text-xs">
                  Angkor Tree Street · Direct navigation via Google Maps
                </p>
              </div>
              <a
                href={CAFE_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center justify-center gap-2 border border-[#B18A50] bg-[#B18A50] px-4 py-2 text-xs font-semibold tracking-wide text-[#38291F] whitespace-nowrap shrink-0 transition-colors hover:bg-[#C8A56B] ${
                  lang === 'km' ? 'font-khmer tracking-normal' : ''
                }`}
              >
                {t.openMaps}
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Interactive Postcard Inquiry / Table Hold Form (commented out) */}
        {/*
        <div className="reveal-section mt-14 bg-[#F2E6CE] border border-[#A68B70]/55 p-7 sm:p-10 shadow-[0_10px_28px_-20px_rgba(56,41,31,0.35)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-4">
              <p
                className={`text-xs tracking-[0.18em] text-[#777653] ${
                  lang === 'km' ? 'font-khmer tracking-normal' : ''
                }`}
              >
                {t.tableNoteEyebrow}
              </p>
              <h3
                className={`mt-2 text-2xl sm:text-3xl font-semibold text-[#581F2B] leading-snug ${
                  lang === 'km' ? 'font-khmer' : 'font-display'
                }`}
              >
                {t.tableNoteHeading}
              </h3>
              <p
                className={`mt-3 text-sm leading-relaxed text-[#38291F]/80 ${
                  lang === 'km' ? 'font-khmer' : ''
                }`}
              >
                {t.tableNoteIntro}
              </p>
            </div>

            <div className="lg:col-span-8">
              {submittedNote ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="border border-[#B18A50] bg-[#F7EFE0] p-7 text-center"
                >
                  <p className="font-khmer text-sm text-[#581F2B]">អរគុណច្រើន</p>
                  <h4
                    className={`mt-2 text-2xl font-semibold text-[#38291F] ${
                      lang === 'km' ? 'font-khmer' : 'font-display'
                    }`}
                  >
                    {t.thankYouPrefix} {submittedNote.name}.
                  </h4>
                  <p className="mx-auto mt-2 text-xs tracking-[0.14em] text-[#777653]">
                    {t.lastSavedBadge} · {submittedNote.partySize} · {submittedNote.preferredTime}
                  </p>
                  <p
                    className={`mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#38291F]/82 ${
                      lang === 'km' ? 'font-khmer' : ''
                    }`}
                  >
                    {t.recordedCopy}
                  </p>

                  {submittedNote.message.trim() && (
                    <pre className="mx-auto mt-5 max-w-lg whitespace-pre-wrap border border-[#A68B70]/45 bg-[#F2E6CE]/65 p-3.5 text-left font-body text-xs leading-relaxed text-[#38291F]">
                      {submittedNote.message}
                    </pre>
                  )}

                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={handleCopyNote}
                      className={`inline-flex items-center gap-2 border border-[#581F2B] bg-[#581F2B] px-4 py-2.5 text-xs font-semibold text-[#F7EFE0] transition-colors hover:bg-[#3E151E] ${
                        lang === 'km' ? 'font-khmer' : ''
                      }`}
                    >
                      {copiedNote ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                      {copiedNote ? t.copied : t.copyNote}
                    </button>

                    <a
                      href={CAFE_INFO.phoneHref}
                      className={`inline-flex items-center gap-2 border border-[#A68B70] bg-[#F2E6CE] px-4 py-2.5 text-xs font-semibold text-[#38291F] transition-colors hover:border-[#581F2B] hover:text-[#581F2B] ${
                        lang === 'km' ? 'font-khmer' : ''
                      }`}
                    >
                      <Phone className="h-3.5 w-3.5" />
                      {t.callCafe}
                    </a>

                    <a
                      href={`mailto:${CAFE_INFO.email}?subject=${encodeURIComponent(
                        `1989 Cafe Table Note — ${submittedNote.name}`
                      )}&body=${encodeURIComponent(buildNoteSummaryText(submittedNote))}`}
                      className={`inline-flex items-center gap-2 border border-[#A68B70] bg-[#F2E6CE] px-4 py-2.5 text-xs font-semibold text-[#38291F] transition-colors hover:border-[#581F2B] hover:text-[#581F2B] ${
                        lang === 'km' ? 'font-khmer' : ''
                      }`}
                    >
                      <Mail className="h-3.5 w-3.5" />
                      {t.emailNote}
                    </a>

                    <a
                      href={CAFE_INFO.socials.find((s) => s.label === 'Telegram')?.href ?? 'https://t.me/'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-2 border border-[#A68B70] bg-[#F2E6CE] px-4 py-2.5 text-xs font-semibold text-[#38291F] transition-colors hover:border-[#581F2B] hover:text-[#581F2B] ${
                        lang === 'km' ? 'font-khmer' : ''
                      }`}
                    >
                      <Send className="h-3.5 w-3.5" />
                      {t.openTelegram}
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={resetForm}
                    className={`mt-5 inline-flex items-center justify-center border border-[#A68B70]/70 px-4 py-2 text-xs font-medium text-[#777653] transition-colors hover:border-[#581F2B] hover:text-[#581F2B] ${
                      lang === 'km' ? 'font-khmer' : ''
                    }`}
                  >
                    {t.sendAnother}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="inquiry-name"
                      className={`block text-xs tracking-[0.14em] text-[#38291F] font-medium mb-1.5 ${
                        lang === 'km' ? 'font-khmer tracking-normal' : ''
                      }`}
                    >
                      {t.nameLabel}
                    </label>
                    <input
                      id="inquiry-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                      placeholder={t.namePlaceholder}
                      aria-invalid={Boolean(errors.name)}
                      className="w-full border border-[#A68B70]/70 bg-[#F7EFE0] px-3.5 py-2.5 text-sm text-[#38291F] placeholder:text-[#A68B70] focus:border-[#581F2B] focus:outline-none"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-[#581F2B] font-medium">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-contact"
                      className={`block text-xs tracking-[0.14em] text-[#38291F] font-medium mb-1.5 ${
                        lang === 'km' ? 'font-khmer tracking-normal' : ''
                      }`}
                    >
                      {t.contactLabel}
                    </label>
                    <input
                      id="inquiry-contact"
                      type="text"
                      value={form.contact}
                      onChange={(e) => setForm((prev) => ({ ...prev, contact: e.target.value }))}
                      placeholder={t.contactPlaceholder}
                      aria-invalid={Boolean(errors.contact)}
                      className="w-full border border-[#A68B70]/70 bg-[#F7EFE0] px-3.5 py-2.5 text-sm text-[#38291F] placeholder:text-[#A68B70] focus:border-[#581F2B] focus:outline-none"
                    />
                    {errors.contact && (
                      <p className="mt-1.5 text-xs text-[#581F2B] font-medium">{errors.contact}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-party"
                      className={`block text-xs tracking-[0.14em] text-[#38291F] font-medium mb-1.5 ${
                        lang === 'km' ? 'font-khmer tracking-normal' : ''
                      }`}
                    >
                      {t.partyLabel}
                    </label>
                    <select
                      id="inquiry-party"
                      value={form.partySize}
                      onChange={(e) => setForm((prev) => ({ ...prev, partySize: e.target.value }))}
                      className="w-full border border-[#A68B70]/70 bg-[#F7EFE0] px-3.5 py-2.5 text-sm text-[#38291F] focus:border-[#581F2B] focus:outline-none"
                    >
                      {t.guestOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-time"
                      className={`block text-xs tracking-[0.14em] text-[#38291F] font-medium mb-1.5 ${
                        lang === 'km' ? 'font-khmer tracking-normal' : ''
                      }`}
                    >
                      {t.timeLabel}
                    </label>
                    <select
                      id="inquiry-time"
                      value={form.preferredTime}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, preferredTime: e.target.value }))
                      }
                      className="w-full border border-[#A68B70]/70 bg-[#F7EFE0] px-3.5 py-2.5 text-sm text-[#38291F] focus:border-[#581F2B] focus:outline-none"
                    >
                      {t.timeOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="inquiry-message"
                      className={`block text-xs tracking-[0.14em] text-[#38291F] font-medium mb-1.5 ${
                        lang === 'km' ? 'font-khmer tracking-normal' : ''
                      }`}
                    >
                      {t.messageLabel}
                    </label>
                    <textarea
                      id="inquiry-message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
                      placeholder={t.messagePlaceholder}
                      aria-invalid={Boolean(errors.message)}
                      className="w-full border border-[#A68B70]/70 bg-[#F7EFE0] px-3.5 py-2.5 text-sm text-[#38291F] placeholder:text-[#A68B70] focus:border-[#581F2B] focus:outline-none resize-y"
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-[#581F2B] font-medium">{errors.message}</p>
                    )}
                  </div>

                  <div className="sm:col-span-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                    <p
                      className={`text-xs text-[#777653] ${
                        lang === 'km' ? 'font-khmer' : 'italic'
                      }`}
                    >
                      {t.localHint}
                    </p>
                    <button
                      type="submit"
                      className={`inline-flex items-center justify-center border border-[#581F2B] bg-[#581F2B] px-7 py-3 text-sm font-semibold tracking-wide text-[#F7EFE0] transition-colors duration-200 hover:bg-[#3E151E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B18A50] ${
                        lang === 'km' ? 'font-khmer tracking-normal' : ''
                      }`}
                    >
                      {t.sendNote}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
        */}
      </div>
    </section>
  );
}
