import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Check,
  ChevronDown,
  Clock,
  Compass,
  FileText,
  Globe,
  LayoutGrid,
  List,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Minus,
  MoreVertical,
  PenTool,
  Play,
  Plus,
  Receipt,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import wemantcheWriterBlue from '../assets/images/wemantche_writer_blue_1797331339480.jpg';
import editorialCareerSpecialist from '../assets/images/editorial_career_specialist_1797329791988.jpg';
import wemantcheDevisEmerald from '../assets/images/wemantche_devis_emerald_1797423911244.jpg';

type PoleId = 'redaction' | 'cv' | 'devis';
type PackageId = 'redaction' | 'cv' | 'devis';

const REDACTION_PLATFORM_URL = 'https://redaction.wemantche.com/';

export function LandingPage() {
  const { t, locale, setLocale } = useI18n();
  const isEn = locale === 'en';

  const [activePoleId, setActivePoleId] = useState<PoleId>('cv');
  const [activePackId, setActivePackId] = useState<PackageId>('redaction');
  const [activeSignPole, setActiveSignPole] = useState<PoleId>('redaction');
  const [agenceViewMode, setAgenceViewMode] = useState<'grid' | 'list'>('grid');
  const [agenceBillingFilter, setAgenceBillingFilter] = useState<'all' | 'fixed' | 'credits'>('all');
  const [agenceSearch, setAgenceSearch] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(1);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [heroEmail, setHeroEmail] = useState('');
  const [heroDone, setHeroDone] = useState(false);
  const [heroError, setHeroError] = useState(false);

  const [contactEmail, setContactEmail] = useState('');
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);
  const [contactDone, setContactDone] = useState(false);
  const [contactError, setContactError] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Image fallback state (Zero-Broken-Image Policy)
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

  const handleHeroSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = heroEmail.trim();
    if (!cleaned || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setHeroError(true);
      setHeroDone(false);
      return;
    }
    setHeroError(false);
    setHeroDone(true);
    setContactEmail(cleaned);
    setHeroEmail('');
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = contactEmail.trim();
    if (!cleaned || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setContactError(true);
      setContactDone(false);
      return;
    }
    setContactError(false);
    setContactDone(true);
    setContactEmail('');
  };

  const poles: Array<{
    id: PoleId;
    tabLabel: string;
    name: string;
    subtitle: string;
    metric: string;
    cta: string;
    href?: string;
    icon: typeof FileText;
  }> = [
    {
      id: 'redaction',
      tabLabel: 'Wemantche Rédaction',
      name: 'Wemantche Rédaction',
      subtitle: isEn
        ? 'Publish-ready web pages, school papers, long-form articles, and formal letters at upfront fixed prices.'
        : 'Rédaction d’articles, exposés scolaires, textes web et courriers officiels avec tarifs à prix fixe.',
      metric: isEn ? 'Fixed prices · 24h–48h' : 'Tarifs à prix fixe · 24h–48h',
      cta: isEn ? 'Open platform' : 'Accéder au pôle',
      href: REDACTION_PLATFORM_URL,
      icon: FileText,
    },
    {
      id: 'cv',
      tabLabel: 'Wemantche CV',
      name: 'Wemantche CV',
      subtitle: isEn
        ? 'ATS-compliant executive resumes, tailored cover letters, and LinkedIn positioning—buy credits and use them on each task.'
        : 'CV modernes compatibles ATS, lettres de motivation et profils LinkedIn : achetez vos crédits selon vos tâches.',
      metric: isEn ? 'Task credits · PDF & Word' : 'Achat de crédits · PDF & Word',
      cta: isEn ? 'Buy CV credits' : 'Acheter des crédits CV',
      icon: Briefcase,
    },
    {
      id: 'devis',
      tabLabel: 'Wemantche Devis',
      name: 'Wemantche Devis',
      subtitle: isEn
        ? 'Itemized FCFA/EUR commercial quotes, structured proforma invoices, and B2B offers funded with task credits.'
        : 'Montage de devis chiffrés, factures proformas et offres B2B financés par achat de crédits à la tâche.',
      metric: isEn ? 'Task credits · Sign-ready' : 'Achat de crédits · Prêt à signer',
      cta: isEn ? 'Buy Quote credits' : 'Acheter des crédits Devis',
      icon: Receipt,
    },
  ];

  const packages: Record<
    PackageId,
    {
      id: PackageId;
      shortLabel: string;
      title: string;
      division: string;
      badgeModel: string;
      sla: string;
      deliverables: string;
      revisions: string;
      ctaLabel: string;
      href?: string;
    }
  > = {
    redaction: {
      id: 'redaction',
      shortLabel: isEn ? 'Rédaction · Fixed' : 'Rédaction · Prix fixe',
      title: isEn ? 'Fixed-Price Copywriting & Academic Formulas' : 'Formules Rédaction à Prix Fixe',
      division: 'Wemantche Rédaction · redaction.wemantche.com',
      badgeModel: isEn ? 'Fixed price' : 'Prix fixes',
      sla: isEn ? 'Set rate per document · 24h–48h' : 'Tarif fixé à l’avance · 24h–48h',
      deliverables: isEn
        ? 'Transparent fixed rates for school papers, web articles, speeches, and corporate docs.'
        : 'Tarifs fixes connus dès la commande pour exposés scolaires, articles web, discours et courriers pro.',
      revisions: isEn
        ? 'Senior editorial review · HD PDF & editable Word included'
        : 'Relecture orthotypographique senior · PDF HD & Word inclus',
      ctaLabel: isEn ? 'Order on Wemantche Rédaction' : 'Commander sur Wemantche Rédaction',
      href: REDACTION_PLATFORM_URL,
    },
    cv: {
      id: 'cv',
      shortLabel: isEn ? 'CV · Credits' : 'Wemantche CV · Crédits',
      title: isEn ? 'Task Credits for ATS Resumes & Career' : 'Achat de Crédits — Wemantche CV',
      division: 'Wemantche CV',
      badgeModel: isEn ? 'Task credits' : 'Système à crédits',
      sla: isEn ? 'Buy once, spend per task · 24h–48h' : 'Crédits à la tâche · 24h–48h',
      deliverables: isEn
        ? 'Purchase credits and spend them on demand for ATS resumes, cover letters, and LinkedIn updates.'
        : 'Achetez des crédits puis utilisez-les selon vos besoins : CV ATS, lettre de motivation et LinkedIn.',
      revisions: isEn
        ? 'Delivered in PDF HD & Word (.docx) with refinement rounds included'
        : 'Livraison PDF HD & Word (.docx) avec retouches incluses sur chaque tâche',
      ctaLabel: isEn ? 'Buy Wemantche CV credits' : 'Acheter des crédits Wemantche CV',
    },
    devis: {
      id: 'devis',
      shortLabel: isEn ? 'Devis · Credits' : 'Wemantche Devis · Crédits',
      title: isEn ? 'Task Credits for Quotes & Proformas' : 'Achat de Crédits — Wemantche Devis',
      division: 'Wemantche Devis',
      badgeModel: isEn ? 'Task credits' : 'Système à crédits',
      sla: isEn ? 'Buy once, spend per task · 24h' : 'Crédits à la tâche · 24h',
      deliverables: isEn
        ? 'Buy task credits and generate itemized commercial quotes, proformas, and B2B tenders whenever needed.'
        : 'Achetez des crédits à utiliser librement pour chaque tâche : devis chiffré, proforma et offre B2B.',
      revisions: isEn
        ? 'Sign-ready FCFA/EUR layout in PDF & Word with priority review'
        : 'Mise en page FCFA/EUR prête à signer (PDF & Word) avec relecture dédiée',
      ctaLabel: isEn ? 'Buy Wemantche Devis credits' : 'Acheter des crédits Wemantche Devis',
    },
  };

  const activePack = packages[activePackId];

  const trustMarkers = [
    { label: 'Wemantche Rédaction', icon: FileText },
    { label: 'Wemantche CV', icon: Briefcase },
    { label: 'Wemantche Devis', icon: Receipt },
    { label: 'Cotonou · Bénin', icon: MapPin },
    { label: 'Abidjan · Dakar', icon: Globe },
    { label: 'Livraison 24h–48h', icon: Clock },
  ];

  return (
    <div className="min-h-screen bg-white text-[#050A38]">
      {/* Strict 3-Zone Floating Glass Header */}
      <header className="fixed top-4 sm:top-5 inset-x-0 z-50 px-5 sm:px-8 pointer-events-none">
        <div
          className={`max-w-6xl mx-auto pointer-events-auto h-14 pl-4 pr-2 sm:pl-5 sm:pr-2.5 rounded-full flex items-center justify-between gap-6 transition-[background-color,border-color,box-shadow] duration-200 ${
            isScrolled
              ? 'bg-white/95 backdrop-blur-xl border border-[#DCE9FD] shadow-[0_14px_34px_-10px_rgba(5,10,56,0.16)]'
              : 'bg-white/92 backdrop-blur-xl border border-white/75 shadow-[0_12px_30px_-10px_rgba(5,10,56,0.22)]'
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
            <a href="#services" className="hover:text-[#0B56A4] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0">
              {t.nav.services}
            </a>
            <a href="#agence" className="hover:text-[#0B56A4] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0">
              {t.nav.offers}
            </a>
            <a href="#methode" className="hover:text-[#0B56A4] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0">
              {t.nav.method}
            </a>
            <a href="#faq" className="hover:text-[#0B56A4] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0">
              {t.nav.faq}
            </a>
          </nav>

          {/* Zone 3: Primary action button + mobile toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollToContact()}
              className="hidden md:inline-flex h-10 px-5 rounded-full bg-[#050A38] hover:bg-[#0B56A4] hover:-translate-y-0.5 active:scale-[0.98] text-white text-xs font-semibold items-center gap-1.5 transition-all whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{t.nav.discoverServices}</span>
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
          <div className="md:hidden mt-2 max-w-6xl mx-auto pointer-events-auto rounded-2xl bg-white/95 backdrop-blur-xl border border-[#DCE9FD] shadow-[0_18px_40px_-12px_rgba(5,10,56,0.22)] p-4 space-y-3 text-sm wm-fade-up">
            <nav className="flex flex-col gap-1 font-medium text-[#050A38]">
              <a href="#services" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-xl hover:bg-[#F5F9FF] transition-colors">
                {t.nav.services}
              </a>
              <a href="#agence" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-xl hover:bg-[#F5F9FF] transition-colors">
                {t.nav.offers}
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
        {/* SECTION 1: Framed Pure Sapphire Blue Hero + Triptych UI Preview */}
        <section id="top" className="px-3 sm:px-5 pt-3 sm:pt-4">
          <div className="max-w-7xl mx-auto relative overflow-hidden rounded-[28px] sm:rounded-[36px] wm-luminous-canvas text-white border border-[#DBEAFE] pt-24 sm:pt-28 pb-0 shadow-[0_30px_70px_-24px_rgba(5,10,56,0.42)]">
            {/* Subtle Architectural Translucent Slabs in Background */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -left-16 w-96 h-96 rounded-[48px] rotate-12 bg-white/[0.08] border border-white/15"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-12 -right-20 w-[420px] h-[420px] rounded-[56px] -rotate-12 bg-white/[0.07] border border-white/15"
            />

            <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
              <div className="text-xs sm:text-[13px] font-medium text-white/90 tracking-wide wm-fade-up">
                Wemantche Rédaction · Wemantche CV · Wemantche Devis
              </div>

              <h1
                className="mt-4 font-display font-bold tracking-tight text-white leading-[1.08] wm-fade-up"
                style={{ fontSize: 'clamp(2.15rem, 4.7vw, 3.65rem)', textWrap: 'balance' }}
              >
                {isEn ? (
                  <>
                    Copy that persuades, resumes &amp; quotes{' '}
                    <span className="inline-flex items-center gap-2 align-baseline">
                      with
                      <span
                        aria-hidden="true"
                        className="inline-flex w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white p-1.5 items-center justify-center shadow-md translate-y-0.5 sm:translate-y-1"
                      >
                        <img
                          src="/assets/wemantche-logo.png"
                          alt=""
                          width={24}
                          height={24}
                          decoding="async"
                          className="w-full h-full object-contain"
                        />
                      </span>
                      WEMANTCHE
                    </span>
                  </>
                ) : (
                  <>
                    Des écrits qui convainquent, des CV &amp; devis signés{' '}
                    <span className="inline-flex items-center gap-2 align-baseline">
                      avec
                      <span
                        aria-hidden="true"
                        className="inline-flex w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white p-1.5 items-center justify-center shadow-md translate-y-0.5 sm:translate-y-1"
                      >
                        <img
                          src="/assets/wemantche-logo.png"
                          alt=""
                          width={24}
                          height={24}
                          decoding="async"
                          className="w-full h-full object-contain"
                        />
                      </span>
                      WEMANTCHE
                    </span>
                  </>
                )}
              </h1>

              {/* Frosted Glass Hero Email Form */}
              <form
                onSubmit={handleHeroSubmit}
                className="mt-7 max-w-md mx-auto bg-white/25 backdrop-blur-md border border-white/55 rounded-full p-1.5 flex items-center gap-2 shadow-[0_18px_40px_-12px_rgba(5,10,56,0.3)] wm-fade-up-delay"
              >
                <input
                  type="email"
                  value={heroEmail}
                  onChange={(e) => {
                    setHeroEmail(e.target.value);
                    setHeroError(false);
                    setHeroDone(false);
                  }}
                  placeholder={t.bottomCta.contactPlaceholder}
                  aria-label={t.bottomCta.contactPlaceholder}
                  className="flex-1 min-w-0 h-10 pl-4 pr-2 bg-transparent text-xs sm:text-sm text-white placeholder:text-white/80 focus:outline-none"
                />
                <button
                  type="submit"
                  className="h-10 px-4 sm:px-5 rounded-full bg-[#050A38] hover:bg-[#0D1A5E] active:scale-[0.98] text-white text-xs font-semibold inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-all cursor-pointer"
                >
                  <span className="w-4 h-4 rounded-full bg-white/15 inline-flex items-center justify-center">
                    <Play className="w-2.5 h-2.5 fill-white text-white ml-0.5" />
                  </span>
                  <span>{t.hero.primaryCta}</span>
                </button>
              </form>

              {heroError && (
                <p className="mt-2.5 text-xs font-semibold text-[#FEF08A]">
                  {isEn ? 'Please enter a valid email address.' : 'Veuillez saisir une adresse e-mail valide.'}
                </p>
              )}
              {heroDone && (
                <p className="mt-2.5 text-xs font-semibold text-[#A7F3D0]">
                  {t.bottomCta.contactSuccess}
                </p>
              )}
            </div>

            {/* Bottom 3-Card Dashboard Triptych Anchored Inside Hero */}
            <div className="relative z-10 max-w-5xl mx-auto mt-10 sm:mt-14 px-3 sm:px-8 grid md:grid-cols-12 gap-4 items-end wm-fade-up-delay-2">
              {/* Left Card: Wemantche Rédaction (Fixed Prices) */}
              <div className="hidden md:block md:col-span-4 rounded-t-[22px] bg-white/95 backdrop-blur-md text-[#050A38] p-5 border border-b-0 border-white shadow-[0_20px_48px_-14px_rgba(5,10,56,0.28)] space-y-4">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#EBF1FA]">
                  <div className="flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-full bg-[#0B56A4] text-white flex items-center justify-center">
                      <FileText className="w-4 h-4" />
                    </span>
                    <div>
                      <div className="text-xs font-bold text-[#050A38]">Wemantche Rédaction</div>
                      <div className="text-[11px] text-[#4B5675]">redaction.wemantche.com</div>
                    </div>
                  </div>
                  <span className="text-[11px] font-semibold text-[#0B56A4]">24h–48h</span>
                </div>
                <div className="flex items-end justify-between gap-2">
                  <div>
                    <div className="text-[11px] text-[#6E7996]">
                      {isEn ? 'Clear fixed-rate formulas' : 'Formules à tarif connu d’avance'}
                    </div>
                    <div className="font-display text-lg font-bold text-[#050A38]">
                      {isEn ? 'Papers, Web & Letters' : 'Exposés, Textes & Courriers'}
                    </div>
                  </div>
                  <div className="font-display text-base font-extrabold text-[#0B56A4] whitespace-nowrap">
                    {isEn ? 'Fixed price' : 'Prix fixes'}
                  </div>
                </div>
                <div className="flex items-center gap-4 text-[11px] font-medium text-[#4B5675] pt-1">
                  <span>{isEn ? 'No hidden fees' : 'Tarif fixe garanti'}</span>
                  <span aria-hidden="true">·</span>
                  <span>{isEn ? 'Senior review' : 'Relecture senior'}</span>
                </div>
              </div>

              {/* Center Elevated Focus Card: Wemantche Devis (Credit-based) */}
              <div className="md:col-span-4 rounded-t-[24px] bg-white text-[#050A38] p-5 sm:p-6 border border-b-0 border-white shadow-[0_28px_64px_-12px_rgba(5,10,56,0.34)] space-y-4">
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-full bg-[#050A38] text-white flex items-center justify-center shrink-0">
                    <Receipt className="w-4 h-4" />
                  </span>
                  <div>
                    <div className="text-xs font-bold text-[#050A38]">Wemantche Devis</div>
                    <div className="text-[11px] text-[#4B5675]">
                      {isEn ? 'Proforma & Commercial Offer' : 'Proforma & Offre B2B'}
                    </div>
                  </div>
                </div>
                <div>
                  <div className="font-display text-2xl sm:text-[1.55rem] font-extrabold text-[#050A38]">
                    {isEn ? 'Task Credits' : 'Achat de crédits'}
                  </div>
                  <div className="text-[11px] text-[#059669] font-semibold mt-0.5">
                    {isEn ? 'Spend credits per quote · Sign-ready 24h' : 'Utilisez vos crédits par tâche · Livré 24h'}
                  </div>
                </div>
                <div className="rounded-2xl bg-gradient-to-br from-[#F4F8FF] to-[#DBEAFE] border border-[#CFE1FD] p-4 space-y-5">
                  <div className="flex items-center justify-between">
                    <span className="w-7 h-7 rounded-lg bg-white p-1 border border-[#DCE9FD] flex items-center justify-center shadow-xs">
                      <img
                        src="/assets/wemantche-logo.png"
                        alt="WEMANTCHE"
                        width={20}
                        height={20}
                        decoding="async"
                        className="w-full h-full object-contain"
                      />
                    </span>
                    <span className="text-[11px] font-semibold text-[#0B56A4]">
                      {isEn ? 'Pay per task' : 'À la tâche'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] font-medium text-[#4B5675]">
                    <span>{isEn ? 'Quotes, proformas & decks' : 'Devis, proformas & B2B'}</span>
                    <span className="font-bold text-[#050A38]">PDF &amp; Word</span>
                  </div>
                </div>
              </div>

              {/* Right Card: Wemantche CV (Credit-based) */}
              <div className="hidden md:block md:col-span-4 rounded-t-[22px] bg-white/95 backdrop-blur-md text-[#050A38] p-5 border border-b-0 border-white shadow-[0_20px_48px_-14px_rgba(5,10,56,0.28)] space-y-4">
                <div className="flex items-center gap-3 pb-3 border-b border-[#EBF1FA]">
                  {!careerImgFailed ? (
                    <img
                      src={editorialCareerSpecialist}
                      alt="Wemantche CV"
                      width={36}
                      height={36}
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() => setCareerImgFailed(true)}
                      className="w-9 h-9 rounded-full object-cover border border-[#DCE9FD] shrink-0"
                    />
                  ) : (
                    <span className="w-9 h-9 rounded-full bg-[#4F46E5] text-white flex items-center justify-center shrink-0">
                      <Briefcase className="w-4 h-4" />
                    </span>
                  )}
                  <div>
                    <div className="text-xs font-bold text-[#050A38]">Wemantche CV</div>
                    <div className="text-[11px] text-[#4B5675]">
                      {isEn ? 'ATS Resume + Cover Letter' : 'CV ATS + Lettre ciblée'}
                    </div>
                  </div>
                </div>
                <div className="font-display text-2xl font-extrabold text-[#050A38]">
                  {isEn ? 'Task Credits' : 'Achat de crédits'}
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="rounded-xl bg-[#F4F7FC] p-2.5 text-[11px]">
                    <div className="text-[#6E7996]">{isEn ? 'Usage' : 'Mode'}</div>
                    <div className="font-bold text-[#050A38] mt-0.5">
                      {isEn ? 'Per task' : 'Selon vos tâches'}
                    </div>
                  </div>
                  <div className="rounded-xl bg-[#EEF2FF] p-2.5 text-[11px]">
                    <div className="text-[#4F46E5]">{isEn ? 'Formats' : 'Livrables'}</div>
                    <div className="font-bold text-[#050A38] mt-0.5">PDF &amp; Word</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: Trust & Regional Footprint Strip */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16 text-center">
          <h2
            className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#050A38]"
            style={{ textWrap: 'balance' }}
          >
            {isEn ? (
              <>
                Trusted by more than <span className="text-[#0B56A4]">+1,200 clients</span>
              </>
            ) : (
              <>
                Adopté par plus de <span className="text-[#0B56A4]">+1 200 clients</span> au Bénin &amp; en Afrique
              </>
            )}
          </h2>

          <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
            {trustMarkers.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="rounded-xl bg-white border border-[#E5EEFB] shadow-[0_8px_20px_-10px_rgba(11,86,164,0.14)] px-3.5 py-3 flex items-center justify-center gap-2 text-xs font-semibold text-[#050A38]"
                >
                  <Icon className="w-3.5 h-3.5 text-[#0B56A4] shrink-0" />
                  <span className="truncate">{item.label}</span>
                </div>
              );
            })}
          </div>
        </section>

        {/* SECTION 3: Interactive 3-Pole Segmented Spotlight (Wemantche Rédaction / CV / Devis) */}
        <section
          id="services"
          className="scroll-mt-24 relative overflow-hidden wm-arch-grid border-y border-[#EBF1FA] py-16 lg:py-24"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div data-reveal className="wm-reveal text-center max-w-2xl mx-auto">
              <div className="text-xs font-semibold text-[#0B56A4]">
                {isEn ? '3 specialized divisions' : 'Trois pôles experts WEMANTCHE'}
              </div>
              <h2
                className="mt-2 font-display text-3xl sm:text-4xl lg:text-[2.55rem] font-bold tracking-tight text-[#050A38] leading-[1.14]"
                style={{ textWrap: 'balance' }}
              >
                {isEn ? (
                  <>
                    Dedicated teams for <span className="text-[#0B56A4]">every deliverable</span>
                  </>
                ) : (
                  <>
                    Des pôles dédiés et <span className="text-[#0B56A4]">efficaces</span> pour tous vos documents
                  </>
                )}
              </h2>

              {/* Functional Segmented Tab Selector */}
              <div
                role="tablist"
                aria-label={isEn ? 'WEMANTCHE divisions' : 'Pôles WEMANTCHE'}
                className="mt-7 inline-flex flex-wrap items-center justify-center gap-1 p-1.5 rounded-xl bg-white border border-[#DCE9FD] shadow-sm"
              >
                {poles.map((pole) => {
                  const Icon = pole.icon;
                  const active = activePoleId === pole.id;
                  return (
                    <button
                      key={pole.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActivePoleId(pole.id)}
                      className={`h-9 px-3.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-[#050A38] text-white shadow-xs'
                          : 'text-[#4B5675] hover:text-[#050A38] hover:bg-[#F5F9FF]'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{pole.tabLabel}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3-Card Focus Showcase */}
            <div className="mt-10 grid md:grid-cols-3 gap-6 items-stretch">
              {poles.map((pole) => {
                const Icon = pole.icon;
                const active = activePoleId === pole.id;

                return (
                  <article
                    key={pole.id}
                    onClick={() => setActivePoleId(pole.id)}
                    className={`group rounded-[24px] p-7 flex flex-col justify-between transition-all duration-300 cursor-pointer ${
                      active
                        ? 'wm-luminous-card text-white border border-white/50 shadow-[0_30px_64px_-18px_rgba(11,86,164,0.45)] md:-translate-y-2'
                        : 'bg-white/95 text-[#050A38] border border-[#DCE9FD] shadow-[0_12px_32px_-14px_rgba(5,10,56,0.08)] hover:border-[#A9C9FA]'
                    }`}
                  >
                    <div>
                      <div
                        className={`w-11 h-11 rounded-2xl flex items-center justify-center transition-transform duration-300 group-hover:scale-105 ${
                          active ? 'bg-white text-[#0B56A4] shadow-md' : 'bg-[#0B56A4] text-white'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>

                      <h3
                        className={`mt-6 font-display text-xl sm:text-2xl font-bold tracking-tight ${
                          active ? 'text-white' : 'text-[#050A38]'
                        }`}
                      >
                        {pole.name}
                      </h3>

                      <p
                        className={`mt-2.5 text-xs sm:text-sm leading-relaxed ${
                          active ? 'text-white/90' : 'text-[#4B5675]'
                        }`}
                      >
                        {pole.subtitle}
                      </p>
                    </div>

                    <div
                      className={`mt-8 pt-4 border-t flex items-center justify-between gap-3 ${
                        active ? 'border-white/25' : 'border-[#EBF1FA]'
                      }`}
                    >
                      <span
                        className={`text-xs font-semibold ${
                          active ? 'text-white/95' : 'text-[#4B5675]'
                        }`}
                      >
                        {pole.metric}
                      </span>

                      {pole.href ? (
                        <a
                          href={pole.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className={`h-9 px-3.5 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 transition-all whitespace-nowrap shrink-0 ${
                            active
                              ? 'bg-[#050A38] hover:bg-[#0D1A5E] text-white'
                              : 'bg-[#F4F7FC] hover:bg-[#050A38] hover:text-white text-[#050A38]'
                          }`}
                        >
                          <span>{pole.cta}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            scrollToContact(pole.name);
                          }}
                          className={`h-9 px-3.5 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                            active
                              ? 'bg-[#050A38] hover:bg-[#0D1A5E] text-white'
                              : 'bg-[#F4F7FC] hover:bg-[#050A38] hover:text-white text-[#050A38]'
                          }`}
                        >
                          <span>{pole.cta}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 4: Interactive Folder-Wallet Formulas Showcase (#agence) */}
        <section id="agence" className="scroll-mt-24 px-3 sm:px-5 py-14 lg:py-20">
          {(() => {
            const folderCards: Array<{
              id: PackageId;
              billingType: 'fixed' | 'credits';
              title: string;
              subtitle: string;
              footerLabel: string;
              priceBadge: string;
              folderBg: string;
              folderBorder: string;
              accentText: string;
              imageSrc: string;
              imgFailed: boolean;
              onImgError: () => void;
              fallbackIcon: typeof FileText;
              ctaHref?: string;
              slips: Array<{ name: string; tag: string; widthClass: string }>;
            }> = [
              {
                id: 'redaction',
                billingType: 'fixed',
                title: 'Wemantche Rédaction',
                subtitle: isEn
                  ? 'Human writers deliver school papers, web copy & letters at upfront fixed prices.'
                  : 'Rédigé par de vrais humains à prix fixe pour exposés, articles web et courriers.',
                footerLabel: isEn ? '3 core human tasks · 24–48h' : '3 tâches humaines · 24–48h',
                priceBadge: isEn ? 'Fixed price' : 'Prix fixe',
                folderBg: 'bg-[#1D4ED8]',
                folderBorder: 'border-[#3B82F6]',
                accentText: 'text-[#1D4ED8]',
                imageSrc: wemantcheWriterBlue,
                imgFailed: writerImgFailed,
                onImgError: () => setWriterImgFailed(true),
                fallbackIcon: FileText,
                ctaHref: REDACTION_PLATFORM_URL,
                slips: [
                  {
                    name: isEn ? 'School Paper' : 'Exposé scolaire',
                    tag: isEn ? 'Fixed · 24h' : 'Prix fixe · 24h',
                    widthClass: 'w-[86%]',
                  },
                  {
                    name: isEn ? 'Web & SEO Copy' : 'Article Web & SEO',
                    tag: isEn ? 'Fixed · 48h' : 'Prix fixe · 48h',
                    widthClass: 'w-[93%]',
                  },
                  {
                    name: isEn ? 'Business Report' : 'Rapport & Courrier pro',
                    tag: isEn ? 'Fixed · 48h' : 'Prix fixe · 48h',
                    widthClass: 'w-full',
                  },
                ],
              },
              {
                id: 'cv',
                billingType: 'credits',
                title: 'Wemantche CV',
                subtitle: isEn
                  ? 'Buy task credits and build your ATS resume directly on site with your own details.'
                  : 'Achetez des crédits par tâche, générez votre CV ATS sur site avec vos données.',
                footerLabel: isEn ? 'Instant on-site PDF & Word' : 'Livré sur site · PDF & Word',
                priceBadge: isEn ? 'Task credits' : 'Par crédits',
                folderBg: 'bg-[#0EA5E9]',
                folderBorder: 'border-[#38BDF8]',
                accentText: 'text-[#0284C7]',
                imageSrc: editorialCareerSpecialist,
                imgFailed: careerImgFailed,
                onImgError: () => setCareerImgFailed(true),
                fallbackIcon: Briefcase,
                slips: [
                  {
                    name: isEn ? 'Modern ATS Resume' : 'CV Moderne ATS',
                    tag: isEn ? '1 credit · Direct' : '1 crédit · Direct',
                    widthClass: 'w-[86%]',
                  },
                  {
                    name: isEn ? 'Cover Letter' : 'Lettre de motivation',
                    tag: isEn ? '1 credit · Direct' : '1 crédit · Direct',
                    widthClass: 'w-[93%]',
                  },
                  {
                    name: isEn ? 'LinkedIn Profile' : 'Profil LinkedIn',
                    tag: isEn ? '1 credit · Direct' : '1 crédit · Direct',
                    widthClass: 'w-full',
                  },
                ],
              },
              {
                id: 'devis',
                billingType: 'credits',
                title: 'Wemantche Devis',
                subtitle: isEn
                  ? 'Purchase credits per task to compile clean client quotes directly on site.'
                  : 'Achetez des crédits par tâche et éditez votre devis client directement sur site.',
                footerLabel: isEn ? 'Ready to sign immediately' : 'Prêt à signer · Immédiat',
                priceBadge: isEn ? 'Task credits' : 'Par crédits',
                folderBg: 'bg-[#059669]',
                folderBorder: 'border-[#10B981]',
                accentText: 'text-[#059669]',
                imageSrc: wemantcheDevisEmerald,
                imgFailed: devisImgFailed,
                onImgError: () => setDevisImgFailed(true),
                fallbackIcon: Receipt,
                slips: [
                  {
                    name: isEn ? 'Commercial Quote' : 'Devis Chiffré FCFA/EUR',
                    tag: isEn ? '1 credit · Direct' : '1 crédit · Direct',
                    widthClass: 'w-[86%]',
                  },
                  {
                    name: isEn ? 'Proforma Invoice' : 'Facture Proforma',
                    tag: isEn ? '1 credit · Direct' : '1 crédit · Direct',
                    widthClass: 'w-[93%]',
                  },
                  {
                    name: isEn ? 'B2B Proposal' : 'Offre Commerciale B2B',
                    tag: isEn ? '1 credit · Direct' : '1 crédit · Direct',
                    widthClass: 'w-full',
                  },
                ],
              },
            ];

            const normalizedQuery = agenceSearch.trim().toLowerCase();
            const filteredFolders = folderCards.filter((card) => {
              const matchesBilling =
                agenceBillingFilter === 'all' || card.billingType === agenceBillingFilter;
              if (!matchesBilling) return false;
              if (!normalizedQuery) return true;
              return (
                card.title.toLowerCase().includes(normalizedQuery) ||
                card.subtitle.toLowerCase().includes(normalizedQuery) ||
                card.priceBadge.toLowerCase().includes(normalizedQuery) ||
                card.slips.some((s) => s.name.toLowerCase().includes(normalizedQuery))
              );
            });

            const triggerActivePackAction = () => {
              if (activePack.href) {
                window.open(activePack.href, '_blank', 'noopener,noreferrer');
                return;
              }
              scrollToContact(activePack.title);
            };

            return (
              <div
                data-reveal
                className="wm-reveal max-w-6xl mx-auto rounded-[28px] sm:rounded-[36px] bg-gradient-to-br from-[#EDF5FF] via-[#F8FBFF] to-[#E6F2FF] p-3 sm:p-5 border border-[#DCE9FD] shadow-[0_30px_80px_-28px_rgba(11,86,164,0.22)]"
              >
                {/* Inner Crisp White App Frame */}
                <div className="rounded-[24px] sm:rounded-[30px] bg-white border border-[#E5EEFA] overflow-hidden shadow-[0_12px_36px_-18px_rgba(5,10,56,0.12)]">
                  {/* Top Bar Inside App Shell */}
                  <div className="px-5 sm:px-8 pt-6 pb-2 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2.5">
                      <span className="w-7 h-7 rounded-full bg-[#F4F8FF] border border-[#DCE9FD] p-1 flex items-center justify-center shrink-0">
                        <img
                          src="/assets/wemantche-logo.png"
                          alt="WEMANTCHE"
                          width={20}
                          height={20}
                          decoding="async"
                          className="w-full h-full object-contain"
                        />
                      </span>
                      <span className="font-display font-bold text-sm text-[#050A38]">
                        WEMANTCHE
                      </span>
                    </div>

                    {/* Grid / List View Switcher */}
                    <div className="inline-flex items-center p-1 rounded-full bg-[#F4F7FC] border border-[#E2ECFD]">
                      <button
                        type="button"
                        onClick={() => setAgenceViewMode('grid')}
                        aria-label={isEn ? 'Folder card view' : 'Vue dossiers'}
                        aria-pressed={agenceViewMode === 'grid'}
                        className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                          agenceViewMode === 'grid'
                            ? 'bg-[#050A38] text-white shadow-xs'
                            : 'text-[#4A5E7A] hover:text-[#050A38]'
                        }`}
                      >
                        <LayoutGrid className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setAgenceViewMode('list')}
                        aria-label={isEn ? 'Compact list view' : 'Vue liste'}
                        aria-pressed={agenceViewMode === 'list'}
                        className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                          agenceViewMode === 'list'
                            ? 'bg-[#050A38] text-white shadow-xs'
                            : 'text-[#4A5E7A] hover:text-[#050A38]'
                        }`}
                      >
                        <List className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Centered Section Title & Subtitle */}
                  <div className="px-5 sm:px-8 pt-2 pb-5 text-center max-w-2xl mx-auto">
                    <h2
                      className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#050A38]"
                      style={{ textWrap: 'balance' }}
                    >
                      {isEn ? 'Our Formulas' : 'Nos Formules'}
                    </h2>
                    <p className="mt-2 text-xs sm:text-sm text-[#4B5675]">
                      {isEn
                        ? 'Fixed rates for human Copywriting · Task credits generated live on site for CV & Quotes'
                        : 'Prix fixes pour la Rédaction humaine · Crédits à la tâche générés sur site pour CV & Devis'}
                    </p>
                  </div>

                  {/* Toolbar Row: Billing Filter + Search Input + Pole Switch */}
                  <div className="px-5 sm:px-8 pb-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                    {/* Left Billing Filter Cycle Button */}
                    <button
                      type="button"
                      onClick={() =>
                        setAgenceBillingFilter((prev) =>
                          prev === 'all' ? 'fixed' : prev === 'fixed' ? 'credits' : 'all',
                        )
                      }
                      className="h-10 px-4 rounded-full bg-white border border-[#DCE8FA] hover:border-[#0B56A4] text-xs font-semibold text-[#050A38] inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>
                        {agenceBillingFilter === 'all'
                          ? isEn
                            ? 'All formulas'
                            : 'Toutes les formules'
                          : agenceBillingFilter === 'fixed'
                            ? isEn
                              ? 'Fixed price'
                              : 'Prix fixes'
                            : isEn
                              ? 'Task credits'
                              : 'Par crédits'}
                      </span>
                      <ChevronDown className="w-3.5 h-3.5 text-[#4A5E7A]" />
                    </button>

                    {/* Center Search Bar */}
                    <div className="flex-1 max-w-md mx-auto w-full h-10 pl-3.5 pr-1 rounded-full bg-[#F8FAFF] border border-[#DCE8FA] focus-within:border-[#0B56A4] flex items-center gap-2 transition-colors">
                      <Search className="w-4 h-4 text-[#64748B] shrink-0" />
                      <input
                        type="search"
                        value={agenceSearch}
                        onChange={(e) => setAgenceSearch(e.target.value)}
                        placeholder={
                          isEn ? 'Search a pole or task (ATS, quote...)' : 'Rechercher un pôle ou une tâche (CV, devis...)'
                        }
                        aria-label={isEn ? 'Search formulas' : 'Rechercher une formule'}
                        className="w-full bg-transparent text-xs sm:text-sm text-[#050A38] placeholder:text-[#64748B] focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          setAgenceSearch('');
                          setAgenceBillingFilter('all');
                        }}
                        aria-label={isEn ? 'Reset filters' : 'Réinitialiser les filtres'}
                        className="w-8 h-8 rounded-full bg-[#050A38] hover:bg-[#0B56A4] text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                      >
                        <SlidersHorizontal className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Right Active Pole Quick Toggle */}
                    <button
                      type="button"
                      onClick={() =>
                        setActivePackId((prev) =>
                          prev === 'redaction' ? 'cv' : prev === 'cv' ? 'devis' : 'redaction',
                        )
                      }
                      className="h-10 px-4 rounded-full bg-white border border-[#DCE8FA] hover:border-[#0B56A4] text-xs font-semibold text-[#050A38] inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>{activePack.shortLabel}</span>
                      <ChevronDown className="w-3.5 h-3.5 text-[#4A5E7A]" />
                    </button>
                  </div>

                  {/* Main Cards Area */}
                  <div className="px-5 sm:px-8 pb-12 pt-4">
                    {filteredFolders.length === 0 ? (
                      <div className="py-12 text-center rounded-2xl border border-dashed border-[#CBD5E1] bg-[#F8FAFF]">
                        <p className="text-sm font-medium text-[#050A38]">
                          {isEn
                            ? 'No formula matches your filter.'
                            : 'Aucune formule ne correspond à cette recherche.'}
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            setAgenceSearch('');
                            setAgenceBillingFilter('all');
                          }}
                          className="mt-3 h-9 px-4 rounded-full bg-[#050A38] text-white text-xs font-semibold cursor-pointer"
                        >
                          {isEn ? 'Show all formulas' : 'Afficher toutes les formules'}
                        </button>
                      </div>
                    ) : agenceViewMode === 'grid' ? (
                      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-6 items-end pt-8">
                        {filteredFolders.map((card) => {
                          const FallbackIcon = card.fallbackIcon;
                          const isSelected = activePackId === card.id;

                          return (
                            <article
                              key={card.id}
                              onClick={() => setActivePackId(card.id)}
                              className={`relative rounded-[28px] ${card.folderBg} border ${card.folderBorder} pt-10 px-3 pb-3 cursor-pointer transition-transform duration-200 ${
                                isSelected
                                  ? 'ring-4 ring-[#050A38]/20 -translate-y-1.5 shadow-[0_24px_50px_-14px_rgba(5,10,56,0.3)]'
                                  : 'hover:-translate-y-1 shadow-[0_18px_38px_-16px_rgba(5,10,56,0.2)]'
                              }`}
                            >
                              {/* Top Cutout Concave Ear & Visual Portrait Peeking Out */}
                              <div className="absolute -top-6 left-1/2 -translate-x-1/2 flex flex-col items-center">
                                <div className="w-16 h-16 rounded-2xl bg-white p-1 shadow-[0_10px_24px_-6px_rgba(5,10,56,0.28)] overflow-hidden flex items-center justify-center">
                                  {!card.imgFailed ? (
                                    <img
                                      src={card.imageSrc}
                                      alt={card.title}
                                      width={64}
                                      height={64}
                                      decoding="async"
                                      referrerPolicy="no-referrer"
                                      onError={card.onImgError}
                                      className="w-full h-full object-cover object-top rounded-xl"
                                    />
                                  ) : (
                                    <FallbackIcon className={`w-7 h-7 ${card.accentText}`} />
                                  )}
                                </div>
                              </div>

                              {/* Stepped Layered White Deliverable Slips (Zazzle / eBay / Etsy Folder Stack) */}
                              <div className="mt-2 flex flex-col items-center space-y-[-8px]">
                                {card.slips.map((slip) => (
                                  <div
                                    key={slip.name}
                                    className={`${slip.widthClass} rounded-t-2xl bg-white border border-[#E5EEFA] px-3.5 pt-2.5 pb-4 shadow-[0_-4px_12px_rgba(5,10,56,0.06)] flex items-center justify-between gap-2`}
                                  >
                                    <div className="flex items-center gap-2 min-w-0">
                                      <span className="w-5 h-5 rounded-full bg-[#F4F8FF] border border-[#DCE8FA] flex items-center justify-center shrink-0">
                                        <FallbackIcon className={`w-3 h-3 ${card.accentText}`} />
                                      </span>
                                      <span className="text-xs font-semibold text-[#050A38] truncate">
                                        {slip.name}
                                      </span>
                                    </div>
                                    <div className="flex items-center gap-1 shrink-0">
                                      <span className="text-[10px] font-medium text-[#64748B] whitespace-nowrap">
                                        {slip.tag}
                                      </span>
                                      <MoreVertical className="w-3.5 h-3.5 text-[#94A3B8]" />
                                    </div>
                                  </div>
                                ))}
                              </div>

                              {/* Foreground White Wallet Pocket Card */}
                              <div className="relative z-20 -mt-3 rounded-[22px] bg-white px-4 pt-5 pb-4 shadow-[0_14px_30px_-10px_rgba(5,10,56,0.22)] text-center">
                                <h3 className="font-display text-lg sm:text-xl font-bold text-[#050A38]">
                                  {card.title}
                                </h3>
                                <p className="mt-1.5 text-xs text-[#4B5675] leading-relaxed min-h-[38px]">
                                  {card.subtitle}
                                </p>

                                <div className="mt-4 pt-3 border-t border-[#F1F5F9] flex items-center justify-between gap-2">
                                  <span className="text-[11px] font-medium text-[#64748B] text-left">
                                    {card.footerLabel}
                                  </span>
                                  {card.ctaHref ? (
                                    <a
                                      href={card.ctaHref}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      onClick={(e) => e.stopPropagation()}
                                      className={`font-display text-base sm:text-lg font-extrabold ${card.accentText} hover:underline inline-flex items-center gap-1 whitespace-nowrap`}
                                    >
                                      <span>{card.priceBadge}</span>
                                      <ArrowUpRight className="w-4 h-4" />
                                    </a>
                                  ) : (
                                    <button
                                      type="button"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        setActivePackId(card.id);
                                        scrollToContact(card.title);
                                      }}
                                      className={`font-display text-base sm:text-lg font-extrabold ${card.accentText} hover:underline inline-flex items-center gap-1 whitespace-nowrap cursor-pointer`}
                                    >
                                      <span>{card.priceBadge}</span>
                                      <ArrowRight className="w-4 h-4" />
                                    </button>
                                  )}
                                </div>
                              </div>
                            </article>
                          );
                        })}
                      </div>
                    ) : (
                      /* Compact List View Mode */
                      <div className="space-y-3 max-w-4xl mx-auto">
                        {filteredFolders.map((card) => {
                          const FallbackIcon = card.fallbackIcon;
                          const isSelected = activePackId === card.id;
                          return (
                            <div
                              key={card.id}
                              onClick={() => setActivePackId(card.id)}
                              className={`rounded-2xl p-4 sm:p-5 border flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer transition-colors ${
                                isSelected
                                  ? 'bg-[#F4F8FF] border-[#0B56A4]/40'
                                  : 'bg-white border-[#E2ECFD] hover:border-[#93C5FD]'
                              }`}
                            >
                              <div className="flex items-start sm:items-center gap-3.5">
                                <div className={`w-11 h-11 rounded-2xl ${card.folderBg} text-white flex items-center justify-center shrink-0`}>
                                  <FallbackIcon className="w-5 h-5" />
                                </div>
                                <div>
                                  <div className="font-display text-base font-bold text-[#050A38]">
                                    {card.title}
                                  </div>
                                  <p className="text-xs text-[#4B5675] mt-0.5">{card.subtitle}</p>
                                </div>
                              </div>

                              <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
                                <span className={`font-display text-sm font-extrabold ${card.accentText}`}>
                                  {card.priceBadge}
                                </span>
                                {card.ctaHref ? (
                                  <a
                                    href={card.ctaHref}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={(e) => e.stopPropagation()}
                                    className="h-9 px-4 rounded-full bg-[#050A38] text-white text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap"
                                  >
                                    <span>{isEn ? 'Open' : 'Ouvrir'}</span>
                                    <ArrowUpRight className="w-3.5 h-3.5" />
                                  </a>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setActivePackId(card.id);
                                      scrollToContact(card.title);
                                    }}
                                    className="h-9 px-4 rounded-full bg-[#050A38] text-white text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                                  >
                                    <span>{isEn ? 'Buy credits' : 'Acheter'}</span>
                                    <ArrowRight className="w-3.5 h-3.5" />
                                  </button>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {/* Curved Midnight-Navy Bottom Dock with Center Saddle Cutout */}
                  <div className="relative bg-[#050A38] text-white px-5 sm:px-8 py-4 flex items-center justify-between gap-3">
                    {/* Left Quick-Select Circular Pole Controls */}
                    <div className="flex items-center gap-2">
                      {[
                        {
                          id: 'redaction' as PackageId,
                          icon: FileText,
                          label: 'Wemantche Rédaction',
                        },
                        {
                          id: 'cv' as PackageId,
                          icon: Briefcase,
                          label: 'Wemantche CV',
                        },
                        {
                          id: 'devis' as PackageId,
                          icon: Receipt,
                          label: 'Wemantche Devis',
                        },
                      ].map((dockItem) => {
                        const DockIcon = dockItem.icon;
                        const active = activePackId === dockItem.id;
                        return (
                          <button
                            key={dockItem.id}
                            type="button"
                            onClick={() => setActivePackId(dockItem.id)}
                            aria-label={dockItem.label}
                            title={dockItem.label}
                            className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#3B82F6] text-white'
                                : 'bg-white text-[#050A38] hover:bg-[#DBEAFE]'
                            }`}
                          >
                            <DockIcon className="w-4 h-4" />
                          </button>
                        );
                      })}
                      <a
                        href="#methode"
                        aria-label={isEn ? 'View execution method' : 'Voir la méthode de livraison'}
                        title={isEn ? 'Execution method' : 'Méthode de livraison'}
                        className="hidden sm:flex w-10 h-10 rounded-full bg-white text-[#050A38] hover:bg-[#DBEAFE] items-center justify-center transition-colors"
                      >
                        <Compass className="w-4 h-4" />
                      </a>
                    </div>

                    {/* Center Raised White '+' Action Button in Curved Dome Saddle */}
                    <div className="absolute left-1/2 -translate-x-1/2 -top-6 rounded-full bg-[#050A38] p-2">
                      <button
                        type="button"
                        onClick={triggerActivePackAction}
                        aria-label={activePack.ctaLabel}
                        title={activePack.ctaLabel}
                        className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white hover:bg-[#DBEAFE] text-[#050A38] shadow-[0_8px_20px_rgba(5,10,56,0.3)] flex items-center justify-center transition-transform hover:scale-105 active:scale-95 cursor-pointer"
                      >
                        <Plus className="w-5 h-5 sm:w-6 sm:h-6" />
                      </button>
                    </div>

                    {/* Right WEMANTCHE Branded CTA Capsule */}
                    {activePack.href ? (
                      <a
                        href={activePack.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="h-10 pl-1.5 pr-3.5 rounded-full bg-white hover:bg-[#DBEAFE] text-[#050A38] text-xs font-bold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
                      >
                        <span className="w-7 h-7 rounded-full bg-[#050A38] p-1 flex items-center justify-center shrink-0">
                          <img
                            src="/assets/wemantche-logo.png"
                            alt=""
                            className="w-full h-full object-contain brightness-0 invert"
                          />
                        </span>
                        <span className="hidden sm:inline">{isEn ? 'Order now' : 'Commander'}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => scrollToContact(activePack.title)}
                        className="h-10 pl-1.5 pr-3.5 rounded-full bg-white hover:bg-[#DBEAFE] text-[#050A38] text-xs font-bold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span className="w-7 h-7 rounded-full bg-[#050A38] p-1 flex items-center justify-center shrink-0">
                          <img
                            src="/assets/wemantche-logo.png"
                            alt=""
                            className="w-full h-full object-contain brightness-0 invert"
                          />
                        </span>
                        <span className="hidden sm:inline">{isEn ? 'Buy credits' : 'Acheter crédits'}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })()}
        </section>

        {/* SECTION 5: Editorial Directional Signpost Showcase (#methode) */}
        <section id="methode" className="scroll-mt-24 px-3 sm:px-5 py-8 sm:py-10">
          <div
            data-reveal
            className="wm-reveal max-w-7xl mx-auto relative overflow-hidden rounded-[28px] sm:rounded-[36px] bg-white border border-[#DCE8FA] shadow-[0_28px_72px_-32px_rgba(11,86,164,0.16)] px-5 sm:px-10 lg:px-14 pt-7 sm:pt-10 pb-10 sm:pb-12"
          >
            {/* Top Editorial Perimeter Header */}
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <img
                  src="/assets/wemantche-logo.png"
                  alt="Logo WEMANTCHE"
                  className="h-6 sm:h-7 w-auto object-contain"
                />
                <span className="font-display font-bold text-xs sm:text-sm tracking-tight text-[#050A38]">
                  WEMANTCHE
                </span>
              </div>
              <span className="text-xs sm:text-sm font-medium text-[#4A5E7A] tabular-nums">
                2026
              </span>
            </div>

            {/* Expressive Mixed Serif / Sans Editorial Headline */}
            <div className="max-w-3xl mx-auto text-center mt-8 sm:mt-10">
              <h2
                className="font-display text-[1.95rem] sm:text-5xl lg:text-[3.35rem] font-bold tracking-tight leading-[1.12] text-[#0B56A4]"
                style={{ textWrap: 'balance' }}
              >
                {isEn ? (
                  <>
                    Working without clarity
                    <br />
                    is just{' '}
                    <span
                      className="italic font-normal"
                      style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
                    >
                      costly guesswork
                    </span>
                  </>
                ) : (
                  <>
                    Commander sans méthode
                    <br />
                    coûte{' '}
                    <span
                      className="italic font-normal"
                      style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
                    >
                      temps &amp; crédibilité
                    </span>
                  </>
                )}
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#050A38]/80 font-medium">
                {isEn
                  ? 'Before you start, pick the exact WEMANTCHE direction you need.'
                  : 'Avant de démarrer, choisissez la direction exacte adaptée à votre tâche.'}
              </p>
            </div>

            {/* Centerpiece: Interactive 3-Way Cobalt Signpost on Brushed Steel Pole */}
            <div className="relative mx-auto mt-10 sm:mt-12 max-w-[330px] sm:max-w-[490px] flex flex-col items-center">
              {/* Central vertical steel pole shaft behind signs */}
              <div
                aria-hidden="true"
                className="wm-steel-pole w-5 sm:w-6 h-[270px] sm:h-[340px] rounded-t-full relative flex flex-col items-center"
              />

              {/* Stacked Angled Directional Plaques */}
              <div className="relative z-10 -mt-[262px] sm:-mt-[330px] w-full flex flex-col items-center">
                {/* Sign 1: Wemantche Rédaction (tilted right-downward) */}
                <button
                  type="button"
                  onClick={() => setActiveSignPole('redaction')}
                  aria-pressed={activeSignPole === 'redaction'}
                  className={`w-[285px] sm:w-[440px] min-h-[58px] sm:min-h-[72px] wm-signpost-cobalt rounded-xl border px-5 sm:px-7 py-3 sm:py-3.5 text-white flex items-center justify-between gap-4 rotate-[4.5deg] sm:rotate-[5.5deg] -translate-x-2 sm:-translate-x-4 transition-transform duration-200 hover:scale-[1.02] cursor-pointer ${
                    activeSignPole === 'redaction'
                      ? 'border-white/80 ring-2 ring-[#93C5FD] ring-offset-2 ring-offset-white'
                      : 'border-white/25'
                  }`}
                >
                  <div className="text-left min-w-0">
                    <div className="font-display font-medium text-base sm:text-xl tracking-tight leading-tight truncate">
                      Wemantche Rédaction
                    </div>
                    <div className="text-[11px] sm:text-xs text-[#DBEAFE] truncate mt-0.5">
                      {isEn ? 'Human writers · Fixed price · 24–48h' : 'Humains · Prix fixe · 24–48h'}
                    </div>
                  </div>
                  <div className="flex items-center gap-3 sm:gap-4 shrink-0">
                    <span aria-hidden="true" className="w-px h-8 sm:h-10 bg-white/40" />
                    <span
                      aria-hidden="true"
                      className="w-0 h-0 border-y-[8px] sm:border-y-[10px] border-y-transparent border-l-[13px] sm:border-l-[16px] border-l-white"
                    />
                  </div>
                </button>

                {/* Metallic Clamp 1 */}
                <div
                  aria-hidden="true"
                  className="wm-steel-pole w-14 sm:w-16 h-4 sm:h-5 rounded-sm border border-[#64748B]/60 flex items-center justify-between px-1.5 my-1 rotate-[1deg]"
                >
                  <span className="w-2 h-2 rounded-full bg-[#334155] border border-white/60" />
                  <span className="w-2 h-2 rounded-full bg-[#334155] border border-white/60" />
                </div>

                {/* Sign 2: Wemantche CV (tilted right-upward) */}
                <button
                  type="button"
                  onClick={() => setActiveSignPole('cv')}
                  aria-pressed={activeSignPole === 'cv'}
                  className={`w-[285px] sm:w-[440px] min-h-[58px] sm:min-h-[72px] wm-signpost-cobalt rounded-xl border px-5 sm:px-7 py-3 sm:py-3.5 text-white flex items-center justify-between gap-4 -rotate-[4.5deg] sm:-rotate-[5.5deg] translate-x-2.5 sm:translate-x-5 transition-transform duration-200 hover:scale-[1.02] cursor-pointer ${
                    activeSignPole === 'cv'
                      ? 'border-white/80 ring-2 ring-[#93C5FD] ring-offset-2 ring-offset-white'
                      : 'border-white/25'
                  }`}
                >
                  <div className="text-left min-w-0">
                    <div className="font-display font-medium text-base sm:text-xl tracking-tight leading-tight truncate">
                      Wemantche CV
                    </div>
                    <div className="text-[11px] sm:text-xs text-[#DBEAFE] truncate mt-0.5">
                      {isEn ? 'Task credits · Built live on site' : 'Crédits · Généré en direct sur le site'}
                    </div>
                  </div>
                  <div className="flex items-center gap-3 sm:gap-4 shrink-0">
                    <span aria-hidden="true" className="w-px h-8 sm:h-10 bg-white/40" />
                    <span
                      aria-hidden="true"
                      className="w-0 h-0 border-y-[8px] sm:border-y-[10px] border-y-transparent border-l-[13px] sm:border-l-[16px] border-l-white"
                    />
                  </div>
                </button>

                {/* Metallic Clamp 2 */}
                <div
                  aria-hidden="true"
                  className="wm-steel-pole w-14 sm:w-16 h-4 sm:h-5 rounded-sm border border-[#64748B]/60 flex items-center justify-between px-1.5 my-1 -rotate-[1deg]"
                >
                  <span className="w-2 h-2 rounded-full bg-[#334155] border border-white/60" />
                  <span className="w-2 h-2 rounded-full bg-[#334155] border border-white/60" />
                </div>

                {/* Sign 3: Wemantche Devis (tilted right-downward) */}
                <button
                  type="button"
                  onClick={() => setActiveSignPole('devis')}
                  aria-pressed={activeSignPole === 'devis'}
                  className={`w-[285px] sm:w-[440px] min-h-[58px] sm:min-h-[72px] wm-signpost-cobalt rounded-xl border px-5 sm:px-7 py-3 sm:py-3.5 text-white flex items-center justify-between gap-4 rotate-[3.5deg] sm:rotate-[4.5deg] -translate-x-1.5 sm:-translate-x-3 transition-transform duration-200 hover:scale-[1.02] cursor-pointer ${
                    activeSignPole === 'devis'
                      ? 'border-white/80 ring-2 ring-[#93C5FD] ring-offset-2 ring-offset-white'
                      : 'border-white/25'
                  }`}
                >
                  <div className="text-left min-w-0">
                    <div className="font-display font-medium text-base sm:text-xl tracking-tight leading-tight truncate">
                      Wemantche Devis
                    </div>
                    <div className="text-[11px] sm:text-xs text-[#DBEAFE] truncate mt-0.5">
                      {isEn ? 'Task credits · Instant PDF quote' : 'Crédits · Devis prêt à signer'}
                    </div>
                  </div>
                  <div className="flex items-center gap-3 sm:gap-4 shrink-0">
                    <span aria-hidden="true" className="w-px h-8 sm:h-10 bg-white/40" />
                    <span
                      aria-hidden="true"
                      className="w-0 h-0 border-y-[8px] sm:border-y-[10px] border-y-transparent border-l-[13px] sm:border-l-[16px] border-l-white"
                    />
                  </div>
                </button>

                {/* Base Clamp & Pole Shadow */}
                <div
                  aria-hidden="true"
                  className="wm-steel-pole w-14 sm:w-16 h-4 rounded-sm border border-[#64748B]/60 flex items-center justify-between px-1.5 mt-1"
                >
                  <span className="w-2 h-2 rounded-full bg-[#334155] border border-white/60" />
                  <span className="w-2 h-2 rounded-full bg-[#334155] border border-white/60" />
                </div>
                <div
                  aria-hidden="true"
                  className="w-24 h-2.5 mt-10 sm:mt-12 rounded-full bg-[#050A38]/12 blur-sm"
                />
              </div>
            </div>

            {/* Clean 3-Pole Execution Breakdown */}
            <div className="mt-8 sm:mt-10 pt-7 border-t border-[#E5EEFA] grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl mx-auto">
              {[
                {
                  id: 'redaction' as PoleId,
                  index: '01.',
                  title: 'Wemantche Rédaction',
                  meta: isEn ? 'Human team · Fixed prices · 24–48h' : 'Rédacteurs humains · Prix fixe · 24–48h',
                  desc: isEn
                    ? 'Written and proofread by real human specialists at transparent fixed prices, delivered in Word and HD PDF.'
                    : 'Rédigé et relu par de vrais rédacteurs humains à prix fixe, livré en Word et PDF haute définition.',
                  actionLabel: isEn ? 'Open Redaction' : 'Commander sur Rédaction',
                  href: REDACTION_PLATFORM_URL,
                },
                {
                  id: 'cv' as PoleId,
                  index: '02.',
                  title: 'Wemantche CV',
                  meta: isEn ? 'Task credits · On-site generation · Instant' : 'Crédits par tâche · Généré sur site · Immédiat',
                  desc: isEn
                    ? 'Purchase credits per task, enter your career data directly on site, and download your ATS resume immediately.'
                    : 'Achetez des crédits par tâche, saisissez votre parcours sur le site et téléchargez votre CV ATS aussitôt.',
                  actionLabel: isEn ? 'Configure CV credits' : 'Configurer mes crédits CV',
                  href: null,
                },
                {
                  id: 'devis' as PoleId,
                  index: '03.',
                  title: 'Wemantche Devis',
                  meta: isEn ? 'Task credits · Built live · Ready to sign' : 'Crédits par tâche · Compilé sur site · Immédiat',
                  desc: isEn
                    ? 'Use task credits to enter your client line items on site and generate a clean, ready-to-sign PDF quote.'
                    : 'Achetez des crédits par tâche, entrez vos lignes chiffrées sur le site et générez votre devis prêt à signer.',
                  actionLabel: isEn ? 'Configure quote credits' : 'Configurer mes crédits Devis',
                  href: null,
                },
              ].map((pole) => {
                const isSelected = activeSignPole === pole.id;
                return (
                  <div
                    key={pole.id}
                    className={`rounded-2xl p-5 border transition-colors ${
                      isSelected
                        ? 'bg-[#F4F8FF] border-[#0B56A4]/35'
                        : 'bg-white border-[#E5EEFA]'
                    }`}
                  >
                    <div className="text-xs font-medium text-[#4A5E7A]">
                      {pole.meta}
                    </div>
                    <h3 className="mt-1.5 font-display text-lg font-bold text-[#050A38]">
                      <span className="text-[#0B56A4] mr-1.5 tabular-nums">{pole.index}</span>
                      {pole.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#3B4E68] leading-relaxed">
                      {pole.desc}
                    </p>
                    <div className="mt-4">
                      {pole.href ? (
                        <a
                          href={pole.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 min-h-[40px] text-xs sm:text-sm font-semibold text-[#0B56A4] hover:underline whitespace-nowrap"
                        >
                          <span>{pole.actionLabel}</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            setActivePoleId(pole.id);
                            setActivePackId(pole.id);
                            document.getElementById('agence')?.scrollIntoView({ behavior: 'smooth' });
                          }}
                          className="inline-flex items-center gap-1.5 min-h-[40px] text-xs sm:text-sm font-semibold text-[#0B56A4] hover:underline whitespace-nowrap cursor-pointer"
                        >
                          <span>{pole.actionLabel}</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 6: 3-Card Fluid Zigzag Stepped Delivery Showcase */}
        <section className="relative overflow-hidden wm-arch-grid border-t border-[#EBF1FA] py-16 lg:py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <div data-reveal className="wm-reveal text-center max-w-2xl mx-auto">
              <h2
                className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold tracking-tight text-[#050A38] leading-[1.12]"
                style={{ textWrap: 'balance' }}
              >
                {isEn ? (
                  <>
                    How each <span className="text-[#0B56A4]">WEMANTCHE</span> pole delivers.
                  </>
                ) : (
                  <>
                    Comment chaque pôle <span className="text-[#0B56A4]">vous livre</span>, clairement.
                  </>
                )}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#4B5675]">
                {isEn
                  ? 'Three specialized divisions, two smooth delivery paths tailored to your exact task.'
                  : 'Trois pôles complémentaires, chacun avec son mode de livraison fluide en PDF HD et Word.'}
              </p>
            </div>

            <div data-reveal className="wm-reveal mt-12 sm:mt-16 flex flex-col gap-12 md:gap-14">
              {/* Card 01 — Wemantche Rédaction (Left) */}
              <div className="relative md:w-[48%] md:mr-auto">
                <article className="relative rounded-2xl bg-white border border-[#DCE9FD] shadow-[0_20px_48px_-18px_rgba(11,86,164,0.18)] p-2 md:-rotate-1 hover:rotate-0 hover:-translate-y-1 transition-all duration-300">
                  {/* Top Pin Tack */}
                  <span
                    aria-hidden="true"
                    className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-gradient-to-br from-[#60A5FA] to-[#0B56A4] ring-[3px] ring-white shadow-[0_6px_14px_rgba(11,86,164,0.38)] z-10 flex items-center justify-center"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-white/85 -translate-x-0.5 -translate-y-0.5" />
                  </span>

                  <div className="rounded-xl border border-[#EBF1FA] bg-[#FCFDFE] p-5 sm:p-6">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-3xl font-extrabold text-[#0B56A4]/25 tabular-nums">
                        01
                      </span>
                      <span className="text-[11px] font-semibold text-[#0B56A4]">
                        {isEn ? 'Human writing · 24h–48h' : 'Rédaction humaine · 24h–48h'}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-lg sm:text-xl font-bold text-[#050A38]">
                      Wemantche Rédaction
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-[#4B5675] leading-relaxed">
                      {isEn
                        ? 'Your school papers, web articles, and corporate letters are written and proofread by real human writers at fixed rates, then delivered within 24 to 48 hours.'
                        : 'Vos exposés scolaires, articles et courriers sont rédigés et relus par de vrais rédacteurs humains à prix fixe, puis livrés en PDF HD et Word sous 24 à 48h.'}
                    </p>
                    <div className="mt-4 pt-3 border-t border-[#EBF1FA] flex items-center justify-between text-xs font-semibold text-[#0B56A4]">
                      <span>{isEn ? 'Fixed rate per document' : 'Tarif fixe par prestation'}</span>
                      <a
                        href={REDACTION_PLATFORM_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 hover:underline underline-offset-4"
                      >
                        <span>redaction.wemantche.com</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </article>
              </div>

              {/* Card 02 — Wemantche CV (Right) */}
              <div className="relative md:w-[48%] md:ml-auto">
                {/* Desktop Curved Dashed Arrow from Card 01 right edge directly to Card 02 Top Pin */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 240 120"
                  preserveAspectRatio="xMaxYMax meet"
                  fill="none"
                  className="pointer-events-none hidden md:block absolute -left-[8.5%] w-[58.5%] -top-[128px] h-[118px] z-20 overflow-visible"
                >
                  <path
                    d="M 2 16 C 142 16, 240 30, 240 112"
                    stroke="#60A5FA"
                    strokeWidth="2.2"
                    strokeDasharray="6 5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 233 102 L 240 114 L 247 102"
                    stroke="#1D4ED8"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>

                {/* Mobile Vertical Dashed Arrow directly to Card 02 Top Pin */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 38"
                  fill="none"
                  className="pointer-events-none md:hidden absolute left-1/2 -translate-x-1/2 -top-11 w-5 h-9 z-20 overflow-visible"
                >
                  <path
                    d="M 10 2 L 10 34"
                    stroke="#60A5FA"
                    strokeWidth="2"
                    strokeDasharray="4 4"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 5 28 L 10 35 L 15 28"
                    stroke="#1D4ED8"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>

                <article className="relative rounded-2xl bg-white border border-[#DCE9FD] shadow-[0_20px_48px_-18px_rgba(79,70,229,0.18)] p-2 md:rotate-1 hover:rotate-0 hover:-translate-y-1 transition-all duration-300">
                  {/* Top Pin Tack */}
                  <span
                    aria-hidden="true"
                    className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-gradient-to-br from-[#818CF8] to-[#1D4ED8] ring-[3px] ring-white shadow-[0_6px_14px_rgba(29,78,216,0.38)] z-10 flex items-center justify-center"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-white/85 -translate-x-0.5 -translate-y-0.5" />
                  </span>

                  <div className="rounded-xl border border-[#EBF1FA] bg-[#FCFDFE] p-5 sm:p-6">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-3xl font-extrabold text-[#1D4ED8]/25 tabular-nums">
                        02
                      </span>
                      <span className="text-[11px] font-semibold text-[#1D4ED8]">
                        {isEn ? 'Direct on site · Instant' : 'Sur le site · Livraison directe'}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-lg sm:text-xl font-bold text-[#050A38]">
                      Wemantche CV
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-[#4B5675] leading-relaxed">
                      {isEn
                        ? 'Spend your credits and enter your career details directly on site: your ATS-ready resume and cover letter are generated with your data and delivered immediately.'
                        : 'Utilisez vos crédits et saisissez votre parcours directement sur le site : votre CV ATS et votre lettre sont générés avec vos données et livrés aussitôt.'}
                    </p>
                    <div className="mt-4 pt-3 border-t border-[#EBF1FA] flex items-center justify-between text-xs font-semibold text-[#1D4ED8]">
                      <span>{isEn ? 'Task credit balance' : 'Système à crédits'}</span>
                      <span>PDF HD &amp; Word</span>
                    </div>
                  </div>
                </article>
              </div>

              {/* Card 03 — Wemantche Devis (Left) */}
              <div className="relative md:w-[48%] md:mr-auto">
                {/* Desktop Curved Dashed Arrow from Card 02 left edge directly to Card 03 Top Pin */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 240 120"
                  preserveAspectRatio="xMinYMax meet"
                  fill="none"
                  className="pointer-events-none hidden md:block absolute left-1/2 w-[58.5%] -top-[128px] h-[118px] z-20 overflow-visible"
                >
                  <path
                    d="M 238 16 C 98 16, 0 30, 0 112"
                    stroke="#6EE7B7"
                    strokeWidth="2.2"
                    strokeDasharray="6 5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M -7 102 L 0 114 L 7 102"
                    stroke="#059669"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>

                {/* Mobile Vertical Dashed Arrow directly to Card 03 Top Pin */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 38"
                  fill="none"
                  className="pointer-events-none md:hidden absolute left-1/2 -translate-x-1/2 -top-11 w-5 h-9 z-20 overflow-visible"
                >
                  <path
                    d="M 10 2 L 10 34"
                    stroke="#6EE7B7"
                    strokeWidth="2"
                    strokeDasharray="4 4"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 5 28 L 10 35 L 15 28"
                    stroke="#059669"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>

                <article className="relative rounded-2xl bg-white border border-[#DCE9FD] shadow-[0_20px_48px_-18px_rgba(5,150,105,0.18)] p-2 md:-rotate-1 hover:rotate-0 hover:-translate-y-1 transition-all duration-300">
                  {/* Top Pin Tack */}
                  <span
                    aria-hidden="true"
                    className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-gradient-to-br from-[#34D399] to-[#059669] ring-[3px] ring-white shadow-[0_6px_14px_rgba(5,150,105,0.38)] z-10 flex items-center justify-center"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-white/85 -translate-x-0.5 -translate-y-0.5" />
                  </span>

                  <div className="rounded-xl border border-[#EBF1FA] bg-[#FCFDFE] p-5 sm:p-6">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-3xl font-extrabold text-[#059669]/25 tabular-nums">
                        03
                      </span>
                      <span className="text-[11px] font-semibold text-[#059669]">
                        {isEn ? 'Direct on site · Sign-ready' : 'Sur le site · Livraison directe'}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-lg sm:text-xl font-bold text-[#050A38]">
                      Wemantche Devis
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-[#4B5675] leading-relaxed">
                      {isEn
                        ? 'Using your credits, fill in your client info, items, and FCFA/EUR pricing: your proforma quote is compiled live on site and delivered immediately ready to sign.'
                        : 'Avec vos crédits, entrez vos coordonnées clients, lignes et montants en FCFA ou EUR : votre devis ou facture proforma est compilé sur site et livré immédiatement prêt à signer.'}
                    </p>
                    <div className="mt-4 pt-3 border-t border-[#EBF1FA] flex items-center justify-between text-xs font-semibold text-[#059669]">
                      <span>{isEn ? 'Task credit balance' : 'Système à crédits'}</span>
                      <span>{isEn ? 'Sign-ready PDF & Word' : 'PDF HD & Word immédiat'}</span>
                    </div>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 7: Clean Minimalist Hairline FAQ Accordion */}
        <section id="faq" className="scroll-mt-24 max-w-3xl mx-auto px-4 sm:px-6 py-14 lg:py-20 border-t border-[#EBF1FA]">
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

        {/* SECTION 8: Framed Pure Sapphire Blue Bottom CTA Banner (#contact) */}
        <section id="contact" className="scroll-mt-24 px-3 sm:px-5 py-8">
          <div
            data-reveal
            className="wm-reveal max-w-7xl mx-auto relative overflow-hidden rounded-[28px] sm:rounded-[36px] wm-luminous-canvas text-white border border-[#DBEAFE] px-6 sm:px-14 py-14 sm:py-16 lg:py-20 text-center shadow-[0_30px_70px_-24px_rgba(5,10,56,0.42)]"
          >
            {/* Architectural Translucent Backdrop Slabs */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -left-16 w-72 h-72 rounded-[40px] rotate-12 bg-white/[0.08] border border-white/15"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -right-14 w-80 h-80 rounded-[44px] -rotate-12 bg-white/[0.07] border border-white/15"
            />

            <div className="relative z-10 max-w-xl mx-auto">
              <h2
                className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold tracking-tight text-white leading-[1.12]"
                style={{ textWrap: 'balance' }}
              >
                {isEn ? (
                  <>
                    Launch Your Project <br className="hidden sm:block" />
                    in Under 5 Minutes
                  </>
                ) : (
                  <>
                    Lancez votre prochain document <br className="hidden sm:block" />
                    en moins de 5 minutes
                  </>
                )}
              </h2>
              <p className="mt-3 text-sm text-white/90 max-w-md mx-auto">
                {t.bottomCta.subtitle}
              </p>

              {selectedSubject && !contactDone && (
                <div className="mt-4 text-xs font-semibold text-[#DBEAFE]">
                  {isEn ? 'Selected request:' : 'Demande sélectionnée :'} {selectedSubject}
                </div>
              )}

              <form
                onSubmit={handleContactSubmit}
                className="mt-7 max-w-md mx-auto bg-white/25 backdrop-blur-md border border-white/55 rounded-full p-1.5 flex items-center gap-2 shadow-[0_18px_40px_-10px_rgba(5,10,56,0.34)]"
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
                  className="flex-1 min-w-0 h-10 pl-4 pr-2 bg-transparent text-xs sm:text-sm text-white placeholder:text-white/80 focus:outline-none"
                />
                <button
                  type="submit"
                  className="h-10 px-5 rounded-full bg-[#050A38] hover:bg-[#0D1A5E] active:scale-[0.98] text-white text-xs font-semibold inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-all cursor-pointer"
                >
                  <span className="w-4 h-4 rounded-full bg-white/15 inline-flex items-center justify-center">
                    <Play className="w-2.5 h-2.5 fill-white text-white ml-0.5" />
                  </span>
                  <span>{t.bottomCta.contactButton}</span>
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
                <span>{isEn ? 'Reply within 24h, 7/7' : 'Réponse sous 24h, 7j/7'}</span>
                <span aria-hidden="true">·</span>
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
                  className="underline underline-offset-4 hover:text-[#BAE6FD] transition-colors"
                >
                  WhatsApp {t.footer.contactWhatsapp}
                </a>
                <span aria-hidden="true">·</span>
                <span>{isEn ? 'Free custom quote' : 'Devis gratuit sans engagement'}</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* SECTION 9: Branded Sapphire Footer with Oversized Signature & Real Logo */}
      <footer className="bg-white px-3 sm:px-5 pt-6 pb-5 sm:pb-8">
        <div className="max-w-7xl mx-auto relative overflow-hidden rounded-[28px] sm:rounded-[36px] bg-gradient-to-br from-[#0B56A4] via-[#1D4ED8] to-[#082A73] text-white border border-[#DBEAFE] shadow-[0_30px_70px_-24px_rgba(5,10,56,0.42)]">
          {/* Top Utility Header Row */}
          <div className="px-6 sm:px-10 pt-5 sm:pt-7 pb-6 flex items-center justify-between gap-4 border-b border-white/15">
            <a
              href="#services"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold tracking-tight text-white hover:text-[#BAE6FD] transition-colors whitespace-nowrap"
            >
              <span className="inline-flex items-center justify-center px-2 py-0.5 rounded-md bg-[#059669] text-white text-[10px] font-extrabold uppercase tracking-wider -rotate-3 shadow-sm">
                {isEn ? 'Pro' : '3 Pôles'}
              </span>
              <span>{t.nav.services}</span>
            </a>

            <a
              href="#top"
              className="inline-flex items-center gap-2.5 font-display text-base sm:text-xl font-extrabold tracking-tight text-white whitespace-nowrap group"
            >
              <span className="w-9 h-9 rounded-xl bg-white p-1 flex items-center justify-center shadow-[0_6px_16px_rgba(5,10,56,0.28)] group-hover:scale-105 transition-transform shrink-0">
                <img
                  src="/assets/wemantche-logo.png"
                  alt={`${t.brand.name} — ${t.brand.tagline}`}
                  width={36}
                  height={36}
                  decoding="async"
                  className="w-full h-full object-contain"
                />
              </span>
              <span>{t.brand.name}</span>
            </a>

            <a
              href={t.footer.contactWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp WEMANTCHE"
              className="w-9 h-9 rounded-full bg-white text-[#0B56A4] hover:bg-[#DBEAFE] flex items-center justify-center shadow-sm transition-colors shrink-0"
            >
              <MessageCircle className="w-4 h-4" />
            </a>
          </div>

          {/* 3-Column Content Area */}
          <div className="px-6 sm:px-10 pt-8 sm:pt-10 pb-8 sm:pb-12 grid grid-cols-1 md:grid-cols-3 gap-9 sm:gap-10">
            {/* Column 1: Divisions & Packages */}
            <div className="space-y-3.5">
              <span className="inline-block px-3.5 py-1 rounded-full bg-white text-[#050A38] text-[11px] font-extrabold tracking-tight shadow-sm">
                {t.footer.polesTitle}
              </span>
              <ul className="space-y-1 text-lg sm:text-[21px] font-display font-extrabold tracking-tight leading-snug">
                <li>
                  <a
                    href={REDACTION_PLATFORM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#BAE6FD] transition-colors inline-flex items-center gap-1.5"
                  >
                    <span>Wemantche Rédaction</span>
                    <ArrowUpRight className="w-4 h-4 opacity-80" />
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-[#BAE6FD] transition-colors">
                    Wemantche CV
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-[#BAE6FD] transition-colors">
                    Wemantche Devis
                  </a>
                </li>
              </ul>
              <div>
                <a
                  href="#agence"
                  className="inline-block text-xs sm:text-sm font-medium text-[#BAE6FD] hover:text-white underline underline-offset-4 transition-colors"
                >
                  {isEn ? 'Fixed rates & task credits' : 'Prix fixes & achat de crédits'}
                </a>
              </div>
            </div>

            {/* Column 2: Office & Regional Reach */}
            <div className="space-y-3.5">
              <span className="inline-block px-3.5 py-1 rounded-full bg-white text-[#050A38] text-[11px] font-extrabold tracking-tight shadow-sm">
                {isEn ? 'Office & coverage' : 'Bureau & zones'}
              </span>
              <div className="font-display text-lg sm:text-[21px] font-extrabold tracking-tight leading-snug text-white">
                <div>{t.footer.contactAddress}</div>
                <div className="text-white/95">
                  {isEn ? 'West Africa & Worldwide' : 'Afrique de l’Ouest & Monde'}
                </div>
              </div>
              <p className="text-xs text-[#DBEAFE] leading-relaxed max-w-xs">
                {t.footer.coverageValue}
              </p>
              <div>
                <a
                  href="#methode"
                  className="inline-block text-xs sm:text-sm font-medium text-white hover:text-[#BAE6FD] underline decoration-[#93C5FD] underline-offset-4 transition-colors"
                >
                  {isEn ? '24h–48h delivery method' : 'Méthode & livraison 24h–48h'}
                </a>
              </div>
            </div>

            {/* Column 3: Direct Contact & Social Channels */}
            <div className="space-y-3.5">
              <span className="inline-block px-3.5 py-1 rounded-full bg-white text-[#050A38] text-[11px] font-extrabold tracking-tight shadow-sm">
                {isEn ? 'Contact' : 'Contact direct'}
              </span>
              <div className="font-display text-lg sm:text-[21px] font-extrabold tracking-tight leading-snug space-y-1">
                <a
                  href={`mailto:${t.footer.contactEmail}`}
                  className="block hover:text-[#BAE6FD] transition-colors break-all"
                >
                  {t.footer.contactEmail}
                </a>
                <a
                  href={t.footer.contactWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block hover:text-[#BAE6FD] transition-colors"
                >
                  {isEn ? 'Send us a WhatsApp*' : 'Écrire sur WhatsApp*'}
                </a>
              </div>
              <p className="text-[11px] font-medium text-white/80">
                *{t.footer.contactWhatsapp} ·{' '}
                {isEn ? 'Reply under 24h, 7 days a week.' : 'Réponse sous 24h, 7j/7.'}
              </p>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <a
                  href={t.footer.contactWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="w-8 h-8 rounded-lg bg-white hover:bg-[#DBEAFE] text-[#0B56A4] flex items-center justify-center shadow-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                </a>
                <a
                  href={t.footer.contactFacebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t.footer.contactFacebookLabel}
                  className="w-8 h-8 rounded-lg bg-white hover:bg-[#DBEAFE] text-[#0B56A4] flex items-center justify-center shadow-sm transition-colors font-display font-extrabold text-xs"
                >
                  f
                </a>
                <a
                  href={`mailto:${t.footer.contactEmail}`}
                  aria-label={t.footer.contactEmail}
                  className="w-8 h-8 rounded-lg bg-white hover:bg-[#DBEAFE] text-[#0B56A4] flex items-center justify-center shadow-sm transition-colors"
                >
                  <Mail className="w-4 h-4" />
                </a>
                <a
                  href={REDACTION_PLATFORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Wemantche Rédaction"
                  className="w-8 h-8 rounded-lg bg-white hover:bg-[#DBEAFE] text-[#0B56A4] flex items-center justify-center shadow-sm transition-colors"
                >
                  <Globe className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={() => setLocale(locale === 'fr' ? 'en' : 'fr')}
                  className="h-8 px-3 rounded-lg bg-white/15 hover:bg-white text-white hover:text-[#050A38] border border-white/35 text-[11px] font-extrabold transition-colors cursor-pointer"
                >
                  {locale === 'fr' ? 'FR / EN' : 'EN / FR'}
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Oversized Signature Band with Official Logo & Brand Accents */}
          <div className="relative pt-6 sm:pt-8 select-none overflow-hidden">
            {/* Wordmark + Positioned Stickers Layer */}
            <div className="relative pt-6 sm:pt-8">
              {/* Sticker 1: Official WEMANTCHE Logo Stamp (Left) */}
              <div className="pointer-events-none absolute z-10 left-[4%] sm:left-[7%] bottom-[16%] sm:bottom-[18%] -rotate-6 bg-white rounded-2xl p-1.5 sm:p-2 border-2 border-[#050A38] shadow-[0_12px_26px_rgba(5,10,56,0.32)]">
                <img
                  src="/assets/wemantche-logo.png"
                  alt=""
                  aria-hidden="true"
                  className="w-7 h-7 sm:w-10 sm:h-10 object-contain"
                />
              </div>

              {/* Sticker 2: Express 24-48h Double-Ring Clock Seal (Center-Left) */}
              <div className="pointer-events-none absolute z-10 left-[29%] sm:left-[24%] top-0 sm:top-[2%] rotate-[9deg] w-14 h-14 sm:w-[68px] sm:h-[68px] rounded-full bg-gradient-to-br from-[#7DD3FC] to-[#38BDF8] text-[#050A38] border-[2.5px] border-white shadow-[0_12px_26px_rgba(5,10,56,0.34)] p-1 flex items-center justify-center">
                <div className="w-full h-full rounded-full border border-dashed border-[#050A38]/35 flex flex-col items-center justify-center gap-0.5">
                  <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.5] text-[#050A38]" />
                  <span className="font-display text-[9.5px] sm:text-[11px] font-extrabold leading-none tracking-tight whitespace-nowrap tabular-nums">
                    24–48h
                  </span>
                </div>
              </div>

              {/* Sticker 3: ATS Resume Seal (Center) */}
              <div className="pointer-events-none absolute z-10 right-[22%] sm:right-auto sm:left-[45%] bottom-[18%] sm:bottom-[22%] -rotate-6 inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-full bg-[#059669] text-white border-[2.5px] border-white font-display text-[11px] sm:text-xs font-extrabold shadow-[0_12px_26px_rgba(5,10,56,0.32)] whitespace-nowrap">
                <Check className="w-3.5 h-3.5 stroke-[2.75]" />
                <span>CV ATS</span>
              </div>

              {/* Sticker 4: Editorial Writing Badge (Upper-Right) */}
              <div className="pointer-events-none hidden sm:inline-flex absolute z-10 right-[22%] top-[2%] rotate-[7deg] items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#050A38] text-white border-[2.5px] border-white font-display text-xs font-extrabold shadow-[0_12px_26px_rgba(5,10,56,0.34)] whitespace-nowrap">
                <PenTool className="w-3.5 h-3.5 text-[#93C5FD]" />
                <span>{isEn ? 'Writing' : 'Rédaction'}</span>
              </div>

              {/* Sticker 5: Business Quotes Badge (Right) */}
              <div className="pointer-events-none hidden sm:inline-flex absolute z-10 right-[6%] bottom-[18%] -rotate-6 items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#DBEAFE] text-[#050A38] border-[2.5px] border-white font-display text-xs font-extrabold shadow-[0_12px_26px_rgba(5,10,56,0.3)] whitespace-nowrap">
                <Receipt className="w-3.5 h-3.5 text-[#0B56A4]" />
                <span>Devis FCFA</span>
              </div>

              {/* Edge-to-Edge Solid Cream-White Wordmark */}
              <svg
                viewBox="0 0 1200 175"
                className="w-full h-auto block translate-y-2 sm:translate-y-3"
                role="img"
                aria-label={t.brand.name}
              >
                <text
                  x="50%"
                  y="156"
                  textAnchor="middle"
                  fill="#F5F7FA"
                  fontFamily="'Plus Jakarta Sans', sans-serif"
                  fontWeight="800"
                  fontSize="188"
                  letterSpacing="-9"
                >
                  wemantche
                </text>
              </svg>
            </div>

            {/* Bottom Corner Legal Badge */}
            <div className="relative z-20 px-5 sm:px-8 pb-4 pt-2 flex flex-wrap items-center justify-between gap-3">
              <a
                href="#faq"
                className="inline-flex items-center px-3 py-1 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-sm text-white text-[11px] font-semibold transition-colors"
              >
                {t.nav.faq} · {t.footer.legalLinks.quality}
              </a>
              <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#050A38] text-white text-[11px] font-semibold shadow-sm">
                {t.footer.copyright}
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
