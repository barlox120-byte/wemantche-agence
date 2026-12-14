import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Check,
  ChevronDown,
  FileText,
  Globe,
  Layers,
  Lock,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Pause,
  Play,
  Receipt,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { ToolIcon } from '../components/ToolIcon';
import { useI18n } from '../i18n/I18nContext';
import type { AgencyServiceStatus } from '../i18n/types';
import heroSkyBackdrop from '../assets/images/hero_sky_clouds_1796650245833.jpg';

interface AgencyPole {
  id: string;
  name: string;
  specialtyFr: string;
  specialtyEn: string;
  categoryFr: string;
  categoryEn: string;
  icon: string;
  status: AgencyServiceStatus;
  descriptionFr: string;
  descriptionEn: string;
  href?: string;
}

interface AgencyOffer {
  id: string;
  nameFr: string;
  nameEn: string;
  price: number;
  currency: string;
  featuresFr: string[];
  featuresEn: string[];
  featured?: boolean;
  href?: string;
}

const REDACTION_PLATFORM_URL = 'https://redaction.wemantche.com/';

const AGENCY_POLES: AgencyPole[] = [
  {
    id: 'redaction',
    name: 'Wemantche Rédaction',
    specialtyFr: 'Articles web, pages d’entreprise & courriers',
    specialtyEn: 'Web articles, brand copy & official letters',
    categoryFr: 'Pôle Éditorial',
    categoryEn: 'Editorial Division',
    icon: 'FileText',
    status: 'FEATURED',
    href: REDACTION_PLATFORM_URL,
    descriptionFr:
      'Rédaction d’articles de fond, textes de sites web, discours, dossiers de présentation et courriers professionnels adaptés à votre image.',
    descriptionEn:
      'Long-form articles, website copy, executive decks, and formal business letters written in your brand voice.',
  },
  {
    id: 'cv',
    name: 'Wemantche CV',
    specialtyFr: 'CV modernes ATS & lettres de motivation',
    specialtyEn: 'Modern ATS resumes & cover letters',
    categoryFr: 'Pôle Carrière',
    categoryEn: 'Career Division',
    icon: 'Briefcase',
    status: 'FEATURED',
    descriptionFr:
      'Conception de CV percutants optimisés pour les recruteurs et logiciels ATS, accompagnés de lettres de motivation ciblées.',
    descriptionEn:
      'Sharp, recruiter-friendly resumes optimized for ATS screening alongside tailored cover letters.',
  },
  {
    id: 'devis',
    name: 'Wemantche Devis',
    specialtyFr: 'Devis détaillés, proformas & offres',
    specialtyEn: 'Itemized quotes, proformas & proposals',
    categoryFr: 'Pôle Commercial',
    categoryEn: 'Commercial Division',
    icon: 'Receipt',
    status: 'ACTIVE',
    descriptionFr:
      'Préparation de devis structurés, factures proformas et propositions commerciales claires pour convaincre vos prospects plus vite.',
    descriptionEn:
      'Clear, structured client quotes, proforma invoices, and commercial proposals built to win deals faster.',
  },
];

const AGENCY_OFFERS: AgencyOffer[] = [
  {
    id: 'offre-cv-express',
    nameFr: 'Formule CV Express',
    nameEn: 'Express Resume Pack',
    price: 10000,
    currency: 'XOF',
    featuresFr: [
      'CV moderne optimisé ATS',
      'Mise en page professionnelle PDF & Word',
      'Livraison rapide sous 48h',
    ],
    featuresEn: [
      'Modern ATS-optimized resume',
      'Clean PDF & Word layout',
      'Fast 48h delivery',
    ],
  },
  {
    id: 'offre-carriere-complet',
    nameFr: 'Pack Carrière Complet',
    nameEn: 'Complete Career Pack',
    price: 18000,
    currency: 'XOF',
    featured: true,
    featuresFr: [
      'CV sur mesure + Lettre de motivation',
      'Optimisation du profil LinkedIn',
      '2 séries de retouches incluses',
    ],
    featuresEn: [
      'Custom resume + Cover letter',
      'LinkedIn profile optimization',
      '2 rounds of revisions included',
    ],
  },
  {
    id: 'offre-redaction-web',
    nameFr: 'Pack Rédaction Pro',
    nameEn: 'Pro Copywriting Pack',
    price: 25000,
    currency: 'XOF',
    href: REDACTION_PLATFORM_URL,
    featuresFr: [
      '3 contenus web ou articles structurés',
      'Relecture approfondie & ton adapté',
      'Livraison prête à publier',
    ],
    featuresEn: [
      '3 structured articles or web pages',
      'Full proofreading & tone alignment',
      'Publish-ready files delivered',
    ],
  },
  {
    id: 'offre-business-devis',
    nameFr: 'Pack Business & Devis',
    nameEn: 'Business & Quotes Pack',
    price: 35000,
    currency: 'XOF',
    featuresFr: [
      'Modèles de devis & proformas sur mesure',
      'Rédaction d’offre commerciale complète',
      'Accompagnement prioritaire agence',
    ],
    featuresEn: [
      'Custom quote & proforma templates',
      'Full commercial proposal copy',
      'Priority agency support',
    ],
  },
];

function formatCurrency(amount: number, currency: string, locale: string): string {
  const formatted = new Intl.NumberFormat(locale).format(amount);
  return currency.toUpperCase() === 'XOF' ? `${formatted} FCFA` : `${formatted} ${currency}`;
}

export function LandingPage() {
  const { t, locale, setLocale } = useI18n();

  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [contactEmail, setContactEmail] = useState('');
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);
  const [contactDone, setContactDone] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const promoVideoRef = useRef<HTMLVideoElement | null>(null);
  const [isPromoMuted, setIsPromoMuted] = useState(true);
  const [isPromoPlaying, setIsPromoPlaying] = useState(true);
  const [hasActivatedSound, setHasActivatedSound] = useState(false);

  const numLocale = locale === 'en' ? 'en-US' : 'fr-FR';

  const togglePromoSound = () => {
    const video = promoVideoRef.current;
    if (!video) return;
    if (isPromoMuted) {
      if (!hasActivatedSound) {
        video.currentTime = 0;
        setHasActivatedSound(true);
      }
      video.muted = false;
      setIsPromoMuted(false);
      void video.play();
    } else {
      video.muted = true;
      setIsPromoMuted(true);
    }
  };

  const togglePromoPlay = () => {
    const video = promoVideoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
    } else {
      video.pause();
    }
  };

  const restartPromoVideo = () => {
    const video = promoVideoRef.current;
    if (!video) return;
    video.currentTime = 0;
    video.muted = false;
    setIsPromoMuted(false);
    setHasActivatedSound(true);
    void video.play();
  };

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToContact = (subject?: string) => {
    if (subject) {
      setSelectedSubject(subject);
      setContactDone(false);
    }
    const el = document.getElementById('contact');
    el?.scrollIntoView({ behavior: 'smooth' });
    const input = document.getElementById('contact-email') as HTMLInputElement | null;
    setTimeout(() => input?.focus(), 350);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactEmail.includes('@')) return;
    setContactDone(true);
    setContactEmail('');
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Floating Top Bar (strict 3 zones) */}
      <div className="fixed top-3 sm:top-4 inset-x-0 z-50 px-4 sm:px-6 pointer-events-none">
        <header
          className={`pointer-events-auto max-w-6xl mx-auto px-4 sm:px-5 h-14 sm:h-16 rounded-full flex items-center justify-between gap-6 border backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-200 ${
            isScrolled
              ? 'bg-white/95 border-slate-200/90 shadow-[0_12px_36px_rgba(5,2,33,0.12)]'
              : 'bg-white/85 border-white/70 shadow-[0_8px_28px_rgba(5,2,33,0.08)]'
          }`}
        >
          {/* Zone 1: Brand mark + single-element wordmark */}
          <a
            href="#top"
            className="flex items-center gap-2.5 font-display text-base sm:text-lg font-extrabold tracking-tight text-[#050221] whitespace-nowrap shrink-0"
          >
            <span className="w-8 h-8 rounded-lg bg-white border border-slate-200/80 flex items-center justify-center shadow-sm overflow-hidden shrink-0">
              <img
                src="/assets/wemantche-logo.png"
                alt={`${t.brand.name} — ${t.brand.tagline}`}
                width={32}
                height={32}
                decoding="async"
                className="w-full h-full object-contain p-0.5"
              />
            </span>
            <span>{t.brand.name}</span>
          </a>

          {/* Zone 2: Centered single-line navigation links */}
          <nav
            aria-label={locale === 'en' ? 'Primary navigation' : 'Navigation principale'}
            className="hidden lg:flex items-center gap-7 text-xs sm:text-sm font-medium text-slate-700"
          >
            <a href="#agence" className="hover:text-[#050221] transition-colors whitespace-nowrap shrink-0">
              {t.nav.agency}
            </a>
            <a href="#methode" className="hover:text-[#050221] transition-colors whitespace-nowrap shrink-0">
              {t.nav.method}
            </a>
            <a href="#services" className="hover:text-[#050221] transition-colors whitespace-nowrap shrink-0">
              {t.nav.services}
            </a>
            <a href="#formules" className="hover:text-[#050221] transition-colors whitespace-nowrap shrink-0">
              {t.nav.offers}
            </a>
            <a href="#faq" className="hover:text-[#050221] transition-colors whitespace-nowrap shrink-0">
              {t.nav.faq}
            </a>
          </nav>

          {/* Zone 3: Actions */}
          <div className="hidden md:flex items-center gap-2.5 shrink-0">
            <a
              href="#formules"
              className="h-9 sm:h-10 px-4 rounded-full bg-slate-100/90 border border-[#E2E4EE] text-xs font-semibold text-slate-800 hover:bg-slate-200/80 transition-colors inline-flex items-center whitespace-nowrap shrink-0"
            >
              {t.nav.viewOffers}
            </a>
            <a
              href="#services"
              className="h-9 sm:h-10 px-5 rounded-full bg-[#050221] text-white text-xs font-semibold hover:opacity-90 transition-opacity inline-flex items-center whitespace-nowrap shrink-0 shadow-sm"
            >
              {t.nav.discoverServices}
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="md:hidden w-9 h-9 flex items-center justify-center rounded-full bg-slate-100 border border-slate-200 text-slate-800 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </header>
      </div>

      {/* Floating Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed top-20 inset-x-4 z-50 p-4 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200 shadow-2xl space-y-3 text-sm">
          <nav className="flex flex-col gap-2 font-medium">
            <a href="#agence" onClick={() => setMobileMenuOpen(false)} className="py-1.5">
              {t.nav.agency}
            </a>
            <a href="#methode" onClick={() => setMobileMenuOpen(false)} className="py-1.5">
              {t.nav.method}
            </a>
            <a href="#services" onClick={() => setMobileMenuOpen(false)} className="py-1.5">
              {t.nav.services}
            </a>
            <a href="#formules" onClick={() => setMobileMenuOpen(false)} className="py-1.5">
              {t.nav.offers}
            </a>
            <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="py-1.5">
              {t.nav.faq}
            </a>
          </nav>
          <div className="pt-3 border-t border-slate-200 flex flex-col gap-2">
            <a
              href="#formules"
              onClick={() => setMobileMenuOpen(false)}
              className="h-10 rounded-full border border-slate-300 text-xs font-semibold flex items-center justify-center"
            >
              {t.nav.viewOffers}
            </a>
            <a
              href="#services"
              onClick={() => setMobileMenuOpen(false)}
              className="h-10 rounded-full bg-[#6149E7] text-white text-xs font-semibold flex items-center justify-center"
            >
              {t.nav.discoverServices}
            </a>
          </div>
        </div>
      )}

      <main>
        {/* SECTION 1: Hero Wrapper + Studio Preview */}
        <section
          id="top"
          className="relative overflow-hidden bg-[#67B5F8] pb-12 sm:pb-16"
        >
        {/* User-uploaded Hero background video at full opacity */}
        <video
          src="/assets/hero-sky-bg.mp4"
          poster={heroSkyBackdrop}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center select-none"
        />

        {/* Centered Hero Copy & Dual Pill CTAs */}
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-28 sm:pt-36 text-center">
          <div className="max-w-2xl mx-auto wm-fade-up">
            <h1
              className="font-display font-bold tracking-tight text-[#050221] leading-[1.08]"
              style={{ fontSize: 'clamp(2.25rem, 4.4vw, 3.5rem)', textWrap: 'balance' }}
            >
              {t.hero.title}
            </h1>
            <p className="mt-4 text-sm sm:text-base text-[#050221]/85 leading-relaxed max-w-lg mx-auto font-medium">
              {t.hero.subtitle}
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#services"
                className="h-11 px-6 rounded-full bg-[#6149E7] hover:bg-[#533BD8] text-white text-xs sm:text-sm font-semibold shadow-md shadow-[#6149E7]/20 inline-flex items-center transition-colors whitespace-nowrap shrink-0"
              >
                {t.hero.primaryCta}
              </a>
              <a
                href="#formules"
                className="h-11 px-6 rounded-full bg-white border border-[#E2E4EE] hover:bg-[#F6F5FD] text-[#050221] text-xs sm:text-sm font-semibold inline-flex items-center transition-colors whitespace-nowrap shrink-0 shadow-xs"
              >
                {t.hero.secondaryCta}
              </a>
            </div>
          </div>

          {/* Agency Studio Preview Card with Floating Edge Tags */}
          <div className="mt-12 relative max-w-5xl mx-auto wm-fade-up-delay">
            {/* 4 Subtle Floating Edge Labels */}
            <div
              aria-hidden="true"
              className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/95 border border-[#E6E8F2] shadow-md text-xs font-medium text-slate-700 absolute -top-4 left-24 z-20"
            >
              <FileText className="w-3.5 h-3.5 text-[#6149E7]" />
              <span>{t.hero.floatingTags[0]}</span>
            </div>
            <div
              aria-hidden="true"
              className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/95 border border-[#E6E8F2] shadow-md text-xs font-medium text-slate-700 absolute -top-4 right-24 z-20"
            >
              <Briefcase className="w-3.5 h-3.5 text-[#3B9AE8]" />
              <span>{t.hero.floatingTags[1]}</span>
            </div>
            <div
              aria-hidden="true"
              className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/95 border border-[#E6E8F2] shadow-md text-xs font-medium text-slate-700 absolute top-1/2 -left-4 z-20"
            >
              <Receipt className="w-3.5 h-3.5 text-[#E59A1B]" />
              <span>{t.hero.floatingTags[2]}</span>
            </div>
            <div
              aria-hidden="true"
              className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/95 border border-[#E6E8F2] shadow-md text-xs font-medium text-slate-700 absolute top-1/2 -right-4 z-20"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#1FA866]" />
              <span>{t.hero.floatingTags[3]}</span>
            </div>

            {/* Main Studio Motion Video Card */}
            <div className="rounded-2xl border border-white/90 bg-white shadow-2xl shadow-indigo-950/15 overflow-hidden relative group">
              <video
                ref={promoVideoRef}
                src="/assets/wemantche-motion-promo.mp4"
                poster="/assets/wemantche-motion-poster.jpg"
                autoPlay
                loop
                muted={isPromoMuted}
                playsInline
                preload="metadata"
                onPlay={() => setIsPromoPlaying(true)}
                onPause={() => setIsPromoPlaying(false)}
                onClick={togglePromoPlay}
                className="w-full aspect-video object-cover block bg-[#F7F8FD] cursor-pointer"
              />

              {/* Subtle Interactive Video Controls */}
              <div className="absolute bottom-3.5 right-3.5 sm:bottom-5 sm:right-5 z-20 flex items-center gap-2">
                {hasActivatedSound && (
                  <button
                    type="button"
                    onClick={restartPromoVideo}
                    aria-label={locale === 'en' ? 'Restart video' : 'Recommencer la vidéo'}
                    className="h-9 w-9 rounded-full bg-slate-950/75 hover:bg-slate-950 text-white backdrop-blur-md border border-white/15 flex items-center justify-center shadow-lg transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                )}

                <button
                  type="button"
                  onClick={togglePromoPlay}
                  aria-label={
                    isPromoPlaying
                      ? locale === 'en'
                        ? 'Pause video'
                        : 'Mettre en pause'
                      : locale === 'en'
                        ? 'Play video'
                        : 'Lire la vidéo'
                  }
                  className="h-9 w-9 rounded-full bg-slate-950/75 hover:bg-slate-950 text-white backdrop-blur-md border border-white/15 flex items-center justify-center shadow-lg transition-colors cursor-pointer"
                >
                  {isPromoPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
                </button>

                <button
                  type="button"
                  onClick={togglePromoSound}
                  className={`h-9 px-3.5 rounded-full backdrop-blur-md border text-xs font-semibold inline-flex items-center gap-2 shadow-lg transition-all cursor-pointer ${
                    isPromoMuted
                      ? 'bg-[#6149E7] hover:bg-[#533BD8] border-white/25 text-white'
                      : 'bg-slate-950/75 hover:bg-slate-950 border-white/15 text-white'
                  }`}
                >
                  {isPromoMuted ? (
                    <>
                      <VolumeX className="w-3.5 h-3.5" />
                      <span>{locale === 'en' ? 'Enable sound' : 'Activer le son'}</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{locale === 'en' ? 'Sound on' : 'Son activé'}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
        </section>

      {/* SECTION 2: Agency 3 Oval Division Pills */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10 border-b border-slate-100">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {t.hero.trustedPills.map((item, idx) =>
            idx === 0 ? (
              <a
                key={item}
                href={REDACTION_PLATFORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="h-12 px-4 rounded-full border border-slate-200 hover:border-[#6149E7] bg-white flex items-center justify-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-[#6149E7] transition-colors truncate"
              >
                <span className="truncate">{item}</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
              </a>
            ) : (
              <div
                key={item}
                className="h-12 px-4 rounded-full border border-slate-200 bg-white flex items-center justify-center text-xs font-semibold text-slate-700 truncate"
              >
                {item}
              </div>
            ),
          )}
        </div>
      </section>

      {/* SECTION 3: Bento Grid Showcase */}
      <section id="agence" className="scroll-mt-24 max-w-6xl mx-auto px-4 sm:px-6 py-16 lg:py-24">
        <div className="text-center max-w-2xl mx-auto">
          <h2
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#050221] leading-[1.15]"
            style={{ textWrap: 'balance' }}
          >
            {t.bento.heading}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            {t.bento.subtitle}
          </p>
        </div>

        <div className="mt-12 space-y-6">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Bento Card 1 */}
            <div className="rounded-2xl bg-[#F1F2F4] border border-[#E5E7EE] p-6 flex flex-col justify-between">
              <div>
                <h3 className="font-display text-base font-bold text-[#050221]">
                  {t.bento.card1Title}
                </h3>
                <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                  {t.bento.card1Desc}
                </p>
              </div>

              <div className="mt-5 rounded-xl bg-white border border-[#E6E8F0] p-4 space-y-3 shadow-xs">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-[11px] text-slate-500">{t.bento.card1MetricLabel}</div>
                    <div className="font-display text-xl font-bold text-[#050221] tabular-nums">
                      {t.bento.card1MetricValue}
                    </div>
                  </div>
                  <a
                    href="#formules"
                    className="h-7 px-2.5 rounded-md border border-[#E2E4EC] text-[11px] font-medium text-slate-800 hover:bg-[#F1F2F4] inline-flex items-center"
                  >
                    {t.nav.viewOffers}
                  </a>
                </div>

                <div className="space-y-1.5 text-[11px]">
                  {t.bento.card1Rows.map((row) => (
                    <div key={row.label} className="flex justify-between">
                      <span className="text-slate-600">{row.label}</span>
                      <span className="font-medium text-slate-900">{row.value}</span>
                    </div>
                  ))}
                </div>

                <div className="h-2 rounded-full bg-[#F1F2F4] overflow-hidden flex">
                  <div className="w-2/5 bg-[#6149E7]" />
                  <div className="w-1/5 bg-[#55ADF5]" />
                  <div className="w-1/5 bg-[#E59A1B]" />
                  <div className="w-1/5 bg-[#1FA866]" />
                </div>
              </div>
            </div>

            {/* Bento Card 2 */}
            <div className="rounded-2xl bg-[#F1F2F4] border border-[#E5E7EE] p-6 flex flex-col justify-between">
              <div>
                <h3 className="font-display text-base font-bold text-[#050221]">
                  {t.bento.card2Title}
                </h3>
                <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                  {t.bento.card2Desc}
                </p>
              </div>

              <div className="mt-5 rounded-xl bg-white border border-[#E6E8F0] p-4 space-y-3 shadow-xs">
                {t.bento.card2Items.map((item, idx) => (
                  <div
                    key={item.tag}
                    className="p-3 rounded-lg bg-[#F7F8FA] border border-[#EAECEF] space-y-1.5"
                  >
                    <div className="flex items-center justify-between text-[11px]">
                      <span
                        className={
                          idx === 0
                            ? 'font-semibold text-[#6149E7]'
                            : 'font-semibold text-[#2D8CE0]'
                        }
                      >
                        {item.tag}
                      </span>
                      <span className="font-mono text-[#1FA866]">{item.status}</span>
                    </div>
                    <div className="text-xs font-semibold text-[#050221]">
                      {item.title}
                    </div>
                  </div>
                ))}

                <a
                  href="#formules"
                  className="w-full h-9 rounded-lg bg-[#6149E7] hover:bg-[#533BD8] text-white text-xs font-semibold inline-flex items-center justify-center transition-colors"
                >
                  {t.nav.viewOffers}
                </a>
              </div>
            </div>

            {/* Bento Card 3 */}
            <div className="rounded-2xl bg-gradient-to-bl from-[#D7E4F7] via-[#EDF2FA] to-[#F0F1F5] border border-[#DFE5F2] p-6 flex flex-col justify-between">
              <div>
                <h3 className="font-display text-base font-bold text-[#050221]">
                  {t.bento.card3Title}
                </h3>
                <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                  {t.bento.card3Desc}
                </p>
              </div>

              <div className="mt-5 rounded-xl bg-white border border-[#E6E8F0] p-4 space-y-2.5 shadow-xs">
                <div className="text-xs font-semibold text-[#050221] pb-1.5 border-b border-slate-100 flex items-center justify-between">
                  <span>{t.bento.card3TitleLabel}</span>
                  <span className="w-5 h-5 rounded-full bg-[#6149E7] text-white text-[10px] font-bold flex items-center justify-center">
                    3
                  </span>
                </div>
                {t.bento.card3Items.map((item, idx) => {
                  const colorClasses = [
                    'text-[#1FA866]',
                    'text-[#6149E7]',
                    'text-[#2D8CE0]',
                  ];
                  return (
                    <div key={item.title} className="flex items-start justify-between gap-2 text-[11px]">
                      <div>
                        <div className="font-semibold text-slate-900">{item.title}</div>
                        <div className={colorClasses[idx % 3]}>{item.sub}</div>
                      </div>
                      <span className="font-mono text-slate-400 shrink-0">{item.time}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Bottom Row */}
          <div className="rounded-2xl bg-gradient-to-r from-[#F1F2F4] via-[#F5F6FA] to-[#FCFEFD] border border-[#E5E7EE] p-6 sm:p-8 grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <h3 className="font-display text-xl font-bold text-[#050221]">
                {t.bento.card4Title}
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {t.bento.card4Desc}
              </p>
            </div>

            <div className="lg:col-span-7 rounded-xl bg-white border border-[#E6E8F0] p-4 overflow-x-auto shadow-xs">
              <div className="text-xs font-semibold text-[#050221] mb-3">
                {t.bento.card4TableTitle}
              </div>
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-100 text-slate-500">
                    <th className="py-2 pr-4 font-medium">{t.bento.card4ColService}</th>
                    <th className="py-2 pr-4 font-medium">{t.bento.card4ColSpecialty}</th>
                    <th className="py-2 text-right font-medium">{t.bento.card4ColStatus}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {AGENCY_POLES.map((pole) => (
                    <tr key={pole.id}>
                      <td className="py-2.5 pr-4 font-semibold text-slate-900">
                        {pole.href ? (
                          <a
                            href={pole.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[#6149E7] hover:underline"
                          >
                            <span>{pole.name}</span>
                            <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                          </a>
                        ) : (
                          pole.name
                        )}
                      </td>
                      <td className="py-2.5 pr-4 text-slate-500">
                        {locale === 'en' ? pole.specialtyEn : pole.specialtyFr}
                      </td>
                      <td className="py-2.5 text-right text-[#1FA866] font-medium">
                        {t.servicesSection.statusLabels[pole.status]}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: Why Choose WEMANTCHE */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 lg:py-20">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#050221]">
            {t.bento.whyHeading}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            {t.bento.whySubtitle}
          </p>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5 items-start">
          {t.bento.whyMetrics.map((metric, idx) => {
            const staggeredClass = idx % 2 === 1 ? 'lg:mt-8 lg:min-h-[190px]' : 'lg:min-h-[225px]';
            const cardBgClasses = [
              'bg-gradient-to-bl from-[#E1E8FF] via-[#F4F6FF] to-white',
              'bg-[#F1F2F4]',
              'bg-gradient-to-bl from-[#E1EAF9] via-[#F2F6FC] to-white',
              'bg-[#F5F5FA]',
            ];
            return (
              <div
                key={metric.value + idx}
                className={`${staggeredClass} ${cardBgClasses[idx % 4]} relative overflow-hidden rounded-2xl border border-[#E5E7EE] p-6 flex flex-col justify-between`}
              >
                <div className="flex items-start justify-between relative z-10">
                  <span className="font-display text-3xl sm:text-4xl font-bold text-[#050221] tabular-nums">
                    {metric.value}
                  </span>
                  <span className="w-7 h-7 rounded-full bg-white border border-[#E5E7EE] text-[#6149E7] flex items-center justify-center shadow-xs">
                    <ShieldCheck className="w-3.5 h-3.5" />
                  </span>
                </div>
                <p className="mt-6 text-xs text-slate-600 leading-relaxed relative z-10">
                  {metric.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 5: How the Agency Works (4 Steps) */}
      <section id="methode" className="scroll-mt-24 max-w-6xl mx-auto px-4 sm:px-6 py-16 lg:py-24">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#050221]">
            {t.howItWorks.heading}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            {t.howItWorks.subtitle}
          </p>
        </div>

        <div className="mt-12 grid lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-6 rounded-2xl bg-gradient-to-b from-[#8A84EE] via-[#A99DF7] to-[#D3CBFA] p-6 pb-0 overflow-hidden flex items-end">
            <div className="w-full rounded-t-xl bg-white border border-white/80 shadow-2xl overflow-hidden">
              <div className="px-4 py-2.5 border-b border-slate-100 flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              </div>
              <div className="grid grid-cols-12 min-h-[280px]">
                <div className="col-span-4 border-r border-slate-100 p-4 space-y-2.5 text-xs">
                  <div className="font-display font-bold text-[#050221]">
                    {t.brand.name}
                  </div>
                  <div className="text-[#6149E7] font-semibold">{t.hero.mockup.studioTab}</div>
                  <div className="text-slate-500">{t.hero.mockup.polesTab}</div>
                  <div className="text-slate-500">{t.hero.mockup.deliverablesTab}</div>
                  <div className="text-slate-500">{t.hero.mockup.trackingTab}</div>
                </div>
                <div className="col-span-8 p-4 space-y-3 bg-[#F6F7FB]">
                  <div className="text-xs font-semibold text-[#050221]">
                    {t.hero.mockup.boardTitle}
                  </div>
                  <div className="p-3 rounded-lg bg-white border border-[#E5E7EE]">
                    <div className="text-[11px] text-slate-500">{t.howItWorks.activePolesTitle}</div>
                    <div className="mt-1 font-display text-lg font-bold text-[#050221]">
                      {t.howItWorks.activePolesValue}
                    </div>
                  </div>
                  <div className="p-3 rounded-lg bg-white border border-[#E5E7EE] flex items-center justify-between text-[11px]">
                    <span className="font-medium text-slate-700">{t.howItWorks.activePolesTag}</span>
                    <span className="text-[#1FA866] font-semibold">{t.servicesSection.statusLabels.ACTIVE}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between gap-3">
            {t.howItWorks.steps.map((step, idx) => (
              <div
                key={step.number}
                className={`p-5 rounded-2xl border transition-colors ${
                  idx === 0
                    ? 'bg-gradient-to-bl from-[#DFE6F8] via-[#F4F6FD] to-white border-[#DCE2F2]'
                    : 'bg-white border-[#E5E7EE]'
                }`}
              >
                <div className="flex items-start gap-3.5">
                  <span className="w-7 h-7 rounded-full bg-[#6149E7] text-white font-mono text-xs font-bold flex items-center justify-center shrink-0">
                    {step.number.replace('.', '')}
                  </span>
                  <div>
                    <h3 className="font-display text-sm sm:text-base font-bold text-[#050221]">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: Agency Divisions Catalog */}
      <section id="services" className="scroll-mt-24 max-w-6xl mx-auto px-4 sm:px-6 py-14 lg:py-20 border-t border-slate-100">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#050221]">
            {t.servicesSection.heading}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            {t.servicesSection.subtitle}
          </p>
        </div>

        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {AGENCY_POLES.map((pole) => {
            const statusText = t.servicesSection.statusLabels[pole.status];
            const description = locale === 'en' ? pole.descriptionEn : pole.descriptionFr;
            const category = locale === 'en' ? pole.categoryEn : pole.categoryFr;
            return (
              <article
                key={pole.id}
                className="p-6 rounded-2xl bg-[#F1F2F4] border border-[#E5E7EE] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white border border-[#E5E7EE] flex items-center justify-center text-[#6149E7]">
                      <ToolIcon name={pole.icon} className="w-5 h-5" />
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1FA866]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#1FA866]" />
                      <span>{statusText}</span>
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold text-[#050221]">
                    {pole.name}
                  </h3>
                  <div className="mt-0.5 text-xs font-medium text-slate-500">
                    {category}
                  </div>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                    {description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E5E7EE]">
                  {pole.href ? (
                    <a
                      href={pole.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full h-10 rounded-full bg-[#6149E7] hover:bg-[#533BD8] text-white text-xs font-semibold transition-colors inline-flex items-center justify-center gap-1.5"
                    >
                      <span>{locale === 'en' ? 'Open platform' : 'Accéder à la plateforme'}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => scrollToContact(pole.name)}
                      className="w-full h-10 rounded-full bg-[#6149E7] hover:bg-[#533BD8] text-white text-xs font-semibold transition-colors cursor-pointer"
                    >
                      {t.servicesSection.orderAction}
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* SECTION 7: Agency Packages & Rates */}
      <section id="formules" className="scroll-mt-24 max-w-6xl mx-auto px-4 sm:px-6 py-14 lg:py-20 border-t border-slate-100">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#050221]">
            {t.offersSection.heading}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            {t.offersSection.subtitle}
          </p>
          <p className="mt-1.5 text-xs text-slate-500">
            {t.offersSection.note}
          </p>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {AGENCY_OFFERS.map((offer) => {
            const offerName = locale === 'en' ? offer.nameEn : offer.nameFr;
            const features = locale === 'en' ? offer.featuresEn : offer.featuresFr;
            return (
              <article
                key={offer.id}
                className={`p-6 rounded-2xl border flex flex-col justify-between ${
                  offer.featured
                    ? 'border-[#6149E7] bg-gradient-to-bl from-[#DFE6F8] via-[#F2F4FC] to-white'
                    : 'border-[#E5E7EE] bg-[#F1F2F4]'
                }`}
              >
                <div>
                  <h3 className="text-sm font-semibold text-[#050221]">
                    {offerName}
                  </h3>
                  <div className="mt-3 font-display text-2xl font-bold text-[#050221] tabular-nums">
                    {formatCurrency(offer.price, offer.currency, numLocale)}
                  </div>
                  <ul className="mt-4 space-y-2 text-xs text-slate-600">
                    {features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[#6149E7] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {offer.href ? (
                  <a
                    href={offer.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-6 w-full h-10 px-4 rounded-full text-xs font-semibold transition-colors inline-flex items-center justify-center gap-1.5 ${
                      offer.featured
                        ? 'bg-[#6149E7] hover:bg-[#533BD8] text-white'
                        : 'bg-white border border-[#DCE0EA] hover:bg-[#F6F5FD] text-[#050221]'
                    }`}
                  >
                    <span>{t.offersSection.selectButton}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => scrollToContact(offerName)}
                    className={`mt-6 w-full h-10 px-4 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                      offer.featured
                        ? 'bg-[#6149E7] hover:bg-[#533BD8] text-white'
                        : 'bg-white border border-[#DCE0EA] hover:bg-[#F6F5FD] text-[#050221]'
                    }`}
                  >
                    {t.offersSection.selectButton}
                  </button>
                )}
              </article>
            );
          })}
        </div>
      </section>

      {/* SECTION 8: FAQ */}
      <section id="faq" className="scroll-mt-24 max-w-3xl mx-auto px-4 sm:px-6 py-12 lg:py-16">
        <div className="text-center mb-8">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#050221]">
            {t.faqSection.heading}
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            {t.faqSection.subtitle}
          </p>
        </div>

        <div className="divide-y divide-[#E5E7EE] rounded-2xl bg-[#F1F2F4] border border-[#E5E7EE]">
          {t.faqSection.items.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="font-display text-sm sm:text-base font-semibold text-[#050221]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#6149E7] shrink-0 transition-transform duration-150 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 9: Violet Bottom CTA Banner */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <div className="p-2.5 sm:p-3 rounded-[2rem] bg-[#F7F8FA] border border-[#E6E8EF]">
          <div className="relative overflow-hidden rounded-[1.35rem] bg-[linear-gradient(125deg,#3C0BE2_0%,#5220F2_48%,#8552FF_100%)] text-white px-7 sm:px-12 lg:px-14 py-11 sm:py-14">
            {/* Sculptural translucent twisted ribbon wave */}
            <svg
              aria-hidden="true"
              viewBox="0 0 800 360"
              preserveAspectRatio="xMaxYMid slice"
              className="pointer-events-none absolute inset-0 w-full h-full select-none opacity-95"
            >
              <defs>
                <linearGradient id="ctaRibbonFillA" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.62" />
                  <stop offset="55%" stopColor="#E4D7FF" stopOpacity="0.46" />
                  <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.82" />
                </linearGradient>
                <linearGradient id="ctaRibbonFillB" x1="10%" y1="90%" x2="90%" y2="10%">
                  <stop offset="0%" stopColor="#C9B3FF" stopOpacity="0.32" />
                  <stop offset="48%" stopColor="#EFE9FF" stopOpacity="0.66" />
                  <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.88" />
                </linearGradient>
                <linearGradient id="ctaRibbonRim" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.45" />
                  <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.55" />
                </linearGradient>
                <filter id="ctaRibbonBlur" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="8" />
                </filter>
                <filter id="ctaRibbonSoftGlow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="16" />
                </filter>
              </defs>

              <ellipse
                cx="610"
                cy="160"
                rx="220"
                ry="140"
                fill="#B899FF"
                opacity="0.28"
                filter="url(#ctaRibbonSoftGlow)"
              />

              <path
                d="M 225 375 C 262 292, 338 262, 412 252 C 396 318, 376 355, 368 375 Z"
                fill="url(#ctaRibbonFillA)"
              />
              <path
                d="M 225 375 C 262 292, 338 262, 412 252"
                fill="none"
                stroke="url(#ctaRibbonRim)"
                strokeWidth="2.5"
              />

              <path
                d="M 412 252 C 438 156, 514 128, 594 132 C 566 226, 488 256, 412 252 Z"
                fill="url(#ctaRibbonFillB)"
              />
              <path
                d="M 412 252 C 438 156, 514 128, 594 132"
                fill="none"
                stroke="url(#ctaRibbonRim)"
                strokeWidth="2.75"
              />
              <path
                d="M 594 132 C 566 226, 488 256, 412 252"
                fill="none"
                stroke="#FFFFFF"
                strokeOpacity="0.45"
                strokeWidth="1.5"
              />

              <g filter="url(#ctaRibbonBlur)">
                <path
                  d="M 594 132 C 624 38, 690 -8, 795 -12 L 820 88 C 756 142, 672 146, 594 132 Z"
                  fill="url(#ctaRibbonFillA)"
                />
              </g>
            </svg>

            <div className="relative z-10 max-w-md">
              <div className="inline-flex items-center gap-3 text-xs font-medium tracking-wide text-white/80">
                <span className="w-5 h-px bg-white/75" aria-hidden="true" />
                <span>{t.bottomCta.kicker}</span>
              </div>

              <h2
                className="mt-4 font-display text-3xl sm:text-4xl font-semibold tracking-tight leading-[1.12] text-white"
                style={{ textWrap: 'balance' }}
              >
                {t.bottomCta.title}
              </h2>

              <p className="mt-3.5 text-sm text-white/80 leading-relaxed max-w-sm">
                {t.bottomCta.subtitle}
              </p>

              <div className="mt-7">
                <button
                  type="button"
                  onClick={() => scrollToContact()}
                  className="h-10 px-5 rounded-full bg-white hover:bg-slate-100 text-[#050221] text-xs sm:text-sm font-semibold inline-flex items-center gap-2 shadow-sm transition-colors cursor-pointer"
                >
                  <span>{t.bottomCta.button}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      </main>

      {/* SECTION 10: Clean Dark Footer */}
      <footer className="mt-10 bg-[#0B0D14] text-slate-300 pt-14 pb-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-2.5 font-display text-xl font-extrabold text-white">
                <span className="w-7 h-7 rounded-lg bg-[#6149E7] text-white flex items-center justify-center">
                  <Layers className="w-4 h-4" />
                </span>
                <span>{t.brand.name}</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-xs">
                {t.footer.description}
              </p>
              <div className="text-xs text-slate-400">
                <span className="font-semibold text-white">{t.footer.coverageTitle} :</span>{' '}
                <span>{t.footer.coverageValue}</span>
              </div>
              <div className="flex items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setLocale(locale === 'fr' ? 'en' : 'fr')}
                  className="h-8 px-3 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-200 inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>{locale === 'fr' ? 'FR / EN' : 'EN / FR'}</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-2 space-y-2.5 text-xs">
              <div className="font-semibold text-white">{t.nav.agency}</div>
              <ul className="space-y-2 text-slate-400">
                <li>
                  <a href="#agence" className="hover:text-white transition-colors">
                    {t.nav.agency}
                  </a>
                </li>
                <li>
                  <a href="#methode" className="hover:text-white transition-colors">
                    {t.nav.method}
                  </a>
                </li>
                <li>
                  <a href="#formules" className="hover:text-white transition-colors">
                    {t.nav.offers}
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-white transition-colors">
                    {t.nav.faq}
                  </a>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-3 space-y-2.5 text-xs">
              <div className="font-semibold text-white">{t.footer.polesTitle}</div>
              <ul className="space-y-2 text-slate-400">
                <li>
                  <a
                    href={REDACTION_PLATFORM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors inline-flex items-center gap-1"
                  >
                    <span>Wemantche Rédaction</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                </li>
                <li>Wemantche CV</li>
                <li>Wemantche Devis</li>
              </ul>
            </div>

            <div className="lg:col-span-3 space-y-2.5 text-xs">
              <div className="font-semibold text-white">{t.footer.contactTitle}</div>
              <ul className="space-y-2.5 text-slate-400">
                <li>
                  <a
                    href={t.footer.contactWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors inline-flex items-center gap-2"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>{t.footer.contactWhatsapp}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${t.footer.contactEmail}`}
                    className="hover:text-white transition-colors inline-flex items-center gap-2"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#8A84EE] shrink-0" />
                    <span>{t.footer.contactEmail}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={t.footer.contactFacebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors inline-flex items-center gap-2"
                  >
                    <Globe className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                    <span>{t.footer.contactFacebookLabel}</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                </li>
                <li className="inline-flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>{t.footer.contactAddress}</span>
                </li>
              </ul>
            </div>
          </div>

          <div
            id="contact"
            className="scroll-mt-24 py-8 border-b border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
          >
            <div>
              <div className="text-sm font-semibold text-white">{t.bottomCta.contactTitle}</div>
              <div className="text-xs text-slate-400 mt-0.5">{t.bottomCta.contactSubtitle}</div>
              {selectedSubject && !contactDone && (
                <div className="mt-2 text-xs text-indigo-300">
                  {locale === 'en' ? 'Selected request:' : 'Demande sélectionnée :'} <span className="font-semibold text-white">{selectedSubject}</span>
                </div>
              )}
            </div>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full lg:w-auto">
              <form onSubmit={handleContactSubmit} className="flex items-center gap-2 w-full sm:w-auto">
                <input
                  id="contact-email"
                  type="email"
                  value={contactEmail}
                  onChange={(e) => {
                    setContactEmail(e.target.value);
                    setContactDone(false);
                  }}
                  placeholder={t.bottomCta.contactPlaceholder}
                  className="h-10 px-4 rounded-lg bg-white/5 border border-white/10 text-xs text-white placeholder:text-slate-500 w-full sm:w-60 focus:outline-none focus:ring-2 focus:ring-[#6149E7]"
                />
                <button
                  type="submit"
                  className="h-10 px-5 rounded-lg bg-[#6149E7] hover:bg-[#533BD8] text-white text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {t.bottomCta.contactButton}
                </button>
              </form>
              <a
                href={
                  selectedSubject
                    ? `${t.footer.contactWhatsappUrl}?text=${encodeURIComponent(
                        locale === 'en'
                          ? `Hello WEMANTCHE, I would like information about: ${selectedSubject}`
                          : `Bonjour WEMANTCHE, je souhaite des informations concernant : ${selectedSubject}`,
                      )}`
                    : t.footer.contactWhatsappUrl
                }
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>{t.footer.whatsappCta}</span>
              </a>
            </div>
          </div>
          {contactDone && (
            <p className="pt-3 text-xs text-emerald-400">
              {t.bottomCta.contactSuccess}
              {selectedSubject ? ` (${selectedSubject})` : ''}
            </p>
          )}

          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
            <div className="flex flex-wrap items-center gap-5">
              <a href="#agence" className="hover:text-slate-300">
                {t.footer.legalLinks.terms}
              </a>
              <a href="#agence" className="hover:text-slate-300">
                {t.footer.legalLinks.privacy}
              </a>
              <span className="inline-flex items-center gap-1.5">
                <Lock className="w-3 h-3 text-[#6149E7]" />
                <span>{t.footer.legalLinks.quality}</span>
              </span>
            </div>
            <div>{t.footer.copyright}</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
