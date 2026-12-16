import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Check,
  ChevronRight,
  Clock,
  FileCheck2,
  FileText,
  Globe,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Minus,
  PenTool,
  Plus,
  Receipt,
  ShieldCheck,
  X,
} from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import type { AgencyServiceStatus } from '../i18n/types';
import wemantcheWriterBlue from '../assets/images/wemantche_writer_blue_1797331339480.jpg';
import editorialCareerSpecialist from '../assets/images/editorial_career_specialist_1797329791988.jpg';
import wemantcheDevisEmerald from '../assets/images/wemantche_devis_emerald_1797423911244.jpg';
import heroAgencyPortrait from '../assets/images/hero_agency_portrait_1797434390510.jpg';

interface AgencyPole {
  id: string;
  name: string;
  specialtyFr: string;
  specialtyEn: string;
  categoryFr: string;
  categoryEn: string;
  status: AgencyServiceStatus;
  descriptionFr: string;
  descriptionEn: string;
  href?: string;
  pastelBg: string;
  accentColor: string;
  barColor: string;
}

const REDACTION_PLATFORM_URL = 'https://redaction.wemantche.com/';

const AGENCY_POLES: AgencyPole[] = [
  {
    id: 'redaction',
    name: 'Wemantche Rédaction',
    specialtyFr: 'Exposés scolaires, articles web & courriers',
    specialtyEn: 'School papers, web copy & official letters',
    categoryFr: 'Pôle Éditorial',
    categoryEn: 'Editorial Division',
    status: 'FEATURED',
    href: REDACTION_PLATFORM_URL,
    pastelBg: 'bg-[#EFF6FE]',
    accentColor: 'text-[#0B56A4]',
    barColor: 'bg-[#0B56A4]',
    descriptionFr:
      'Rédaction d’exposés scolaires au Bénin et dans le monde, articles de fond, pages web, mémoires, discours et courriers officiels.',
    descriptionEn:
      'School presentations in Benin and worldwide, long-form articles, website copy, academic dossiers, and formal business letters.',
  },
  {
    id: 'cv',
    name: 'Wemantche CV',
    specialtyFr: 'CV modernes ATS & lettres de motivation',
    specialtyEn: 'Modern ATS resumes & cover letters',
    categoryFr: 'Pôle Carrière',
    categoryEn: 'Career Division',
    status: 'FEATURED',
    pastelBg: 'bg-[#EEF2FF]',
    accentColor: 'text-[#4F46E5]',
    barColor: 'bg-[#4F46E5]',
    descriptionFr:
      'Conception de CV percutants optimisés pour les recruteurs et logiciels ATS, avec lettres ciblées et profil LinkedIn.',
    descriptionEn:
      'Sharp, recruiter-ready resumes optimized for ATS screening paired with tailored cover letters and LinkedIn copy.',
  },
  {
    id: 'devis',
    name: 'Wemantche Devis',
    specialtyFr: 'Devis détaillés, proformas & offres B2B',
    specialtyEn: 'Itemized quotes, proformas & B2B proposals',
    categoryFr: 'Pôle Commercial',
    categoryEn: 'Commercial Division',
    status: 'ACTIVE',
    pastelBg: 'bg-[#ECFDF5]',
    accentColor: 'text-[#059669]',
    barColor: 'bg-[#10B981]',
    descriptionFr:
      'Montage de devis structurés, factures proformas et propositions commerciales claires pour signer vos clients plus vite.',
    descriptionEn:
      'Clear, itemized client quotes, proforma invoices, and commercial proposals built to win deals faster.',
  },
];

export function LandingPage() {
  const { t, locale, setLocale } = useI18n();
  const isEn = locale === 'en';

  const [openFaq, setOpenFaq] = useState<number | null>(1);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [contactEmail, setContactEmail] = useState('');
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);
  const [contactDone, setContactDone] = useState(false);
  const [contactError, setContactError] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Image fallback state (Zero-Broken-Image Policy)
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [writerImgFailed, setWriterImgFailed] = useState(false);
  const [careerImgFailed, setCareerImgFailed] = useState(false);
  const [devisImgFailed, setDevisImgFailed] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (!nodes.length) return;

    if (typeof IntersectionObserver === 'undefined') {
      nodes.forEach((node) => node.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  const scrollToContact = (subject?: string) => {
    if (subject) {
      setSelectedSubject(subject);
      setContactDone(false);
      setContactError(false);
    }
    const el = document.getElementById('contact');
    el?.scrollIntoView({ behavior: 'smooth' });
    const input = document.getElementById('contact-email') as HTMLInputElement | null;
    setTimeout(() => input?.focus(), 350);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = contactEmail.trim();
    if (!cleaned || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setContactError(true);
      return;
    }
    setContactError(false);
    setContactDone(true);
    setContactEmail('');
  };

  const capabilities = [
    {
      icon: PenTool,
      title: isEn ? 'School Papers, Web & Corporate Copy' : 'Exposés scolaires, rédaction web & pro',
      desc: isEn
        ? 'School presentations, research dossiers, web articles, company pages, and formal letters crafted for Benin and global clients on redaction.wemantche.com.'
        : 'Rédacteur d’exposés scolaires au Bénin et dans le monde, articles web, pages d’entreprise, mémoires et courriers officiels sur redaction.wemantche.com.',
      meta: isEn ? 'redaction.wemantche.com · Editorial Division' : 'redaction.wemantche.com · Pôle Éditorial',
    },
    {
      icon: Briefcase,
      title: isEn ? 'ATS-Optimized Resumes & LinkedIn' : 'CV modernes ATS & Profil LinkedIn',
      desc: isEn
        ? 'Modern ATS-readable resumes paired with targeted cover letters and LinkedIn optimization—starting at 10,000 FCFA.'
        : 'CV structurés compatibles ATS, lettres de motivation ciblées et optimisation de profil LinkedIn — dès 10 000 FCFA.',
      meta: isEn ? 'From 10,000 FCFA · 48h delivery' : 'Dès 10 000 FCFA · Livraison 48h',
    },
    {
      icon: Receipt,
      title: isEn ? 'Itemized Quotes & Proformas' : 'Devis détaillés & Factures proformas',
      desc: isEn
        ? 'Clear FCFA or EUR client quotes, proforma invoices, and commercial proposals built to close deals faster (Business Pack at 35,000 FCFA).'
        : 'Devis en FCFA ou EUR, proformas conformes et offres commerciales complètes prêtes à signer (Pack Business dès 35 000 FCFA).',
      meta: isEn ? 'Business Pack 35,000 FCFA · FCFA / EUR' : 'Pack Business 35 000 FCFA · FCFA / EUR',
    },
    {
      icon: FileCheck2,
      title: isEn ? '100% Human Craft & Proofreading' : 'Conception humaine & relecture experte',
      desc: isEn
        ? 'Every document is written, structured, and proofread line by line to fit your industry and target decision-makers.'
        : 'Chaque document est rédigé, hiérarchisé et relu ligne par ligne selon les exigences de votre secteur et de vos décideurs.',
      meta: isEn ? '100% human-crafted · Line-by-line review' : '100 % rédaction humaine · Relecture ligne par ligne',
    },
    {
      icon: Clock,
      title: isEn ? '24h–48h Delivery & 2 Revisions' : 'Livraison 24–48h & retouches incluses',
      desc: isEn
        ? 'Delivered in print-ready HD PDF and editable Word (.docx), backed by two revision rounds until final sign-off.'
        : 'Fichiers livrés en PDF haute définition et Word (.docx) modifiable sous 24 à 48h, avec 2 séries de retouches incluses.',
      meta: isEn ? 'HD PDF + .docx · 2 revisions included' : 'PDF HD + .docx · 2 séries de retouches',
    },
    {
      icon: Globe,
      title: isEn ? 'Benin, West Africa & Global' : 'Bénin, Afrique de l’Ouest & Monde',
      desc: isEn
        ? 'Headquartered in Benin (Cotonou, Abomey-Calavi, Porto-Novo) with 100% remote support across Abidjan, Dakar, Lomé, and the diaspora.'
        : 'Basée au Bénin (Cotonou, Abomey-Calavi, Porto-Novo), avec accompagnement 100 % à distance vers Abidjan, Dakar, Lomé et la diaspora.',
      meta: isEn ? 'Cotonou · Abidjan · Dakar · Lomé' : 'Cotonou · Abidjan · Dakar · Lomé',
    },
  ];

  return (
    <div className="min-h-screen bg-white text-[#050A38]">
      {/* Strict 3-Zone Floating Glass Editorial Header */}
      <header className="fixed top-3 sm:top-4 inset-x-0 z-50 px-3 sm:px-6 pointer-events-none">
        <div
          className={`max-w-5xl mx-auto pointer-events-auto h-14 pl-3.5 pr-2 sm:pl-5 sm:pr-2 rounded-full flex items-center justify-between gap-6 transition-[background-color,border-color,box-shadow] duration-200 ${
            isScrolled
              ? 'bg-white/95 backdrop-blur-xl border border-[#DCE9FD] shadow-[0_14px_34px_-10px_rgba(5,10,56,0.18)]'
              : 'bg-white/95 backdrop-blur-xl border border-[#DCE9FD] shadow-[0_14px_34px_-10px_rgba(11,86,164,0.14)]'
          }`}
        >
          {/* Zone 1: Brand mark + single-line wordmark */}
          <a
            href="#top"
            className="flex items-center gap-2.5 font-display text-base sm:text-lg font-extrabold tracking-tight text-[#050A38] whitespace-nowrap shrink-0"
          >
            <img
              src="/assets/wemantche-logo.png"
              alt={`${t.brand.name} — ${t.brand.tagline}`}
              width={28}
              height={28}
              decoding="async"
              className="w-7 h-7 rounded-lg object-contain shrink-0"
            />
            <span>{t.brand.name}</span>
          </a>

          {/* Zone 2: Clean single-line text navigation links */}
          <nav
            aria-label={isEn ? 'Primary navigation' : 'Navigation principale'}
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4B5675]"
          >
            <a href="#agence" className="hover:text-[#0B56A4] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0">
              {t.nav.agency}
            </a>
            <a href="#services" className="hover:text-[#0B56A4] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0">
              {t.nav.services}
            </a>
            <a href="#methode" className="hover:text-[#0B56A4] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0">
              {t.nav.method}
            </a>
            <a href="#faq" className="hover:text-[#0B56A4] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0">
              {t.nav.faq}
            </a>
          </nav>

          {/* Zone 3: Single primary action button (Desktop) + Mobile menu toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollToContact()}
              className="hidden md:inline-flex h-10 px-5 rounded-full bg-[#050A38] hover:bg-[#0B56A4] hover:-translate-y-0.5 active:scale-[0.98] text-white text-xs font-semibold items-center justify-center transition-all whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.nav.discoverServices}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
              className="md:hidden w-10 h-10 flex items-center justify-center rounded-full bg-[#F4F7FC] hover:bg-[#E7F0FF] text-[#050A38] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Floating Mobile Drawer Card */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-2 max-w-5xl mx-auto pointer-events-auto rounded-2xl bg-white/95 backdrop-blur-xl border border-[#DCE9FD] shadow-[0_18px_40px_-12px_rgba(5,10,56,0.22)] p-4 space-y-3 text-sm wm-fade-up">
            <nav className="flex flex-col gap-1 font-medium text-[#050A38]">
              <a href="#agence" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-xl hover:bg-[#F5F9FF] transition-colors">
                {t.nav.agency}
              </a>
              <a href="#services" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-xl hover:bg-[#F5F9FF] transition-colors">
                {t.nav.services}
              </a>
              <a href="#methode" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-xl hover:bg-[#F5F9FF] transition-colors">
                {t.nav.method}
              </a>
              <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-xl hover:bg-[#F5F9FF] transition-colors">
                {t.nav.faq}
              </a>
            </nav>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                scrollToContact();
              }}
              className="w-full h-11 rounded-full bg-[#050A38] hover:bg-[#0B56A4] text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              {t.nav.discoverServices}
            </button>
          </div>
        )}
      </header>

      <main>
        {/* SECTION 1: Bright Airy Editorial Hero (2-Column Split + Sweeping Sky Wave + Floating Portrait Badges) */}
        <section
          id="top"
          className="relative overflow-hidden wm-hero-editorial-canvas text-[#050A38] pt-28 pb-28 sm:pt-36 sm:pb-36"
        >
          {/* Sweeping Soft Sky-Blue Ribbon Arc Behind Hero */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1440 760"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 w-full h-full"
            fill="none"
          >
            <path
              d="M-120 470C40 260 360 190 500 390C640 590 880 680 1120 340C1270 130 1420 60 1560 90"
              stroke="rgba(186, 214, 255, 0.48)"
              strokeWidth="128"
              strokeLinecap="round"
            />
          </svg>

          {/* Seamless Light Sky-Blue Horizon Transition into #agence (#E4EEFF) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-20 sm:h-24"
            style={{
              backgroundImage:
                'linear-gradient(180deg, rgba(228, 238, 255, 0) 0%, rgba(228, 238, 255, 0.72) 55%, #e4eeff 100%)',
            }}
          />

          <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Editorial Column */}
            <div className="lg:col-span-6 text-left">
              <h1
                className="font-display font-extrabold tracking-tight text-[#050A38] leading-[1.04] wm-fade-up"
                style={{ fontSize: 'clamp(2.45rem, 4.9vw, 3.9rem)', textWrap: 'balance' }}
              >
                {isEn ? (
                  <>
                    Copy that persuades,{' '}
                    <span className="text-[#1565C0]">resumes &amp; quotes that close.</span>
                  </>
                ) : (
                  <>
                    Des écrits qui convainquent,{' '}
                    <span className="text-[#1565C0]">CV &amp; devis qui signent.</span>
                  </>
                )}
              </h1>

              <p className="mt-5 text-sm sm:text-base text-[#4B5675] leading-relaxed max-w-lg wm-fade-up-delay">
                {t.hero.subtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4 wm-fade-up-delay-2">
                <button
                  type="button"
                  onClick={() => scrollToContact()}
                  className="group h-12 pl-6 pr-2 rounded-full bg-[#050A38] hover:bg-[#0B56A4] hover:-translate-y-0.5 active:scale-[0.98] text-white text-sm font-semibold inline-flex items-center gap-3.5 transition-all shadow-[0_16px_34px_-10px_rgba(5,10,56,0.34)] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{t.hero.primaryCta}</span>
                  <span className="w-8 h-8 rounded-full bg-[#2563EB] text-white flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </button>

                <a
                  href={REDACTION_PLATFORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group h-12 px-5 rounded-full bg-white/80 hover:bg-white border border-[#C7DCF9] text-sm font-semibold text-[#050A38] inline-flex items-center gap-1.5 shadow-xs transition-all whitespace-nowrap shrink-0"
                >
                  <span>Wemantche Rédaction</span>
                  <ArrowUpRight className="w-4 h-4 text-[#0B56A4] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-medium text-[#4B5675] wm-fade-up-delay-2">
                <a
                  href={REDACTION_PLATFORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#0B56A4] transition-colors"
                >
                  Wemantche Rédaction
                </a>
                <span aria-hidden="true" className="text-[#94A3B8]">·</span>
                <span>Wemantche CV</span>
                <span aria-hidden="true" className="text-[#94A3B8]">·</span>
                <span>Wemantche Devis</span>
                <span aria-hidden="true" className="text-[#94A3B8]">·</span>
                <span>{isEn ? 'Benin, West Africa & Global' : 'Bénin, Afrique de l’Ouest & International'}</span>
              </div>
            </div>

            {/* Right Visual Portrait Column with Floating KPI & Trust Cards */}
            <div className="lg:col-span-6 wm-fade-up-delay">
              <div className="relative max-w-[430px] lg:max-w-[450px] mx-auto lg:ml-auto lg:mr-2">
                {/* Main Rounded Portrait Container */}
                <div className="relative rounded-[28px] overflow-hidden shadow-[0_32px_72px_-18px_rgba(11,86,164,0.28)] border border-white/75 bg-gradient-to-br from-[#93C5FD] via-[#3B82F6] to-[#0B56A4] aspect-[4/4.6]">
                  {!heroImgFailed ? (
                    <img
                      src={heroAgencyPortrait}
                      alt={
                        isEn
                          ? 'Smiling WEMANTCHE consultant holding tablet and notebook in daylight'
                          : 'Conseillère WEMANTCHE souriante avec tablette et carnet en plein jour'
                      }
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgFailed(true)}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center text-white">
                      <FileText className="w-12 h-12 text-white/90 mb-3" />
                      <p className="font-display text-lg font-bold">Agence WEMANTCHE</p>
                      <p className="text-xs text-white/80 mt-1">Rédaction · CV ATS · Devis</p>
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#050A38]/28 via-transparent to-transparent"
                  />
                </div>

                {/* Top-Left Floating Metric Card */}
                <div className="absolute top-4 -left-2 sm:top-6 sm:-left-10 z-20 bg-white rounded-2xl px-4 py-3.5 sm:px-5 sm:py-4 shadow-[0_22px_48px_-14px_rgba(5,10,56,0.18)] border border-[#E6F0FE] wm-float-card">
                  <div className="flex items-center justify-between gap-4 text-[11px] sm:text-xs whitespace-nowrap">
                    <span className="text-[#4B5675] font-medium">
                      {isEn ? 'Standard turnaround' : 'Délai garanti'}
                    </span>
                    <span className="font-semibold text-[#0B56A4]">
                      {isEn ? '↑ 100% human' : '↑ 100 % humain'}
                    </span>
                  </div>
                  <div className="mt-1 font-display text-2xl sm:text-[1.75rem] font-extrabold tracking-tight text-[#050A38] tabular-nums">
                    24h – 48h
                  </div>
                </div>

                {/* Bottom-Right Floating Trust Badge */}
                <div className="absolute bottom-4 right-3 sm:bottom-5 sm:right-5 z-20 bg-white/95 backdrop-blur-md rounded-2xl px-3.5 py-2.5 sm:px-4 sm:py-3 shadow-[0_16px_36px_-12px_rgba(5,10,56,0.22)] border border-white flex items-center gap-3 max-w-[255px]">
                  <div className="w-9 h-9 rounded-xl bg-[#EFF6FE] text-[#0B56A4] flex items-center justify-center shrink-0">
                    <FileText className="w-4 h-4" />
                  </div>
                  <p className="text-xs font-semibold text-[#050A38] leading-snug">
                    {isEn
                      ? 'Peace of mind backed by our expert writers'
                      : 'Un avenir serein grâce à nos rédacteurs experts'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: Light-to-White Editorial Agency Showcase Flowing Seamlessly from Hero to Services */}
        <section
          id="agence"
          className="scroll-mt-24 relative overflow-hidden wm-agence-surface text-[#050A38] pt-8 sm:pt-12 lg:pt-14 pb-12 lg:pb-16"
        >

          <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
            {/* Top Editorial Studio Header */}
            <div data-reveal className="wm-reveal text-center max-w-3xl mx-auto">
              <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-medium text-[#0B56A4]">
                <span>{isEn ? 'WEMANTCHE Studio' : 'Agence WEMANTCHE'}</span>
                <span aria-hidden="true" className="text-[#94A3B8]">·</span>
                <span className="text-[#4B5675]">
                  {isEn ? 'Benin · West Africa · International' : 'Bénin · Afrique de l’Ouest · International'}
                </span>
              </div>

              <h2
                className="mt-4 font-display text-3xl sm:text-5xl lg:text-[3.25rem] font-bold tracking-tight text-[#050A38] leading-[1.06]"
                style={{ textWrap: 'balance' }}
              >
                {isEn ? (
                  <>
                    One agency for{' '}
                    <span className="relative inline-block italic font-semibold text-[#1565C0]">
                      all
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 80 12"
                        className="absolute -bottom-1.5 left-0 w-full h-2.5 text-[#38BDF8]"
                        fill="none"
                        preserveAspectRatio="none"
                      >
                        <path d="M2 9C24 2.5 56 2.5 78 8.5" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
                      </svg>
                    </span>{' '}
                    your strategic documents
                  </>
                ) : (
                  <>
                    Une seule agence pour{' '}
                    <span className="relative inline-block italic font-semibold text-[#1565C0]">
                      tous
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 110 12"
                        className="absolute -bottom-1.5 left-0 w-full h-2.5 text-[#38BDF8]"
                        fill="none"
                        preserveAspectRatio="none"
                      >
                        <path d="M2 9C34 2.5 76 2.5 108 8.5" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
                      </svg>
                    </span>{' '}
                    vos écrits stratégiques
                  </>
                )}
              </h2>

              <p className="mt-5 text-sm sm:text-base text-[#4B5675] leading-relaxed max-w-2xl mx-auto">
                {t.bento.subtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                <a
                  href="#services"
                  className="group h-12 pl-6 pr-2 rounded-full bg-[#050A38] hover:bg-[#0B56A4] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-3 shadow-[0_14px_30px_-10px_rgba(5,10,56,0.28)] transition-all whitespace-nowrap shrink-0"
                >
                  <span>{isEn ? 'Explore our 3 divisions' : 'Découvrir nos 3 pôles'}</span>
                  <span className="w-8 h-8 rounded-full bg-[#2563EB] text-white flex items-center justify-center transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </a>
                <button
                  type="button"
                  onClick={() => scrollToContact()}
                  className="h-12 px-6 rounded-full bg-white hover:bg-[#EFF6FE] active:scale-[0.98] border border-[#C7DCF9] text-[#050A38] text-xs sm:text-sm font-semibold inline-flex items-center justify-center shadow-xs transition-all whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {isEn ? 'Request a custom quote' : 'Demander un devis'}
                </button>
              </div>
            </div>

            {/* Luminous Electric-Cobalt Showcase Deck (3 High-Contrast Division Tiles 01–03) */}
            <div
              data-reveal
              className="wm-reveal mt-14 sm:mt-16 rounded-[28px] sm:rounded-[32px] p-5 sm:p-8 lg:p-9 relative overflow-hidden border border-[#93C5FD]/40 shadow-[0_32px_84px_-22px_rgba(11,86,164,0.34)]"
              style={{
                background:
                  'radial-gradient(ellipse 52% 64% at 96% 96%, rgba(224, 242, 254, 0.85) 0%, rgba(147, 197, 253, 0.45) 36%, rgba(37, 99, 235, 0) 70%), linear-gradient(135deg, #061D6E 0%, #0B56A4 46%, #2563EB 84%, #60A5FA 100%)',
              }}
            >
              {/* Deck Header */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-white/20">
                <div className="flex items-center gap-3 text-xs sm:text-sm">
                  <span className="font-display font-extrabold tracking-wider text-white">
                    WEMANTCHE
                  </span>
                  <span aria-hidden="true" className="text-white/40">·</span>
                  <span className="text-[#E0F2FE]">
                    {isEn ? 'Three specialized divisions' : 'Trois pôles complémentaires'}
                  </span>
                </div>
                <span className="font-mono text-xs font-semibold text-white/90 tabular-nums whitespace-nowrap">
                  {t.bento.card1MetricValue} · PDF HD &amp; Word
                </span>
              </div>

              {/* 3 High-Contrast Cards: Crisp White / Deep Midnight Navy Centerpiece / Crisp White */}
              <div className="relative z-10 grid md:grid-cols-3 gap-4 lg:gap-5 items-stretch">
                {/* Tile 01: Wemantche Rédaction (Crisp White) */}
                <article className="rounded-2xl bg-white text-[#050A38] p-6 flex flex-col justify-between gap-6 shadow-[0_18px_40px_-18px_rgba(5,10,56,0.28)]">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-xs font-semibold text-[#0B56A4] tabular-nums">
                        01
                      </span>
                      <a
                        href={REDACTION_PLATFORM_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Wemantche Rédaction"
                        className="w-8 h-8 rounded-full bg-[#EFF6FE] hover:bg-[#050A38] text-[#0B56A4] hover:text-white flex items-center justify-center transition-colors shrink-0"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-display text-lg font-bold tracking-tight text-[#050A38]">
                        {capabilities[0].title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#4B5675] leading-relaxed">
                        {capabilities[0].desc}
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl bg-[#F0F7FF] border border-[#DCE9FD] p-4 space-y-2.5">
                    <div className="flex items-center justify-between text-[11px] font-mono text-[#0B56A4]">
                      <span>redaction.wemantche.com</span>
                      <PenTool className="w-3.5 h-3.5" />
                    </div>
                    <div className="space-y-1.5">
                      <div className="h-2 w-4/5 rounded-full bg-[#050A38]/20" />
                      <div className="h-2 w-full rounded-full bg-[#0B56A4]/12" />
                      <div className="h-2 w-2/3 rounded-full bg-[#2563EB]/45" />
                    </div>
                  </div>
                </article>

                {/* Tile 02: Wemantche CV (Midnight Navy Centerpiece Contrast Card) */}
                <article className="rounded-2xl bg-[#050A38] text-white p-6 flex flex-col justify-between gap-6 border border-white/15 shadow-[0_24px_52px_-16px_rgba(5,10,56,0.5)]">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-xs font-semibold text-[#7DD3FC] tabular-nums">
                        02
                      </span>
                      <button
                        type="button"
                        onClick={() => scrollToContact('Wemantche CV')}
                        aria-label="Wemantche CV"
                        className="w-8 h-8 rounded-full bg-white/12 hover:bg-[#38BDF8] text-white hover:text-[#050A38] flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-display text-lg font-bold tracking-tight text-white">
                        {capabilities[1].title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#C2D4F2] leading-relaxed">
                        {capabilities[1].desc}
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl bg-[#0C174A] border border-white/12 text-white p-4 space-y-2.5">
                    <div className="flex items-center justify-between text-[11px] font-mono text-[#7DD3FC] tabular-nums">
                      <span>ATS Ready · 48h</span>
                      <span className="text-white font-semibold">10 000 FCFA</span>
                    </div>
                    <div className="space-y-1.5">
                      <div className="h-2 w-3/4 rounded-full bg-white/80" />
                      <div className="h-2 w-full rounded-full bg-white/25" />
                      <div className="h-2 w-1/2 rounded-full bg-[#38BDF8]/75" />
                    </div>
                  </div>
                </article>

                {/* Tile 03: Wemantche Devis (Crisp White) */}
                <article className="rounded-2xl bg-white text-[#050A38] p-6 flex flex-col justify-between gap-6 shadow-[0_18px_40px_-18px_rgba(5,10,56,0.28)]">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-xs font-semibold text-[#0B56A4] tabular-nums">
                        03
                      </span>
                      <button
                        type="button"
                        onClick={() => scrollToContact('Wemantche Devis')}
                        aria-label="Wemantche Devis"
                        className="w-8 h-8 rounded-full bg-[#EFF6FE] hover:bg-[#050A38] text-[#0B56A4] hover:text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-display text-lg font-bold tracking-tight text-[#050A38]">
                        {capabilities[2].title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#4B5675] leading-relaxed">
                        {capabilities[2].desc}
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl bg-[#F0F7FF] border border-[#DCE9FD] p-4 space-y-2.5">
                    <div className="flex items-center justify-between text-[11px] font-mono text-[#0B56A4] tabular-nums">
                      <span>FCFA / EUR</span>
                      <Receipt className="w-3.5 h-3.5 text-[#0B56A4]" />
                    </div>
                    <div className="font-display text-base font-bold tracking-tight text-[#050A38] tabular-nums">
                      {isEn ? 'Business Pack · 35,000 FCFA' : 'Pack Business · 35 000 FCFA'}
                    </div>
                  </div>
                </article>
              </div>
            </div>

            {/* Secondary Light Frosted Studio Commitments (Capabilities 04–06) */}
            <div className="mt-5 grid md:grid-cols-3 gap-4 lg:gap-5">
              {capabilities.slice(3).map((cap, sliceIdx) => {
                const Icon = cap.icon;
                const stepNum = `0${sliceIdx + 4}`;
                return (
                  <article
                    key={cap.title}
                    data-reveal
                    style={{ transitionDelay: `${(sliceIdx + 1) * 70}ms` }}
                    className="wm-reveal group rounded-2xl border border-[#DCE9FD] bg-white/95 hover:bg-white hover:border-[#93C5FD] p-6 flex flex-col justify-between gap-5 transition-colors duration-200 shadow-[0_14px_34px_-18px_rgba(11,86,164,0.14)]"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-xs font-semibold text-[#0B56A4] tabular-nums">
                        {stepNum}
                      </span>
                      <div className="w-8 h-8 rounded-xl bg-[#EFF6FE] border border-[#DCE9FD] text-[#0B56A4] flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105">
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="font-display text-base font-bold text-[#050A38] tracking-tight">
                        {cap.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#4B5675] leading-relaxed">
                        {cap.desc}
                      </p>
                    </div>
                    <div className="pt-3.5 border-t border-[#EBF1FA] text-xs font-medium text-[#0B56A4]">
                      {cap.meta}
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Key Metrics Architectural Bridge Ledger (Transition into White #services) */}
            <div
              data-reveal
              className="wm-reveal mt-16 rounded-2xl overflow-hidden border border-[#DCE9FD] bg-[#EBF1FA] shadow-[0_22px_54px_-22px_rgba(5,10,56,0.14)] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px"
            >
              {t.bento.whyMetrics.map((metric) => (
                <div
                  key={metric.value}
                  className="bg-white/95 py-7 px-6 flex flex-col justify-between gap-3"
                >
                  <div className="font-display text-3xl sm:text-[2.35rem] font-extrabold tracking-tight text-[#050A38] tabular-nums">
                    {metric.value}
                  </div>
                  <p className="text-xs sm:text-sm text-[#4B5675] leading-relaxed">
                    {metric.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 3: 3 Official WEMANTCHE Divisions Overview */}
        <section id="services" className="scroll-mt-24 max-w-6xl mx-auto px-4 sm:px-6 pt-16 pb-10 lg:pt-24 lg:pb-12 border-t border-[#EBF1FA]">
          <div data-reveal className="wm-reveal text-center max-w-2xl mx-auto">
            <h2
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#050A38]"
              style={{ textWrap: 'balance' }}
            >
              {isEn ? (
                <>
                  Three specialized divisions, <span className="text-[#0B56A4]">one standard.</span>
                </>
              ) : (
                <>
                  Trois pôles spécialisés, <span className="text-[#0B56A4]">une même exigence.</span>
                </>
              )}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#4B5675]">
              {t.servicesSection.subtitle}
            </p>
          </div>

          <div className="mt-14 grid md:grid-cols-3 gap-6 lg:gap-7 items-center">
            {AGENCY_POLES.map((pole, index) => {
              const cardTheme =
                pole.id === 'redaction'
                  ? {
                      backdropStyle: {
                        background:
                          'radial-gradient(circle at 50% 34%, rgba(125, 211, 252, 0.42) 0%, rgba(11, 86, 164, 0.28) 42%, rgba(5, 10, 56, 0) 72%), linear-gradient(155deg, #1E64B8 0%, #0B56A4 46%, #050A38 100%)',
                      },
                      glowColor: 'bg-[#60A5FA]/35',
                      scrimStyle: {
                        background:
                          'linear-gradient(180deg, rgba(11, 86, 164, 0) 26%, rgba(8, 47, 110, 0.72) 58%, rgba(5, 10, 56, 0.96) 100%)',
                      },
                      cardShadow:
                        'shadow-[0_32px_64px_-16px_rgba(11,86,164,0.45),0_12px_24px_-10px_rgba(5,10,56,0.25)]',
                      emblemBg: 'bg-[#0B56A4]',
                      metaLine: isEn
                        ? 'Articles, web & dossiers · Pro Pack 25,000 FCFA'
                        : 'Articles, web & courriers · Pack Pro 25 000 FCFA',
                      ctaLabel: isEn ? 'Open platform' : 'Ouvrir Wemantche Rédaction',
                      elevated: false,
                    }
                  : pole.id === 'cv'
                    ? {
                        backdropStyle: {
                          background:
                            'radial-gradient(circle at 50% 34%, rgba(165, 180, 252, 0.46) 0%, rgba(79, 70, 229, 0.3) 44%, rgba(30, 27, 75, 0) 74%), linear-gradient(155deg, #6366F1 0%, #4F46E5 46%, #1E1B4B 100%)',
                        },
                        glowColor: 'bg-[#A5B4FC]/35',
                        scrimStyle: {
                          background:
                            'linear-gradient(180deg, rgba(79, 70, 229, 0) 24%, rgba(55, 48, 163, 0.74) 58%, rgba(23, 20, 74, 0.97) 100%)',
                        },
                        cardShadow:
                          'shadow-[0_36px_72px_-16px_rgba(79,70,229,0.48),0_14px_28px_-10px_rgba(5,10,56,0.28)]',
                        emblemBg: 'bg-[#4F46E5]',
                        metaLine: isEn
                          ? 'ATS CV & LinkedIn · Express 10,000 FCFA'
                          : 'CV ATS & LinkedIn · Dès 10 000 FCFA (48h)',
                        ctaLabel: isEn ? 'Order an ATS resume' : 'Commander mon CV ATS',
                        elevated: true,
                      }
                    : {
                        backdropStyle: {
                          background:
                            'radial-gradient(circle at 50% 34%, rgba(110, 231, 183, 0.42) 0%, rgba(5, 150, 105, 0.3) 44%, rgba(2, 44, 34, 0) 74%), linear-gradient(155deg, #10B981 0%, #059669 46%, #022C22 100%)',
                        },
                        glowColor: 'bg-[#6EE7B7]/35',
                        scrimStyle: {
                          background:
                            'linear-gradient(180deg, rgba(5, 150, 105, 0) 26%, rgba(6, 95, 70, 0.76) 58%, rgba(2, 44, 34, 0.97) 100%)',
                        },
                        cardShadow:
                          'shadow-[0_32px_64px_-16px_rgba(5,150,105,0.44),0_12px_24px_-10px_rgba(4,47,46,0.28)]',
                        emblemBg: 'bg-[#059669]',
                        metaLine: isEn
                          ? 'Quotes & proformas · Business Pack 35,000 FCFA'
                          : 'Devis & proformas · Pack Business 35 000 FCFA',
                        ctaLabel: isEn ? 'Request a quote' : 'Demander un devis pro',
                        elevated: false,
                      };

              return (
                <article
                  key={pole.id}
                  data-reveal
                  style={{ transitionDelay: `${index * 90}ms` }}
                  className={`wm-reveal group relative h-[390px] sm:h-[420px] rounded-[24px] overflow-hidden border border-white/25 transition-all duration-300 ${
                    cardTheme.cardShadow
                  } ${
                    cardTheme.elevated
                      ? 'md:-translate-y-4 hover:-translate-y-2 md:hover:-translate-y-6'
                      : 'hover:-translate-y-2'
                  }`}
                >
                  {/* Luminous Division Gradient Backdrop */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0"
                    style={cardTheme.backdropStyle}
                  />

                  {/* Soft Ambient Halo Behind the 3D Icon */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute top-10 left-1/2 -translate-x-1/2 w-52 h-52 rounded-full blur-3xl transition-transform duration-700 group-hover:scale-110 ${cardTheme.glowColor}`}
                  />

                  {/* Sculpted 3D Modern Vector Icon Behind Lower Frosted Scrim */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none select-none absolute inset-x-0 top-6 flex items-center justify-center z-[2] transition-transform duration-500 ease-out group-hover:-translate-y-2 group-hover:scale-[1.04]"
                  >
                    {pole.id === 'redaction' && (
                      <svg viewBox="0 0 260 240" fill="none" className="w-56 sm:w-60 h-auto drop-shadow-[0_24px_34px_rgba(5,10,56,0.42)]">
                        <defs>
                          <linearGradient id="wm3d-red-back" x1="40" y1="30" x2="180" y2="210" gradientUnits="userSpaceOnUse">
                            <stop offset="0%" stopColor="#93C5FD" stopOpacity="0.45" />
                            <stop offset="100%" stopColor="#1E3A8A" stopOpacity="0.35" />
                          </linearGradient>
                          <linearGradient id="wm3d-red-sheet" x1="65" y1="24" x2="195" y2="205" gradientUnits="userSpaceOnUse">
                            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
                            <stop offset="100%" stopColor="#DBEAFE" stopOpacity="0.88" />
                          </linearGradient>
                          <linearGradient id="wm3d-pen-body" x1="150" y1="34" x2="218" y2="152" gradientUnits="userSpaceOnUse">
                            <stop offset="0%" stopColor="#BAE6FD" />
                            <stop offset="48%" stopColor="#3B82F6" />
                            <stop offset="100%" stopColor="#050A38" />
                          </linearGradient>
                          <filter id="wm3d-red-shadow" x="-15%" y="-15%" width="135%" height="135%">
                            <feDropShadow dx="0" dy="14" stdDeviation="12" floodColor="#050A38" floodOpacity="0.32" />
                          </filter>
                        </defs>
                        {/* Back Tilted Glass Page */}
                        <rect
                          x="48"
                          y="42"
                          width="126"
                          height="154"
                          rx="20"
                          transform="rotate(-11 48 42)"
                          fill="url(#wm3d-red-back)"
                          stroke="rgba(255,255,255,0.45)"
                          strokeWidth="1.5"
                        />
                        {/* Extruded 3D Side Thickness of Front Sheet */}
                        <rect x="73" y="34" width="128" height="162" rx="22" fill="#93C5FD" fillOpacity="0.45" />
                        {/* Main Frosted 3D Document Sheet */}
                        <rect
                          x="67"
                          y="28"
                          width="128"
                          height="162"
                          rx="22"
                          fill="url(#wm3d-red-sheet)"
                          stroke="rgba(255,255,255,0.9)"
                          strokeWidth="2"
                        />
                        {/* Editorial Lines */}
                        <rect x="87" y="54" width="54" height="10" rx="5" fill="#0B56A4" />
                        <rect x="87" y="76" width="88" height="7" rx="3.5" fill="#60A5FA" fillOpacity="0.6" />
                        <rect x="87" y="92" width="76" height="7" rx="3.5" fill="#93C5FD" fillOpacity="0.7" />
                        <rect x="87" y="108" width="84" height="7" rx="3.5" fill="#93C5FD" fillOpacity="0.55" />
                        <rect x="87" y="124" width="60" height="7" rx="3.5" fill="#93C5FD" fillOpacity="0.45" />
                        {/* Floating 3D Sculpted Fountain Pen */}
                        <g filter="url(#wm3d-red-shadow)" transform="rotate(28 182 96)">
                          <rect x="172" y="28" width="20" height="96" rx="10" fill="url(#wm3d-pen-body)" stroke="rgba(255,255,255,0.75)" strokeWidth="1.5" />
                          <rect x="172" y="98" width="20" height="7" fill="#E0F2FE" />
                          <path d="M174 124 H190 L182 148 Z" fill="#FFFFFF" stroke="#0B56A4" strokeWidth="1.5" strokeLinejoin="round" />
                          <circle cx="182" cy="133" r="2.2" fill="#050A38" />
                        </g>
                      </svg>
                    )}

                    {pole.id === 'cv' && (
                      <svg viewBox="0 0 260 240" fill="none" className="w-56 sm:w-60 h-auto drop-shadow-[0_24px_34px_rgba(30,27,75,0.45)]">
                        <defs>
                          <linearGradient id="wm3d-cv-back" x1="40" y1="30" x2="180" y2="210" gradientUnits="userSpaceOnUse">
                            <stop offset="0%" stopColor="#C7D2FE" stopOpacity="0.45" />
                            <stop offset="100%" stopColor="#312E81" stopOpacity="0.35" />
                          </linearGradient>
                          <linearGradient id="wm3d-cv-sheet" x1="64" y1="22" x2="196" y2="205" gradientUnits="userSpaceOnUse">
                            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
                            <stop offset="100%" stopColor="#E0E7FF" stopOpacity="0.9" />
                          </linearGradient>
                          <linearGradient id="wm3d-cv-orb" x1="168" y1="22" x2="212" y2="66" gradientUnits="userSpaceOnUse">
                            <stop offset="0%" stopColor="#34D399" />
                            <stop offset="100%" stopColor="#059669" />
                          </linearGradient>
                          <filter id="wm3d-cv-shadow" x="-20%" y="-20%" width="140%" height="140%">
                            <feDropShadow dx="0" dy="12" stdDeviation="10" floodColor="#1E1B4B" floodOpacity="0.34" />
                          </filter>
                        </defs>
                        {/* Back Glass Dossier Sheet */}
                        <rect
                          x="56"
                          y="38"
                          width="126"
                          height="156"
                          rx="20"
                          transform="rotate(9 118 116)"
                          fill="url(#wm3d-cv-back)"
                          stroke="rgba(255,255,255,0.45)"
                          strokeWidth="1.5"
                        />
                        {/* Extruded 3D Card Edge */}
                        <rect x="70" y="34" width="128" height="162" rx="22" fill="#A5B4FC" fillOpacity="0.45" />
                        {/* Main Frosted 3D ATS Resume Card */}
                        <rect
                          x="64"
                          y="28"
                          width="128"
                          height="162"
                          rx="22"
                          fill="url(#wm3d-cv-sheet)"
                          stroke="rgba(255,255,255,0.92)"
                          strokeWidth="2"
                        />
                        {/* Profile Avatar Disc + Name Bars */}
                        <circle cx="96" cy="64" r="16" fill="#4F46E5" />
                        <circle cx="96" cy="60" r="5.5" fill="#E0E7FF" />
                        <path d="M85.5 74 C87.5 68 104.5 68 106.5 74" fill="#E0E7FF" />
                        <rect x="120" y="55" width="52" height="8" rx="4" fill="#312E81" />
                        <rect x="120" y="68" width="38" height="6" rx="3" fill="#6366F1" fillOpacity="0.7" />
                        {/* Structured ATS Skill & Experience Bars */}
                        <rect x="82" y="96" width="92" height="7" rx="3.5" fill="#818CF8" fillOpacity="0.65" />
                        <rect x="82" y="112" width="76" height="7" rx="3.5" fill="#A5B4FC" fillOpacity="0.7" />
                        <rect x="82" y="128" width="84" height="7" rx="3.5" fill="#A5B4FC" fillOpacity="0.55" />
                        <rect x="82" y="146" width="40" height="12" rx="6" fill="#4F46E5" fillOpacity="0.18" />
                        <rect x="128" y="146" width="46" height="12" rx="6" fill="#4F46E5" fillOpacity="0.18" />
                        {/* Floating 3D ATS Verified Check Seal */}
                        <g filter="url(#wm3d-cv-shadow)">
                          <circle cx="192" cy="44" r="24" fill="url(#wm3d-cv-orb)" stroke="rgba(255,255,255,0.9)" strokeWidth="2.5" />
                          <path d="M182 44.5 L189 51.5 L203 37.5" stroke="#FFFFFF" strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round" />
                        </g>
                      </svg>
                    )}

                    {pole.id === 'devis' && (
                      <svg viewBox="0 0 260 240" fill="none" className="w-56 sm:w-60 h-auto drop-shadow-[0_24px_34px_rgba(2,44,34,0.45)]">
                        <defs>
                          <linearGradient id="wm3d-dev-back" x1="40" y1="30" x2="180" y2="210" gradientUnits="userSpaceOnUse">
                            <stop offset="0%" stopColor="#A7F3D0" stopOpacity="0.45" />
                            <stop offset="100%" stopColor="#065F46" stopOpacity="0.35" />
                          </linearGradient>
                          <linearGradient id="wm3d-dev-sheet" x1="64" y1="22" x2="196" y2="205" gradientUnits="userSpaceOnUse">
                            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
                            <stop offset="100%" stopColor="#D1FAE5" stopOpacity="0.9" />
                          </linearGradient>
                          <linearGradient id="wm3d-dev-badge" x1="168" y1="100" x2="216" y2="152" gradientUnits="userSpaceOnUse">
                            <stop offset="0%" stopColor="#34D399" />
                            <stop offset="100%" stopColor="#047857" />
                          </linearGradient>
                          <filter id="wm3d-dev-shadow" x="-20%" y="-20%" width="140%" height="140%">
                            <feDropShadow dx="0" dy="12" stdDeviation="10" floodColor="#022C22" floodOpacity="0.34" />
                          </filter>
                        </defs>
                        {/* Back Glass Proforma Sheet */}
                        <rect
                          x="48"
                          y="40"
                          width="126"
                          height="156"
                          rx="20"
                          transform="rotate(-9 111 118)"
                          fill="url(#wm3d-dev-back)"
                          stroke="rgba(255,255,255,0.45)"
                          strokeWidth="1.5"
                        />
                        {/* Extruded 3D Side Thickness */}
                        <rect x="72" y="34" width="128" height="162" rx="22" fill="#6EE7B7" fillOpacity="0.45" />
                        {/* Main Frosted 3D Quote/Proforma Slab */}
                        <rect
                          x="66"
                          y="28"
                          width="128"
                          height="162"
                          rx="22"
                          fill="url(#wm3d-dev-sheet)"
                          stroke="rgba(255,255,255,0.92)"
                          strokeWidth="2"
                        />
                        {/* Header Bar */}
                        <rect x="84" y="50" width="50" height="9" rx="4.5" fill="#059669" />
                        <rect x="148" y="50" width="28" height="9" rx="4.5" fill="#A7F3D0" />
                        {/* Itemized Line Items + Amounts */}
                        <rect x="84" y="76" width="58" height="7" rx="3.5" fill="#6EE7B7" fillOpacity="0.85" />
                        <rect x="152" y="76" width="24" height="7" rx="3.5" fill="#065F46" fillOpacity="0.65" />
                        <rect x="84" y="94" width="50" height="7" rx="3.5" fill="#A7F3D0" fillOpacity="0.85" />
                        <rect x="152" y="94" width="24" height="7" rx="3.5" fill="#065F46" fillOpacity="0.55" />
                        <rect x="84" y="112" width="62" height="7" rx="3.5" fill="#A7F3D0" fillOpacity="0.7" />
                        <rect x="152" y="112" width="24" height="7" rx="3.5" fill="#065F46" fillOpacity="0.5" />
                        {/* Highlighted Total Bar */}
                        <rect x="84" y="136" width="92" height="20" rx="10" fill="#059669" fillOpacity="0.16" />
                        <rect x="92" y="143" width="38" height="6" rx="3" fill="#065F46" />
                        <rect x="144" y="143" width="24" height="6" rx="3" fill="#059669" />
                        {/* Floating 3D Sign-Off Stamp Medallion */}
                        <g filter="url(#wm3d-dev-shadow)">
                          <rect x="164" y="108" width="48" height="48" rx="16" fill="url(#wm3d-dev-badge)" stroke="rgba(255,255,255,0.9)" strokeWidth="2.5" />
                          <path d="M178 132.5 L185.5 140 L199 125.5" stroke="#FFFFFF" strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round" />
                        </g>
                      </svg>
                    )}
                  </div>

                  {/* Soft Frosted Lower Mist + Color-Matched Scrim */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[54%] z-[4] backdrop-blur-[3px]"
                    style={{
                      WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 46%)',
                      maskImage: 'linear-gradient(to bottom, transparent 0%, black 46%)',
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-[5]"
                    style={cardTheme.scrimStyle}
                  />

                  {/* Bottom Content & Full-Width Glass Action Button */}
                  <div className="relative z-10 h-full p-6 flex flex-col justify-end text-left">
                    <div className="flex items-center gap-2.5">
                      <h3 className="font-display text-xl sm:text-[1.4rem] font-bold tracking-tight text-white leading-tight">
                        {pole.name}
                      </h3>
                      <span
                        aria-hidden="true"
                        className={`w-6 h-4 rounded-[4px] ${cardTheme.emblemBg} border border-white/40 inline-flex items-center justify-center shrink-0 shadow-xs`}
                      >
                        {pole.id === 'redaction' && <FileText className="w-2.5 h-2.5 text-white" />}
                        {pole.id === 'cv' && <Briefcase className="w-2.5 h-2.5 text-white" />}
                        {pole.id === 'devis' && <Receipt className="w-2.5 h-2.5 text-white" />}
                      </span>
                    </div>

                    <p className="mt-1.5 text-xs sm:text-[13px] text-white/85 font-medium truncate">
                      {cardTheme.metaLine}
                    </p>

                    <div className="mt-4">
                      {pole.href ? (
                        <a
                          href={pole.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full h-11 px-4 rounded-xl bg-black/30 hover:bg-black/45 backdrop-blur-md border border-white/20 text-white text-xs sm:text-[13px] font-medium flex items-center justify-between transition-colors whitespace-nowrap"
                        >
                          <span>{cardTheme.ctaLabel}</span>
                          <ChevronRight className="w-4 h-4 text-white/90 transition-transform duration-200 group-hover:translate-x-0.5" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => scrollToContact(pole.name)}
                          className="w-full h-11 px-4 rounded-xl bg-black/30 hover:bg-black/45 backdrop-blur-md border border-white/20 text-white text-xs sm:text-[13px] font-medium flex items-center justify-between transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <span>{cardTheme.ctaLabel}</span>
                          <ChevronRight className="w-4 h-4 text-white/90 transition-transform duration-200 group-hover:translate-x-0.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* SECTION 4: Architectural Division Editorial Deep-Dive (Borderless Split Rows) */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-8 lg:pb-12 divide-y divide-[#EBF1FA]">
          {/* Row 1 — Wemantche Rédaction */}
          <div
            data-reveal
            className="wm-reveal py-12 lg:py-16 grid lg:grid-cols-12 gap-8 lg:gap-14 items-stretch"
          >
            <div className="lg:col-span-5">
              {!writerImgFailed ? (
                <div className="h-full overflow-hidden rounded-2xl border border-[#DCE9FD] bg-[#F8FAFF]">
                  <img
                    src={wemantcheWriterBlue}
                    alt={isEn ? 'Wemantche Rédaction copywriting specialist' : 'Rédactrice professionnelle Wemantche Rédaction'}
                    width={720}
                    height={720}
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => setWriterImgFailed(true)}
                    className="w-full h-72 sm:h-80 lg:h-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                  />
                </div>
              ) : (
                <div className="w-full h-72 sm:h-80 lg:h-full rounded-2xl bg-[#EFF6FE] border border-[#DCE9FD] flex flex-col items-center justify-center gap-3 text-[#050A38]">
                  <FileText className="w-10 h-10 text-[#0B56A4]" />
                  <span className="font-display font-bold text-sm">Wemantche Rédaction</span>
                </div>
              )}
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center space-y-5">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#0B56A4]">
                <span className="font-mono font-semibold tabular-nums">01</span>
                <span aria-hidden="true">·</span>
                <span>{isEn ? 'Editorial Division' : 'Pôle Éditorial'}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#4B5675] tabular-nums">
                  {isEn ? 'Pro Pack 25,000 FCFA' : 'Pack Rédaction Pro 25 000 FCFA'}
                </span>
              </div>

              <h2
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#050A38] leading-[1.12]"
                style={{ textWrap: 'balance' }}
              >
                {isEn ? (
                  <>
                    Dedicated <span className="text-[#0B56A4]">Wemantche Rédaction</span> Platform
                  </>
                ) : (
                  <>
                    Plateforme <span className="text-[#0B56A4]">Wemantche Rédaction</span>
                  </>
                )}
              </h2>

              <p className="text-sm sm:text-base text-[#4B5675] leading-relaxed max-w-xl">
                {isEn
                  ? 'Order school presentations, academic dossiers, articles, website copy, speeches, and formal letters for Benin and worldwide delivery on redaction.wemantche.com—including our Pro Copywriting Pack (3 publish-ready pieces at 25,000 FCFA) or bespoke briefs.'
                  : 'Confiez vos exposés scolaires au Bénin et partout dans le monde, articles web, pages d’entreprise, mémoires, discours et courriers officiels sur redaction.wemantche.com — Pack Rédaction Pro à 25 000 FCFA (3 contenus prêts à publier) ou devis sur mesure.'}
              </p>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-[#4B5675] tabular-nums">
                <span>redaction.wemantche.com</span>
                <span aria-hidden="true">·</span>
                <span>{isEn ? 'Human proofreading' : 'Relecture humaine'}</span>
                <span aria-hidden="true">·</span>
                <span>24–48h</span>
              </div>

              <div className="pt-1">
                <a
                  href={REDACTION_PLATFORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group h-11 px-7 rounded-full bg-[#050A38] hover:bg-[#0B56A4] hover:-translate-y-0.5 active:scale-[0.98] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-all whitespace-nowrap shrink-0"
                >
                  <span>{isEn ? 'Open Wemantche Rédaction' : 'Accéder à la plateforme'}</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </div>
          </div>

          {/* Row 2 — Wemantche CV */}
          <div
            data-reveal
            className="wm-reveal py-12 lg:py-16 grid lg:grid-cols-12 gap-8 lg:gap-14 items-stretch"
          >
            <div className="lg:col-span-7 flex flex-col justify-center space-y-5 order-2 lg:order-1">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#4F46E5]">
                <span className="font-mono font-semibold tabular-nums">02</span>
                <span aria-hidden="true">·</span>
                <span>{isEn ? 'Career Division' : 'Pôle Carrière'}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#4B5675] tabular-nums">
                  {isEn ? 'Express 10,000 FCFA · Career 18,000 FCFA' : 'CV Express 10 000 FCFA · Pack Carrière 18 000 FCFA'}
                </span>
              </div>

              <h2
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#050A38] leading-[1.12]"
                style={{ textWrap: 'balance' }}
              >
                {isEn ? (
                  <>
                    ATS-Ready <span className="text-[#4F46E5]">Resumes</span> &amp; Cover Letters
                  </>
                ) : (
                  <>
                    CV stratégiques <span className="text-[#4F46E5]">compatibles ATS</span> &amp; Lettres
                  </>
                )}
              </h2>

              <p className="text-sm sm:text-base text-[#4B5675] leading-relaxed max-w-xl">
                {isEn
                  ? 'Clear automated ATS screening with our Express ATS Resume (10,000 FCFA, PDF & Word in 48h) or upgrade to the Complete Career Pack (18,000 FCFA) with a targeted cover letter, LinkedIn optimization, and 2 revision rounds.'
                  : 'Passez les filtres automatiques des recruteurs avec notre Formule CV Express à 10 000 FCFA (PDF HD & Word sous 48h) ou le Pack Carrière Complet à 18 000 FCFA avec lettre ciblée, profil LinkedIn et 2 séries de retouches.'}
              </p>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-[#4B5675] tabular-nums">
                <span>PDF HD &amp; Word (.docx)</span>
                <span aria-hidden="true">·</span>
                <span>{isEn ? '2 revisions included' : '2 séries de retouches'}</span>
                <span aria-hidden="true">·</span>
                <span>24–48h</span>
              </div>

              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => scrollToContact('Wemantche CV')}
                  className="group h-11 px-7 rounded-full bg-[#050A38] hover:bg-[#4F46E5] hover:-translate-y-0.5 active:scale-[0.98] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-all whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{isEn ? 'Order an ATS resume' : 'Commander mon CV ATS'}</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 order-1 lg:order-2">
              {!careerImgFailed ? (
                <div className="h-full overflow-hidden rounded-2xl border border-[#DCE9FD] bg-[#F8FAFF]">
                  <img
                    src={editorialCareerSpecialist}
                    alt={isEn ? 'Wemantche CV specialist' : 'Spécialiste CV ATS Wemantche CV'}
                    width={720}
                    height={720}
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => setCareerImgFailed(true)}
                    className="w-full h-72 sm:h-80 lg:h-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                  />
                </div>
              ) : (
                <div className="w-full h-72 sm:h-80 lg:h-full rounded-2xl bg-[#EEF2FF] border border-[#DCE9FD] flex flex-col items-center justify-center gap-3 text-[#050A38]">
                  <Briefcase className="w-10 h-10 text-[#4F46E5]" />
                  <span className="font-display font-bold text-sm">Wemantche CV</span>
                </div>
              )}
            </div>
          </div>

          {/* Row 3 — Wemantche Devis */}
          <div
            data-reveal
            className="wm-reveal py-12 lg:py-16 grid lg:grid-cols-12 gap-8 lg:gap-14 items-stretch"
          >
            <div className="lg:col-span-5">
              {!devisImgFailed ? (
                <div className="h-full overflow-hidden rounded-2xl border border-[#DCE9FD] bg-[#F8FAFF]">
                  <img
                    src={wemantcheDevisEmerald}
                    alt={isEn ? 'Wemantche Devis B2B proposal and proforma specialist' : 'Spécialiste devis et factures proformas Wemantche Devis'}
                    width={720}
                    height={720}
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => setDevisImgFailed(true)}
                    className="w-full h-72 sm:h-80 lg:h-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                  />
                </div>
              ) : (
                <div className="w-full h-72 sm:h-80 lg:h-full rounded-2xl bg-[#ECFDF5] border border-[#DCE9FD] flex flex-col items-center justify-center gap-3 text-[#050A38]">
                  <Receipt className="w-10 h-10 text-[#059669]" />
                  <span className="font-display font-bold text-sm">Wemantche Devis</span>
                </div>
              )}
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center space-y-5">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#059669]">
                <span className="font-mono font-semibold tabular-nums">03</span>
                <span aria-hidden="true">·</span>
                <span>{isEn ? 'Commercial Division' : 'Pôle Commercial'}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#4B5675] tabular-nums">
                  {isEn ? 'Business & Quotes Pack 35,000 FCFA' : 'Pack Business & Devis 35 000 FCFA'}
                </span>
              </div>

              <h2
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#050A38] leading-[1.12]"
                style={{ textWrap: 'balance' }}
              >
                {isEn ? (
                  <>
                    Client Quotes &amp; <span className="text-[#059669]">Proformas Built to Close</span>
                  </>
                ) : (
                  <>
                    Devis &amp; Proformas <span className="text-[#059669]">prêts à signer</span>
                  </>
                )}
              </h2>

              <p className="text-sm sm:text-base text-[#4B5675] leading-relaxed max-w-xl">
                {isEn
                  ? 'Send itemized FCFA or EUR quotes, proforma invoices, and full B2B commercial proposals that reassure prospects and close faster—backed by our Business & Quotes Pack (35,000 FCFA) with priority agency support.'
                  : 'Chiffrage détaillé en FCFA ou EUR, factures proformas conformes et propositions commerciales complètes pour convaincre vos prospects — Pack Business & Devis à 35 000 FCFA avec modèles sur mesure et accompagnement prioritaire.'}
              </p>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-[#4B5675] tabular-nums">
                <span>FCFA / EUR</span>
                <span aria-hidden="true">·</span>
                <span>PDF &amp; Word</span>
                <span aria-hidden="true">·</span>
                <span>24–48h</span>
              </div>

              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => scrollToContact('Wemantche Devis')}
                  className="group h-11 px-7 rounded-full bg-[#050A38] hover:bg-[#059669] hover:-translate-y-0.5 active:scale-[0.98] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-all whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{isEn ? 'Request a B2B quote' : 'Demander un devis pro'}</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 5: WEMANTCHE Seamless Architectural Process Grid (Full-Bleed Fluid) */}
        <section
          id="methode"
          className="scroll-mt-24 relative overflow-hidden wm-methode-surface text-[#050A38] py-16 sm:py-20 lg:py-24"
        >
          {/* Subtle Radial-Masked Architectural Grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 wm-methode-dots"
          />
          {/* Soft Ambient Sapphire Horizon Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-10 left-1/2 -translate-x-1/2 w-[38rem] h-56 rounded-full bg-[#60A5FA]/15 blur-3xl"
          />

          <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6">
            {/* Centered Header */}
            <div data-reveal className="wm-reveal text-center max-w-2xl mx-auto">
              <h2
                className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-[#050A38] leading-[1.12]"
                style={{ textWrap: 'balance' }}
              >
                {isEn ? (
                  <>
                    A fast, frictionless <span className="text-[#0B56A4]">four-step process.</span>
                  </>
                ) : (
                  <>
                    Un processus simple, <span className="text-[#0B56A4]">rapide et sans friction.</span>
                  </>
                )}
              </h2>
              <p className="mt-3.5 text-sm sm:text-base text-[#4B5675] max-w-xl mx-auto leading-relaxed">
                {t.howItWorks.subtitle}
              </p>
            </div>

            {/* Clean Staggered Architectural Step Cards with Curved Dashed Connectors */}
            <div className="mt-14 sm:mt-16 max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-x-24 lg:gap-x-32 md:gap-y-0">
              {t.howItWorks.steps.map((step, index) => {
                const isRight = index % 2 === 1;
                const hasNext = index < t.howItWorks.steps.length - 1;

                const numColors = [
                  'text-[#0B56A4]',
                  'text-[#4F46E5]',
                  'text-[#059669]',
                  'text-[#0284C7]',
                ];
                const numColor = numColors[index % numColors.length];

                const gridPlacement =
                  index === 0
                    ? 'md:col-start-1 md:row-start-1'
                    : index === 1
                      ? 'md:col-start-2 md:row-start-2 md:-mt-10 lg:-mt-12'
                      : index === 2
                        ? 'md:col-start-1 md:row-start-3 md:-mt-10 lg:-mt-12'
                        : 'md:col-start-2 md:row-start-4 md:-mt-10 lg:-mt-12';

                return (
                  <div
                    key={step.number}
                    data-reveal
                    style={{ transitionDelay: `${index * 80}ms` }}
                    className={`wm-reveal relative ${gridPlacement}`}
                  >
                    {/* Curved Dashed SVG Connector Bridging Center Gutter */}
                    {hasNext && !isRight && (
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 120 110"
                        fill="none"
                        className="pointer-events-none hidden md:block absolute left-full top-[54%] w-24 lg:w-32 h-28 z-0 text-[#0B56A4]/35"
                      >
                        <path
                          d="M4 14 C 52 14, 58 92, 112 92"
                          stroke="currentColor"
                          strokeWidth="1.7"
                          strokeDasharray="4 5"
                          strokeLinecap="round"
                        />
                        <path
                          d="M105 87 L113 92 L106 97"
                          stroke="currentColor"
                          strokeWidth="1.7"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}

                    {hasNext && isRight && (
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 120 110"
                        fill="none"
                        className="pointer-events-none hidden md:block absolute right-full top-[54%] w-24 lg:w-32 h-28 z-0 text-[#0B56A4]/35"
                      >
                        <path
                          d="M116 14 C 68 14, 62 92, 8 92"
                          stroke="currentColor"
                          strokeWidth="1.7"
                          strokeDasharray="4 5"
                          strokeLinecap="round"
                        />
                        <path
                          d="M15 87 L7 92 L14 97"
                          stroke="currentColor"
                          strokeWidth="1.7"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}

                    {/* Clean Single-Surface Architectural Step Card */}
                    <div className="rounded-2xl bg-white border border-[#DCE9FD] px-6 py-6 sm:px-7 sm:py-7 text-left shadow-[0_18px_40px_-24px_rgba(11,86,164,0.2)] transition-all duration-200 hover:-translate-y-1 hover:border-[#0B56A4]/45">
                      <div className={`font-mono text-sm font-semibold tabular-nums tracking-tight ${numColor}`}>
                        {step.number}
                      </div>
                      <h3 className="mt-2.5 font-display text-lg sm:text-xl font-bold text-[#050A38] leading-snug">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm text-[#4B5675] leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Method CTA */}
            <div className="mt-14 sm:mt-16 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => scrollToContact()}
                className="group h-11 px-7 rounded-full bg-[#050A38] hover:bg-[#0B56A4] hover:-translate-y-0.5 active:scale-[0.98] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-all cursor-pointer shadow-[0_12px_26px_-8px_rgba(11,86,164,0.4)] whitespace-nowrap shrink-0"
              >
                <span>{isEn ? 'Start your brief' : 'Démarrer ma demande'}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
              <span className="text-xs font-medium text-[#4B5675]">
                {isEn ? '24h reply · HD PDF & Word · 2 revisions included' : 'Réponse sous 24h · PDF HD & Word · 2 retouches incluses'}
              </span>
            </div>
          </div>
        </section>

        {/* SECTION 6: Attributable Client Testimonials */}
        <section id="temoignages" className="scroll-mt-24 max-w-6xl mx-auto px-4 sm:px-6 py-16 lg:py-24 border-b border-[#EBF1FA]">
          <div data-reveal className="wm-reveal text-center max-w-2xl mx-auto">
            <h2
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#050A38]"
              style={{ textWrap: 'balance' }}
            >
              {isEn ? (
                <>
                  Measurable outcomes <span className="text-[#0B56A4]">for our clients.</span>
                </>
              ) : (
                <>
                  Des résultats concrets <span className="text-[#0B56A4]">pour nos clients.</span>
                </>
              )}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#4B5675]">
              {t.testimonialsSection.subtitle}
            </p>
          </div>

          <div className="mt-12 grid md:grid-cols-3 gap-6 lg:gap-7">
            {t.testimonialsSection.items.map((item, idx) => (
              <article
                key={item.author}
                data-reveal
                style={{ transitionDelay: `${idx * 80}ms` }}
                className="wm-reveal rounded-2xl bg-[#F8FAFF] border border-[#DCE9FD] p-7 sm:p-8 flex flex-col justify-between gap-6 transition-colors duration-200 hover:border-[#0B56A4]/40"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#0B56A4]">
                    <span className="font-semibold">{item.pole}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#4B5675]">{item.deliverable}</span>
                  </div>
                  <p className="text-sm text-[#050A38] leading-relaxed">
                    {item.quote}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E1EAF8]">
                  <div className="font-display text-sm font-bold text-[#050A38]">
                    {item.author}
                  </div>
                  <div className="mt-0.5 text-xs text-[#4B5675]">
                    {item.role}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* SECTION 7: Minimalist + / - Hairline FAQ Accordion */}
        <section id="faq" className="scroll-mt-24 max-w-3xl mx-auto px-4 sm:px-6 py-16 lg:py-20">
          <div data-reveal className="wm-reveal text-center mb-10">
            <h2
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#050A38]"
              style={{ textWrap: 'balance' }}
            >
              {isEn ? (
                <>
                  Frequently asked <span className="text-[#0B56A4]">Questions</span>
                </>
              ) : (
                <>
                  Questions <span className="text-[#0B56A4]">fréquentes</span>
                </>
              )}
            </h2>
            <p className="mt-2.5 text-sm text-[#4B5675]">
              {t.faqSection.subtitle}
            </p>
          </div>

          <div data-reveal className="wm-reveal divide-y divide-[#E1EAF8] border-y border-[#E1EAF8]">
            {t.faqSection.items.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full py-5 text-left flex items-center justify-between gap-4 cursor-pointer group"
                  >
                    <span className="font-display text-sm sm:text-base font-semibold text-[#050A38] group-hover:text-[#0B56A4] transition-colors">
                      {item.question}
                    </span>
                    <span className="text-[#050A38] shrink-0 transition-transform duration-200 group-hover:scale-110">
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="pb-5 text-sm text-[#4B5675] leading-relaxed wm-fade-up">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* SECTION 9: WEMANTCHE Luminous Sapphire-Indigo Bottom CTA Card with Peeking 3D Envelopes */}
        <section id="contact" className="scroll-mt-24 max-w-6xl mx-auto px-4 sm:px-6 py-8">
          <div
            data-reveal
            className="wm-reveal group/cta relative overflow-hidden rounded-[28px] sm:rounded-[32px] wm-cta-mesh border border-white/65 px-5 sm:px-14 pt-12 pb-14 sm:py-16 md:py-20 text-center"
          >
            {/* Bottom-Left 3D Peeking Paper Envelope */}
            <svg
              aria-hidden="true"
              viewBox="0 0 360 280"
              fill="none"
              className="pointer-events-none select-none absolute -bottom-10 -left-10 sm:-bottom-10 sm:-left-8 md:-bottom-8 md:-left-6 w-36 sm:w-56 md:w-64 lg:w-[300px] h-auto z-10 opacity-30 sm:opacity-100 rotate-[12deg] transition-transform duration-500 ease-out group-hover/cta:rotate-[10deg] group-hover/cta:-translate-y-1.5 drop-shadow-[0_18px_30px_rgba(5,10,56,0.28)]"
            >
              <defs>
                <linearGradient id="wm-env-body-l" x1="20" y1="30" x2="310" y2="250" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="68%" stopColor="#F5F8FF" />
                  <stop offset="100%" stopColor="#E6EEFE" />
                </linearGradient>
                <linearGradient id="wm-env-flap-l" x1="180" y1="18" x2="180" y2="178" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="100%" stopColor="#F2F6FF" />
                </linearGradient>
                <filter id="wm-env-shadow-l" x="-15%" y="-15%" width="130%" height="145%">
                  <feDropShadow dx="0" dy="10" stdDeviation="10" floodColor="#050A38" floodOpacity="0.14" />
                </filter>
              </defs>
              <rect x="16" y="22" width="328" height="236" rx="22" fill="url(#wm-env-body-l)" />
              {/* Lower envelope fold creases */}
              <path d="M22 252 L144 134 L216 134 L338 252 Z" fill="#EDF3FE" opacity="0.88" />
              <path d="M18 40 L144 146 L18 248 Z" fill="#F9FBFF" opacity="0.7" />
              <path d="M342 40 L216 146 L342 248 Z" fill="#EDF3FE" opacity="0.72" />
              {/* Top 3D triangular flap with lifted shadow */}
              <path
                d="M22 36 C22 26 29 22 38 22 H322 C331 22 338 26 338 36 L201 162 C189 173 171 173 159 162 L22 36 Z"
                fill="url(#wm-env-flap-l)"
                filter="url(#wm-env-shadow-l)"
              />
            </svg>

            {/* Bottom-Right 3D Peeking Paper Envelope */}
            <svg
              aria-hidden="true"
              viewBox="0 0 360 280"
              fill="none"
              className="pointer-events-none select-none absolute -bottom-10 -right-10 sm:-bottom-10 sm:-right-8 md:-bottom-8 md:-right-6 w-36 sm:w-56 md:w-64 lg:w-[300px] h-auto z-10 opacity-30 sm:opacity-100 -rotate-[12deg] transition-transform duration-500 ease-out group-hover/cta:-rotate-[10deg] group-hover/cta:-translate-y-1.5 drop-shadow-[0_18px_30px_rgba(5,10,56,0.28)]"
            >
              <defs>
                <linearGradient id="wm-env-body-r" x1="340" y1="30" x2="50" y2="250" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="68%" stopColor="#F5F8FF" />
                  <stop offset="100%" stopColor="#E6EEFE" />
                </linearGradient>
                <linearGradient id="wm-env-flap-r" x1="180" y1="18" x2="180" y2="178" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="100%" stopColor="#F2F6FF" />
                </linearGradient>
                <filter id="wm-env-shadow-r" x="-15%" y="-15%" width="130%" height="145%">
                  <feDropShadow dx="0" dy="10" stdDeviation="10" floodColor="#050A38" floodOpacity="0.14" />
                </filter>
              </defs>
              <rect x="16" y="22" width="328" height="236" rx="22" fill="url(#wm-env-body-r)" />
              <path d="M22 252 L144 134 L216 134 L338 252 Z" fill="#EDF3FE" opacity="0.88" />
              <path d="M18 40 L144 146 L18 248 Z" fill="#EDF3FE" opacity="0.72" />
              <path d="M342 40 L216 146 L342 248 Z" fill="#F9FBFF" opacity="0.7" />
              <path
                d="M22 36 C22 26 29 22 38 22 H322 C331 22 338 26 338 36 L201 162 C189 173 171 173 159 162 L22 36 Z"
                fill="url(#wm-env-flap-r)"
                filter="url(#wm-env-shadow-r)"
              />
            </svg>

            <div className="relative z-20 max-w-xl mx-auto">
              <h2
                className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-white leading-[1.12] drop-shadow-[0_2px_14px_rgba(5,10,56,0.22)]"
                style={{ textWrap: 'balance' }}
              >
                {isEn ? (
                  <>
                    Entrust your next <span className="font-serif italic font-normal">project</span> to WEMANTCHE
                  </>
                ) : (
                  <>
                    Confiez votre prochain{' '}
                    <span className="font-serif italic font-normal">projet</span> à WEMANTCHE
                  </>
                )}
              </h2>
              <p className="mt-3.5 text-sm sm:text-[15px] text-white/90 max-w-md mx-auto leading-relaxed">
                {t.bottomCta.subtitle}
              </p>

              {selectedSubject && !contactDone && (
                <div className="mt-4 text-xs font-semibold text-[#DBEAFE]">
                  {isEn ? 'Selected request:' : 'Demande sélectionnée :'} {selectedSubject}
                </div>
              )}

              <form
                onSubmit={handleContactSubmit}
                className="mt-7 max-w-md mx-auto bg-white/95 backdrop-blur-md rounded-2xl sm:rounded-full p-1.5 flex flex-col sm:flex-row items-stretch sm:items-center gap-1.5 shadow-[0_18px_40px_-10px_rgba(5,10,56,0.42)] border border-white/80"
              >
                <input
                  id="contact-email"
                  type="email"
                  value={contactEmail}
                  onChange={(e) => {
                    setContactEmail(e.target.value);
                    setContactDone(false);
                    setContactError(false);
                  }}
                  placeholder={t.bottomCta.contactPlaceholder}
                  aria-label={t.bottomCta.contactPlaceholder}
                  className="flex-1 min-w-0 h-10 pl-4 pr-2 bg-transparent text-xs sm:text-sm text-[#050A38] placeholder:text-[#6E7996] focus:outline-none"
                />
                <button
                  type="submit"
                  className="h-10 px-5 rounded-xl sm:rounded-full bg-[#050A38] hover:bg-[#0D1A5E] active:scale-[0.98] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 transition-all cursor-pointer shadow-sm"
                >
                  <span>{t.bottomCta.contactButton}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </form>

              {contactError && (
                <p className="mt-3 text-xs font-semibold text-[#FEF08A]">
                  {isEn ? 'Please enter a valid email address.' : 'Veuillez saisir une adresse e-mail valide.'}
                </p>
              )}

              {contactDone && (
                <p className="mt-3 text-xs font-semibold text-[#A7F3D0]">
                  {t.bottomCta.contactSuccess}
                  {selectedSubject ? ` (${selectedSubject})` : ''}
                </p>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-white/90">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#BAE6FD]" />
                  <span>{isEn ? 'Reply within 24h, 7 days a week' : 'Réponse sous 24h, 7j/7'}</span>
                </span>
                <a
                  href={
                    selectedSubject
                      ? `${t.footer.contactWhatsappUrl}?text=${encodeURIComponent(
                          isEn
                            ? `Hello WEMANTCHE, I would like information about: ${selectedSubject}`
                            : `Bonjour WEMANTCHE, je souhaite des informations concernant : ${selectedSubject}`,
                        )}`
                      : t.footer.contactWhatsappUrl
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 underline underline-offset-4 hover:text-[#BAE6FD] transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#BAE6FD]" />
                  <span>WhatsApp {t.footer.contactWhatsapp}</span>
                </a>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-[#A7F3D0]" />
                  <span>{isEn ? 'Free custom quote' : 'Devis gratuit sans engagement'}</span>
                </span>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* SECTION 10: WEMANTCHE Official Brand Wave & Peeking Document Footer */}
      <footer className="bg-white text-white mt-6">
        {/* Smooth Sapphire Blue Wave + Proportional Peeking WEMANTCHE Document */}
        <div className="relative w-full overflow-hidden pt-16 sm:pt-24">
          <svg
            aria-hidden="true"
            viewBox="0 0 1440 220"
            preserveAspectRatio="none"
            className="w-full h-24 sm:h-36 md:h-44 block"
            fill="none"
          >
            <path
              d="M0,120 C240,185 460,165 720,138 C980,110 1210,182 1440,108 L1440,220 L0,220 Z"
              fill="#0B56A4"
            />
          </svg>

          {/* Centered Peeking WEMANTCHE Document Dossier */}
          <svg
            aria-hidden="true"
            viewBox="0 0 320 190"
            className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-56 sm:w-72 md:w-80 h-auto block"
            fill="none"
          >
            {/* Secondary Sheet Behind */}
            <rect
              x="74"
              y="34"
              width="148"
              height="160"
              rx="14"
              transform="rotate(-7 74 34)"
              fill="#EFF6FE"
              stroke="#050A38"
              strokeWidth="5"
              strokeLinejoin="round"
            />

            {/* Main Crisp Document Page */}
            <path
              d="M96 22 H200 L236 58 V192 H96 C88.268 192 82 185.732 82 178 V36 C82 28.268 88.268 22 96 22 Z"
              fill="#FFFFFF"
              stroke="#050A38"
              strokeWidth="5.5"
              strokeLinejoin="round"
            />

            {/* Folded Top-Right Corner */}
            <path
              d="M200 22 V50 C200 54.418 203.582 58 208 58 H236 L200 22 Z"
              fill="#DCEBFF"
              stroke="#050A38"
              strokeWidth="5"
              strokeLinejoin="round"
            />

            {/* Authentic WEMANTCHE M+W Chevron Logo on Document Header */}
            <path
              d="M111 49 L118 39 L124 49 L130 39 L137 49"
              stroke="#0B56A4"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M105 52 L112 62 L118 52 L124 62 L131 52"
              stroke="#050A38"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <rect x="144" y="45" width="44" height="9" rx="4.5" fill="#050A38" />

            {/* Structured Document Content Lines */}
            <rect x="106" y="75" width="104" height="7" rx="3.5" fill="#0B56A4" />
            <rect x="106" y="92" width="90" height="7" rx="3.5" fill="#C7DCFC" />
            <rect x="106" y="109" width="98" height="7" rx="3.5" fill="#C7DCFC" />
            <rect x="106" y="126" width="70" height="7" rx="3.5" fill="#C7DCFC" />

            {/* Verified Emerald Seal Badge */}
            <circle cx="122" cy="156" r="15" fill="#10B981" />
            <path
              d="M115.5 156 L120 160.5 L129 151.5"
              stroke="#FFFFFF"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Animated Sapphire Pen */}
            <g className="wm-pen-write">
              <path
                d="M248 26 L266 44 L214 96 L188 104 L196 78 L248 26 Z"
                fill="#0B56A4"
                stroke="#050A38"
                strokeWidth="4.5"
                strokeLinejoin="round"
              />
              <path d="M234 40 L252 58" stroke="#050A38" strokeWidth="4" />
            </g>
          </svg>
        </div>

        {/* Official WEMANTCHE Sapphire Blue Footer Body */}
        <div className="bg-[#0B56A4] text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-8 sm:pb-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-start">
              {/* Left Column: Navigation */}
              <div className="space-y-3">
                <div className="font-display text-sm font-bold text-white">
                  Navigation
                </div>
                <ul className="space-y-1.5 text-sm font-medium text-white/90">
                  <li>
                    <a href="#agence" className="hover:text-[#BFDBFE] transition-colors">
                      {t.nav.agency}
                    </a>
                  </li>
                  <li>
                    <a href="#services" className="hover:text-[#BFDBFE] transition-colors">
                      {t.nav.services}
                    </a>
                  </li>
                  <li>
                    <a href="#methode" className="hover:text-[#BFDBFE] transition-colors">
                      {t.nav.method}
                    </a>
                  </li>
                  <li>
                    <a
                      href={REDACTION_PLATFORM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-[#BFDBFE] transition-colors"
                    >
                      <span>Wemantche Rédaction</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </li>
                  <li>
                    <a href="#faq" className="hover:text-[#BFDBFE] transition-colors">
                      {t.nav.faq}
                    </a>
                  </li>
                </ul>
              </div>

              {/* Center Column: Say Hi! + Pill Chat CTA */}
              <div className="md:text-center space-y-3">
                <div className="font-display text-sm font-bold text-white">
                  {isEn ? 'Say Hi!' : 'Disons bonjour !'}
                </div>
                <p className="text-sm font-medium text-white/90">
                  {isEn ? 'Interested in working with us?' : 'Un projet de rédaction, CV ou devis ?'}
                </p>
                <div className="pt-1">
                  <a
                    href={t.footer.contactWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#050A38] hover:bg-[#091252] hover:-translate-y-0.5 active:scale-[0.98] text-white text-xs sm:text-sm font-semibold px-7 py-3 shadow-sm transition-all whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>{isEn ? "Let's Chat!" : 'Discutons !'}</span>
                  </a>
                </div>
                <div className="pt-1 text-xs font-medium text-white/85">
                  <a href={`mailto:${t.footer.contactEmail}`} className="hover:underline">
                    {t.footer.contactEmail}
                  </a>
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span>{t.footer.contactWhatsapp}</span>
                </div>
              </div>

              {/* Right Column: Circular Social Icons, Copyright & Location Badge */}
              <div className="md:text-right flex flex-col md:items-end gap-3.5">
                <div className="flex items-center gap-2.5">
                  <a
                    href={t.footer.contactWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp"
                    className="w-10 h-10 rounded-full bg-[#050A38] hover:bg-[#091252] border border-white/20 hover:-translate-y-0.5 text-white flex items-center justify-center transition-all"
                  >
                    <MessageCircle className="w-4 h-4" />
                  </a>
                  <a
                    href={t.footer.contactFacebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={t.footer.contactFacebookLabel}
                    className="w-10 h-10 rounded-full bg-[#050A38] hover:bg-[#091252] border border-white/20 hover:-translate-y-0.5 text-white flex items-center justify-center transition-all font-display font-extrabold text-sm"
                  >
                    f
                  </a>
                  <a
                    href={`mailto:${t.footer.contactEmail}`}
                    aria-label={t.footer.contactEmail}
                    className="w-10 h-10 rounded-full bg-[#050A38] hover:bg-[#091252] border border-white/20 hover:-translate-y-0.5 text-white flex items-center justify-center transition-all"
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                  <a
                    href={REDACTION_PLATFORM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Wemantche Rédaction"
                    className="w-10 h-10 rounded-full bg-[#050A38] hover:bg-[#091252] border border-white/20 hover:-translate-y-0.5 text-white flex items-center justify-center transition-all"
                  >
                    <Globe className="w-4 h-4" />
                  </a>
                </div>

                <div className="text-xs sm:text-sm font-bold text-white">
                  {t.footer.copyright}
                </div>

                <div className="flex flex-wrap items-center md:justify-end gap-2">
                  <span className="inline-flex items-center gap-1.5 border border-white/45 rounded-md px-3 py-1.5 text-xs font-semibold text-white">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{t.footer.contactAddress}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setLocale(locale === 'fr' ? 'en' : 'fr')}
                    className="border border-white/45 hover:bg-white hover:text-[#050A38] rounded-md px-2.5 py-1.5 text-xs font-bold text-white transition-colors cursor-pointer"
                  >
                    {locale === 'fr' ? 'FR / EN' : 'EN / FR'}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Giant Full-Width Edge-to-Edge WEMANTCHE Brand Wordmark */}
          <div className="max-w-7xl mx-auto px-2 sm:px-4 pt-2 pb-4 sm:pb-6 overflow-hidden">
            <div
              aria-hidden="true"
              className="font-display font-black uppercase tracking-[-0.04em] text-white text-center leading-[0.84] select-none w-full"
              style={{ fontSize: 'clamp(3.1rem, 14.5vw, 12.2rem)' }}
            >
              WEMANTCHE
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
