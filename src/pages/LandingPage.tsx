import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Check,
  Clock,
  FileCheck2,
  FileText,
  Globe,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Minus,
  Pause,
  PenTool,
  Play,
  Plus,
  Receipt,
  RotateCcw,
  ShieldCheck,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import type { AgencyServiceStatus } from '../i18n/types';
import editorialWriterPortrait from '../assets/images/editorial_writer_portrait_1797329790754.jpg';
import editorialCareerSpecialist from '../assets/images/editorial_career_specialist_1797329791988.jpg';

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

type ToneId = 'formal' | 'persuasive' | 'executive' | 'commercial';
type StepTwoMode = 'ats' | 'tone' | 'structure';

const REDACTION_PLATFORM_URL = 'https://redaction.wemantche.com/';

const AGENCY_POLES: AgencyPole[] = [
  {
    id: 'redaction',
    name: 'Wemantche Rédaction',
    specialtyFr: 'Articles web, pages d’entreprise & courriers',
    specialtyEn: 'Web articles, brand copy & official letters',
    categoryFr: 'Pôle Éditorial',
    categoryEn: 'Editorial Division',
    status: 'FEATURED',
    href: REDACTION_PLATFORM_URL,
    pastelBg: 'bg-[#FAF2FF]',
    accentColor: 'text-[#8146DC]',
    descriptionFr:
      'Rédaction d’articles de fond, pages web, discours, dossiers de présentation et courriers officiels adaptés à votre voix.',
    descriptionEn:
      'Long-form articles, website copy, executive speeches, and formal business letters written in your brand voice.',
  },
  {
    id: 'cv',
    name: 'Wemantche CV',
    specialtyFr: 'CV modernes ATS & lettres de motivation',
    specialtyEn: 'Modern ATS resumes & cover letters',
    categoryFr: 'Pôle Carrière',
    categoryEn: 'Career Division',
    status: 'FEATURED',
    pastelBg: 'bg-[#EFF6FE]',
    accentColor: 'text-[#3B76E1]',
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
    pastelBg: 'bg-[#FDF4EE]',
    accentColor: 'text-[#D66C3E]',
    descriptionFr:
      'Montage de devis structurés, factures proformas et propositions commerciales claires pour signer vos clients plus vite.',
    descriptionEn:
      'Clear, itemized client quotes, proforma invoices, and commercial proposals built to win deals faster.',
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
      'Mise en page PDF haute définition & Word',
      'Livraison rapide sous 48h ouvrées',
    ],
    featuresEn: [
      'Modern ATS-optimized resume',
      'High-definition PDF & editable Word',
      'Fast 48h business delivery',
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
      'CV sur mesure + Lettre de motivation ciblée',
      'Optimisation stratégique du profil LinkedIn',
      '2 séries de retouches incluses',
    ],
    featuresEn: [
      'Custom resume + Targeted cover letter',
      'Strategic LinkedIn profile optimization',
      '2 revision rounds included',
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
      'Commande directe sur la plateforme',
    ],
    featuresEn: [
      '3 structured articles or web pages',
      'Senior proofreading & tone alignment',
      'Direct order via the platform',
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
      'Complete commercial proposal copy',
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
  const isEn = locale === 'en';
  const numLocale = isEn ? 'en-US' : 'fr-FR';

  const [openFaq, setOpenFaq] = useState<number | null>(1);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [contactEmail, setContactEmail] = useState('');
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);
  const [contactDone, setContactDone] = useState(false);
  const [contactError, setContactError] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Interactive Step 1 state
  const [activeTone, setActiveTone] = useState<ToneId>('persuasive');
  // Interactive Step 2 state
  const [stepTwoMode, setStepTwoMode] = useState<StepTwoMode>('ats');

  // Video player state (Step 3 showcase)
  const promoVideoRef = useRef<HTMLVideoElement | null>(null);
  const [isPromoMuted, setIsPromoMuted] = useState(true);
  const [isPromoPlaying, setIsPromoPlaying] = useState(true);
  const [hasActivatedSound, setHasActivatedSound] = useState(false);

  // Image fallback state (Zero-Broken-Image Policy)
  const [writerImgFailed, setWriterImgFailed] = useState(false);
  const [careerImgFailed, setCareerImgFailed] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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

  const toneOptions: { id: ToneId; labelFr: string; labelEn: string; sampleFr: string; sampleEn: string }[] = [
    {
      id: 'formal',
      labelFr: 'Formel',
      labelEn: 'Formal',
      sampleFr: '« Madame, Monsieur, nous avons l’honneur de soumettre notre proposition détaillée pour la refonte de votre documentation institutionnelle… »',
      sampleEn: '“Dear Director, we are pleased to submit our formal proposal covering the restructuring of your institutional documentation…”',
    },
    {
      id: 'persuasive',
      labelFr: 'Convaincant',
      labelEn: 'Persuasive',
      sampleFr: '« Piloter des projets digitaux à Cotonou et Abidjan avec +38 % de conversion commerciale grâce à une offre structurée et chiffrée… »',
      sampleEn: '“Leading digital projects across Cotonou and Abidjan with +38% commercial conversion backed by structured, itemized proposals…”',
    },
    {
      id: 'executive',
      labelFr: 'Exécutif',
      labelEn: 'Executive',
      sampleFr: '« Direction Financière · 8 ans d’expérience en pilotage budgétaire UEMOA, audit interne et structuration de reporting… »',
      sampleEn: '“Finance Leadership · 8 years managing WAEMU budgets, internal audit controls, and executive board reporting…”',
    },
    {
      id: 'commercial',
      labelFr: 'Commercial',
      labelEn: 'Sales',
      sampleFr: '« Devis Proforma N°2026-104 : Déploiement complet sous 48h, conditions de règlement claires et garantie de révision incluse. »',
      sampleEn: '“Proforma Quote #2026-104: 48h turnkey delivery, transparent milestone billing, and included revision guarantee.”',
    },
  ];

  const activeToneData = toneOptions.find((x) => x.id === activeTone) ?? toneOptions[1];

  const stepTwoSnippets: Record<StepTwoMode, { title: string; body: string; highlight: string }> = {
    ats: {
      title: isEn ? 'ATS Keyword & Hierarchy Check' : 'Vérification ATS & Hiérarchie',
      body: isEn
        ? 'Structured single-column headings, quantified achievements, and sector keywords calibrated for automated screening in West Africa & Europe.'
        : 'Titres structurés, réalisations chiffrées et mots-clés métiers calibrés pour passer les logiciels de tri ATS sans perte de lecture humaine.',
      highlight: isEn ? 'ATS readability verified · PDF & Word ready' : 'Lisibilité ATS validée · Formats PDF & Word prêts',
    },
    tone: {
      title: isEn ? 'Editorial & Tone Refinement' : 'Affinage rédactionnel & Ton',
      body: isEn
        ? 'Eliminated filler phrasing, tightened value propositions, and aligned vocabulary with senior decision-makers across Cotonou, Abidjan, and Dakar.'
        : 'Suppression des formules vagues, renforcement des arguments clés et adaptation au registre des décideurs à Cotonou, Abidjan et Dakar.',
      highlight: isEn ? 'Senior proofreading completed' : 'Relecture orthotypographique senior validée',
    },
    structure: {
      title: isEn ? 'Commercial Quote Layout' : 'Structure Devis & Proforma',
      body: isEn
        ? 'Clear line-item breakdown in FCFA, explicit delivery timeline (24h–48h), payment terms, and signature block ready for immediate client approval.'
        : 'Postes chiffrés en FCFA, délais explicites (24h–48h), modalités de règlement et bloc de validation prêts pour signature immédiate.',
      highlight: isEn ? 'Ready to send to client' : 'Document prêt à transmettre au client',
    },
  };

  const capabilities = [
    {
      icon: PenTool,
      title: isEn ? 'Web & Corporate Copywriting' : 'Rédaction web & corporate',
      desc: isEn
        ? 'Articles, landing pages, executive speeches, and formal letters crafted to match your exact audience.'
        : 'Articles, pages d’entreprise, discours et courriers officiels rédigés avec précision selon votre audience.',
    },
    {
      icon: Briefcase,
      title: isEn ? 'ATS-Optimized Resumes' : 'CV modernes compatibles ATS',
      desc: isEn
        ? 'Clean typography engineered to pass automated recruitment software while standing out to hiring managers.'
        : 'Mise en page claire conçue pour passer les logiciels de tri ATS et convaincre les recruteurs dès le premier coup d’œil.',
    },
    {
      icon: Receipt,
      title: isEn ? 'Itemized Quotes & Proformas' : 'Devis & proformas prêts à signer',
      desc: isEn
        ? 'Structured commercial proposals and itemized FCFA budgets that accelerate client approval.'
        : 'Propositions commerciales structurées et chiffrées en FCFA pour accélérer la signature de vos prospects.',
    },
    {
      icon: FileCheck2,
      title: isEn ? 'Senior Human Proofreading' : 'Relecture senior & ton maîtrisé',
      desc: isEn
        ? 'Every sentence is reviewed for spelling, clarity, and persuasive rhythm before delivery.'
        : 'Chaque phrase est relue et affinée sur le plan orthographique, syntaxique et argumentatif avant envoi.',
    },
    {
      icon: Clock,
      title: isEn ? 'Fast 24h–48h Turnaround' : 'Livraison rapide sous 24h à 48h',
      desc: isEn
        ? 'Receive ready-to-use high-definition PDF and editable Word files on a reliable schedule.'
        : 'Recevez vos livrables finalisés en PDF haute définition et Word modifiable dans des délais tenus.',
    },
    {
      icon: Globe,
      title: isEn ? 'Benin, West Africa & Global' : 'Bénin, Afrique de l’Ouest & Monde',
      desc: isEn
        ? 'Serving Cotonou, Abidjan, Dakar, Lomé, and international clients with seamless online coordination.'
        : 'Accompagnement fluide à Cotonou, Abidjan, Dakar, Lomé et à l’international, 100 % à distance.',
    },
  ];

  const regionalProof = [
    {
      name: 'Koffi A.',
      role: isEn ? 'Commercial Director · Cotonou' : 'Directeur commercial · Cotonou',
      service: 'Wemantche Devis',
      quote: isEn
        ? 'Our proforma templates and B2B offer decks were delivered in 36 hours with zero rework needed. Prospects reply noticeably faster.'
        : 'Nos modèles de proformas et notre offre B2B ont été livrés en 36h, clairs et immédiatement exploitables devant nos clients.',
    },
    {
      name: 'Aïssatou D.',
      role: isEn ? 'Finance Manager · Dakar' : 'Responsable financière · Dakar',
      service: 'Wemantche CV',
      quote: isEn
        ? 'My ATS resume and cover letter transformed my application callback rate across international NGOs within two weeks.'
        : 'Mon CV ATS et ma lettre de motivation ont débloqué plusieurs entretiens auprès d’organisations internationales en deux semaines.',
    },
    {
      name: 'Marc-Antoine K.',
      role: isEn ? 'Founder · Abidjan' : 'Dirigeant PME · Abidjan',
      service: 'Wemantche Rédaction',
      quote: isEn
        ? 'Ordering our website copy and corporate letters through redaction.wemantche.com was straightforward, crisp, and delivered on time.'
        : 'La rédaction de nos pages web et courriers officiels via redaction.wemantche.com a été fluide, rigoureuse et livrée dans les temps.',
    },
  ];

  return (
    <div className="min-h-screen bg-white text-[#1D0B3A]">
      {/* Strict 3-Zone Editorial Top Bar */}
      <header
        className={`sticky top-0 z-50 transition-[background-color,border-color] duration-200 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md border-b border-[#EFEAF6]'
            : 'bg-white/95 backdrop-blur-md border-b border-transparent'
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-18 flex items-center justify-between gap-8">
          {/* Zone 1: Brand mark + single-line wordmark */}
          <a
            href="#top"
            className="flex items-center gap-2.5 font-display text-lg font-extrabold tracking-tight text-[#1D0B3A] whitespace-nowrap shrink-0"
          >
            <img
              src="/assets/wemantche-logo.png"
              alt={`${t.brand.name} — ${t.brand.tagline}`}
              width={32}
              height={32}
              decoding="async"
              className="w-8 h-8 rounded-lg object-contain shrink-0"
            />
            <span>{t.brand.name}</span>
          </a>

          {/* Zone 2: Clean single-line text navigation links */}
          <nav
            aria-label={isEn ? 'Primary navigation' : 'Navigation principale'}
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5D5370]"
          >
            <a href="#agence" className="hover:text-[#1D0B3A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0">
              {t.nav.agency}
            </a>
            <a href="#services" className="hover:text-[#1D0B3A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0">
              {t.nav.services}
            </a>
            <a href="#methode" className="hover:text-[#1D0B3A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0">
              {t.nav.method}
            </a>
            <a href="#formules" className="hover:text-[#1D0B3A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0">
              {t.nav.offers}
            </a>
            <a href="#faq" className="hover:text-[#1D0B3A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0">
              {t.nav.faq}
            </a>
          </nav>

          {/* Zone 3: Single primary action button (Desktop) + Mobile menu toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => scrollToContact()}
              className="hidden md:inline-flex h-10 px-5 rounded-full bg-[#1D0B3A] hover:bg-[#31155F] text-white text-xs font-semibold items-center justify-center transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.nav.discoverServices}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
              className="md:hidden w-10 h-10 flex items-center justify-center rounded-full border border-[#E7DFF3] text-[#1D0B3A] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-[#EFEAF6] px-4 py-4 space-y-3 text-sm">
            <nav className="flex flex-col gap-2 font-medium text-[#1D0B3A]">
              <a href="#agence" onClick={() => setMobileMenuOpen(false)} className="py-1.5">
                {t.nav.agency}
              </a>
              <a href="#services" onClick={() => setMobileMenuOpen(false)} className="py-1.5">
                {t.nav.services}
              </a>
              <a href="#methode" onClick={() => setMobileMenuOpen(false)} className="py-1.5">
                {t.nav.method}
              </a>
              <a href="#formules" onClick={() => setMobileMenuOpen(false)} className="py-1.5">
                {t.nav.offers}
              </a>
              <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="py-1.5">
                {t.nav.faq}
              </a>
            </nav>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                scrollToContact();
              }}
              className="w-full h-11 rounded-full bg-[#1D0B3A] text-white text-xs font-semibold cursor-pointer"
            >
              {t.nav.discoverServices}
            </button>
          </div>
        )}
      </header>

      <main>
        {/* SECTION 1: Pure White Editorial Hero with Lavender Orbital Arc */}
        <section
          id="top"
          className="relative overflow-hidden bg-white pt-16 pb-20 sm:pt-24 sm:pb-28"
        >
          {/* Soft Lavender Concentric Orbital Ring & Crescent Arc */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[360px] h-[360px] sm:w-[540px] sm:h-[540px] rounded-full wm-hero-crescent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[480px] h-[480px] sm:w-[700px] sm:h-[700px] rounded-full border border-dashed border-[#E6DAF7]"
          />

          {/* Subtle Minimal Editorial Vector Doodles around Perimeter (Desktop) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 40 40"
            className="hidden lg:block pointer-events-none absolute top-20 left-[14%] w-8 h-8 text-[#9D62EE] wm-float-slow"
            fill="none"
          >
            <path d="M6 20L33 7L24 33L18 22L6 20Z" stroke="#1D0B3A" strokeWidth="1.8" strokeLinejoin="round" />
            <path d="M18 22L33 7" stroke="#9D62EE" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
          <svg
            aria-hidden="true"
            viewBox="0 0 40 40"
            className="hidden lg:block pointer-events-none absolute top-28 right-[15%] w-8 h-8 wm-float-slow"
            fill="none"
          >
            <path d="M29 7L33 11L15 29L8 31L10 24L29 7Z" stroke="#1D0B3A" strokeWidth="1.8" strokeLinejoin="round" />
            <path d="M24 12L28 16" stroke="#9D62EE" strokeWidth="1.8" />
          </svg>
          <svg
            aria-hidden="true"
            viewBox="0 0 36 36"
            className="hidden lg:block pointer-events-none absolute bottom-16 left-[19%] w-7 h-7"
            fill="none"
          >
            <rect x="7" y="5" width="22" height="26" rx="3" stroke="#1D0B3A" strokeWidth="1.7" />
            <path d="M12 13H24M12 19H21M12 24H17" stroke="#9D62EE" strokeWidth="1.7" strokeLinecap="round" />
          </svg>

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center wm-fade-up">
            <h1
              className="font-display font-bold tracking-tight text-[#1D0B3A] leading-[1.06]"
              style={{ fontSize: 'clamp(2.45rem, 5.2vw, 4.1rem)', textWrap: 'balance' }}
            >
              {isEn ? (
                <>
                  Copy that <span className="text-[#9D62EE]">persuades,</span>
                  <br />
                  resumes &amp; quotes <span className="text-[#9D62EE]">that win.</span>
                </>
              ) : (
                <>
                  Des écrits qui <span className="text-[#9D62EE]">convainquent,</span>
                  <br />
                  des CV &amp; devis <span className="text-[#9D62EE]">gagnants.</span>
                </>
              )}
            </h1>

            <p className="mt-6 text-sm sm:text-base text-[#5D5370] leading-relaxed max-w-xl mx-auto">
              {t.hero.subtitle}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => scrollToContact()}
                className="h-12 px-8 rounded-full bg-[#1D0B3A] hover:bg-[#31155F] text-white text-sm font-semibold inline-flex items-center justify-center transition-colors shadow-sm whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.hero.primaryCta}
              </button>
              <a
                href={REDACTION_PLATFORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-[#1D0B3A] hover:text-[#8146DC] inline-flex items-center gap-1.5 underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                <span>Wemantche Rédaction</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs font-medium text-[#5D5370]">
              <a
                href={REDACTION_PLATFORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#8146DC] transition-colors"
              >
                Wemantche Rédaction
              </a>
              <span aria-hidden="true">·</span>
              <span>Wemantche CV</span>
              <span aria-hidden="true">·</span>
              <span>Wemantche Devis</span>
              <span aria-hidden="true">·</span>
              <span>{isEn ? 'Benin, West Africa & Global' : 'Bénin, Afrique de l’Ouest & International'}</span>
            </div>
          </div>
        </section>

        {/* SECTION 2: Asymmetric Split Header + 6-Capability Minimal Grid */}
        <section id="agence" className="scroll-mt-24 max-w-6xl mx-auto px-4 sm:px-6 py-16 lg:py-24 border-t border-[#F2ECF8]">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <h2
                className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-[#1D0B3A] leading-[1.12]"
                style={{ textWrap: 'balance' }}
              >
                {isEn ? (
                  <>
                    How <span className="text-[#9D62EE]">WEMANTCHE</span> Sharpens Your Documents
                  </>
                ) : (
                  <>
                    Comment <span className="text-[#9D62EE]">WEMANTCHE</span> valorise vos écrits et dossiers
                  </>
                )}
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#5D5370] leading-relaxed max-w-xl">
                {t.bento.subtitle}
              </p>
              <div className="mt-6">
                <a
                  href="#services"
                  className="h-11 px-7 rounded-full bg-[#1D0B3A] hover:bg-[#31155F] text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center transition-colors whitespace-nowrap shrink-0"
                >
                  {isEn ? 'Explore 3 divisions' : 'Découvrir nos 3 pôles'}
                </a>
              </div>
            </div>

            {/* Minimal Editorial Pen-Writing SVG Accent matching Pwrite's Split Illustration */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end" aria-hidden="true">
              <div className="w-full max-w-xs rounded-[28px] bg-[#FAF2FF] p-8 flex items-center justify-center">
                <svg viewBox="0 0 220 140" className="w-full h-auto" fill="none">
                  <rect x="24" y="22" width="128" height="96" rx="12" fill="#FFFFFF" stroke="#E7D9FA" strokeWidth="1.5" />
                  <path d="M44 48H126" stroke="#1D0B3A" strokeWidth="3" strokeLinecap="round" />
                  <path d="M44 64H112" stroke="#9D62EE" strokeWidth="3" strokeLinecap="round" />
                  <path d="M44 80H98" stroke="#D9C7F5" strokeWidth="3" strokeLinecap="round" />
                  <path d="M44 96H86" stroke="#D9C7F5" strokeWidth="3" strokeLinecap="round" />
                  <path d="M188 18L202 32L144 90L124 96L130 76L188 18Z" fill="#9D62EE" stroke="#1D0B3A" strokeWidth="2" strokeLinejoin="round" />
                  <path d="M174 32L188 46" stroke="#1D0B3A" strokeWidth="2" />
                </svg>
              </div>
            </div>
          </div>

          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
            {capabilities.map((cap) => {
              const Icon = cap.icon;
              return (
                <div key={cap.title} className="space-y-2.5">
                  <div className="w-9 h-9 rounded-xl bg-[#FAF2FF] text-[#1D0B3A] flex items-center justify-center">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="font-display text-base font-bold text-[#1D0B3A]">
                    {cap.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5D5370] leading-relaxed">
                    {cap.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* SECTION 3: Spotlight 1 — Wemantche Rédaction (Portrait Left + Copy Right) */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 lg:py-20">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 relative flex justify-center">
              <div className="relative w-full max-w-md rounded-[28px] bg-white p-4">
                {!writerImgFailed ? (
                  <img
                    src={editorialWriterPortrait}
                    alt={isEn ? 'Wemantche Rédaction copywriting specialist' : 'Rédactrice professionnelle Wemantche Rédaction'}
                    width={720}
                    height={720}
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => setWriterImgFailed(true)}
                    className="w-full aspect-square object-cover rounded-[24px]"
                  />
                ) : (
                  <div className="w-full aspect-square rounded-[24px] bg-[#FAF2FF] flex flex-col items-center justify-center gap-3 text-[#1D0B3A]">
                    <FileText className="w-10 h-10 text-[#9D62EE]" />
                    <span className="font-display font-bold text-sm">Wemantche Rédaction</span>
                  </div>
                )}

                {/* Crisp Lavender Document Snippet matching Reference */}
                <div className="sm:absolute sm:bottom-6 sm:left-0 mt-4 sm:mt-0 w-full sm:w-56 rounded-2xl bg-[#9D62EE] text-white p-4 shadow-lg shadow-[#9D62EE]/25">
                  <div className="text-xs font-semibold leading-snug">
                    {isEn ? 'Web copy, articles & formal letters' : 'Rédaction web, articles & courriers pro'}
                  </div>
                  <div className="mt-2 text-[11px] text-white/85">
                    redaction.wemantche.com
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <h2
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#1D0B3A] leading-[1.12]"
                style={{ textWrap: 'balance' }}
              >
                {isEn ? (
                  <>
                    Dedicated <span className="text-[#9D62EE]">Copywriting</span> Platform
                  </>
                ) : (
                  <>
                    Plateforme <span className="text-[#9D62EE]">Rédaction Pro</span> &amp; Contenus
                  </>
                )}
              </h2>
              <p className="text-sm sm:text-base text-[#5D5370] leading-relaxed max-w-lg">
                {isEn
                  ? 'Order website pages, long-form articles, academic or business documents, and official correspondence directly through our dedicated Wemantche Rédaction platform.'
                  : 'Commandez vos articles de fond, textes de sites web, dossiers professionnels ou académiques et courriers officiels directement depuis notre plateforme dédiée Wemantche Rédaction.'}
              </p>
              <div className="pt-1">
                <a
                  href={REDACTION_PLATFORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-11 px-7 rounded-full bg-[#1D0B3A] hover:bg-[#31155F] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{isEn ? 'Open Wemantche Rédaction' : 'Accéder à la plateforme'}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: Spotlight 2 — Wemantche CV & Devis (Copy Left + Portrait & Toolbar Right) */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 lg:py-20">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-5 order-2 lg:order-1">
              <h2
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#1D0B3A] leading-[1.12]"
                style={{ textWrap: 'balance' }}
              >
                {isEn ? (
                  <>
                    Craft, Structure, and <span className="text-[#9D62EE]">Close Faster</span>
                  </>
                ) : (
                  <>
                    Rédiger, structurer et <span className="text-[#9D62EE]">convaincre plus vite</span>
                  </>
                )}
              </h2>
              <p className="text-sm sm:text-base text-[#5D5370] leading-relaxed max-w-lg">
                {isEn
                  ? 'From ATS-ready resumes and targeted cover letters to itemized FCFA client quotes and proforma invoices, our specialists deliver polished PDF and Word files within 24 to 48 hours.'
                  : 'Du CV optimisé ATS et sa lettre de motivation jusqu’aux devis et factures proformas chiffrés en FCFA, nos spécialistes livrent vos documents prêts à convaincre en 24 à 48h.'}
              </p>
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => scrollToContact('Wemantche CV / Devis')}
                  className="h-11 px-7 rounded-full bg-[#1D0B3A] hover:bg-[#31155F] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{isEn ? 'Request a resume or quote' : 'Commander un CV ou devis'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 relative flex justify-center order-1 lg:order-2">
              <div className="relative w-full max-w-md rounded-[28px] bg-white p-4">
                {!careerImgFailed ? (
                  <img
                    src={editorialCareerSpecialist}
                    alt={isEn ? 'Wemantche CV and quotes specialist' : 'Spécialiste CV ATS et devis WEMANTCHE'}
                    width={720}
                    height={720}
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => setCareerImgFailed(true)}
                    className="w-full aspect-square object-cover rounded-[24px]"
                  />
                ) : (
                  <div className="w-full aspect-square rounded-[24px] bg-[#EFF6FE] flex flex-col items-center justify-center gap-3 text-[#1D0B3A]">
                    <Briefcase className="w-10 h-10 text-[#3B76E1]" />
                    <span className="font-display font-bold text-sm">Wemantche CV &amp; Devis</span>
                  </div>
                )}

                {/* Sleek Document Formatting Card */}
                <div className="sm:absolute sm:bottom-5 sm:right-0 mt-4 sm:mt-0 w-full sm:w-64 rounded-2xl bg-[#9D62EE] text-white p-4 shadow-lg shadow-[#9D62EE]/25 space-y-2">
                  <div className="text-xs font-semibold">
                    {isEn ? 'ATS & Proforma Ready' : 'Structure ATS & Devis'}
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-white/90">
                    <span>PDF HD</span>
                    <span aria-hidden="true">·</span>
                    <span>Word (.docx)</span>
                    <span aria-hidden="true">·</span>
                    <span>24–48h</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 5: Interactive 3-Step Pastel Stacked Showcase */}
        <section id="methode" className="scroll-mt-24 max-w-6xl mx-auto px-4 sm:px-6 py-16 lg:py-24">
          <div className="text-center max-w-2xl mx-auto">
            <h2
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#1D0B3A]"
              style={{ textWrap: 'balance' }}
            >
              {isEn ? (
                <>
                  How <span className="text-[#9D62EE]">WEMANTCHE</span> works for you
                </>
              ) : (
                <>
                  Comment travailler avec <span className="text-[#9D62EE]">WEMANTCHE</span>
                </>
              )}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#5D5370]">
              {t.howItWorks.subtitle}
            </p>
          </div>

          <div className="mt-12 space-y-6">
            {/* Step 1 — Soft Lavender (#FAF2FF) with Interactive Tone Selector */}
            <div className="rounded-[28px] bg-[#FAF2FF] p-7 sm:p-11 grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-3">
                <div className="font-display text-4xl font-bold text-[#9D62EE] tabular-nums">1.</div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#1D0B3A] leading-tight">
                  {isEn ? 'Define your brief & tone' : 'Précisez votre besoin et votre ton'}
                </h3>
                <p className="text-xs sm:text-sm text-[#5D5370] leading-relaxed">
                  {t.howItWorks.steps[0].description}
                </p>
              </div>

              <div className="lg:col-span-7">
                <div className="rounded-2xl bg-white p-5 sm:p-6 shadow-sm border border-[#EFE3FC] space-y-4">
                  <div className="text-xs font-semibold text-[#5D5370]">
                    {isEn ? 'Select a target tone to preview:' : 'Choisissez un registre pour prévisualiser :'}
                  </div>
                  <p className="text-xs sm:text-sm text-[#1D0B3A] leading-relaxed min-h-[3.25rem]">
                    {isEn ? activeToneData.sampleEn : activeToneData.sampleFr}
                  </p>
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    {toneOptions.map((tone) => {
                      const active = activeTone === tone.id;
                      return (
                        <button
                          key={tone.id}
                          type="button"
                          onClick={() => setActiveTone(tone.id)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                            active
                              ? 'bg-[#9D62EE] text-white'
                              : 'bg-[#FAF2FF] text-[#1D0B3A] hover:bg-[#EFE2FC]'
                          }`}
                        >
                          {isEn ? tone.labelEn : tone.labelFr}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Step 2 — Soft Peach (#FDF4EE) with Interactive Deliverable Preview */}
            <div className="rounded-[28px] bg-[#FDF4EE] p-7 sm:p-11 grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-3">
                <div className="font-display text-4xl font-bold text-[#E48964] tabular-nums">2.</div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#1D0B3A] leading-tight">
                  {isEn ? 'Drafting, ATS & customization' : 'Rédaction, structure & sur-mesure'}
                </h3>
                <p className="text-xs sm:text-sm text-[#5D5370] leading-relaxed">
                  {t.howItWorks.steps[2].description}
                </p>
              </div>

              <div className="lg:col-span-7">
                <div className="rounded-2xl bg-white p-5 sm:p-6 shadow-sm border border-[#F7E3D7] space-y-4">
                  <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#FDF4EE] rounded-lg w-fit">
                    {(
                      [
                        { id: 'ats', label: isEn ? 'ATS Check' : 'Optimiser ATS' },
                        { id: 'tone', label: isEn ? 'Refine Tone' : 'Affiner le ton' },
                        { id: 'structure', label: isEn ? 'Quote Structure' : 'Chiffrer Devis' },
                      ] as const
                    ).map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setStepTwoMode(tab.id)}
                        className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                          stepTwoMode === tab.id
                            ? 'bg-white text-[#1D0B3A] shadow-xs'
                            : 'text-[#5D5370] hover:text-[#1D0B3A]'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  <div>
                    <div className="text-sm font-bold text-[#1D0B3A]">
                      {stepTwoSnippets[stepTwoMode].title}
                    </div>
                    <p className="mt-1.5 text-xs sm:text-sm text-[#5D5370] leading-relaxed">
                      {stepTwoSnippets[stepTwoMode].body}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-[#F7E3D7] flex items-center gap-2 text-xs font-semibold text-[#1FA866]">
                    <Check className="w-4 h-4 shrink-0" />
                    <span>{stepTwoSnippets[stepTwoMode].highlight}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 3 — Soft Sky Blue (#EFF6FE) with Motion Presentation Video */}
            <div className="rounded-[28px] bg-[#EFF6FE] p-7 sm:p-11 grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-3">
                <div className="font-display text-4xl font-bold text-[#4B8BF5] tabular-nums">3.</div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#1D0B3A] leading-tight">
                  {isEn ? 'Final PDF & Word in 24–48h' : 'Livraison PDF & Word sous 24–48h'}
                </h3>
                <p className="text-xs sm:text-sm text-[#5D5370] leading-relaxed">
                  {t.howItWorks.steps[3].description}
                </p>
              </div>

              <div className="lg:col-span-7">
                <div className="rounded-2xl bg-white border border-[#DCEAFD] overflow-hidden shadow-sm relative">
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

                  <div className="absolute bottom-3 right-3 z-20 flex items-center gap-2">
                    {hasActivatedSound && (
                      <button
                        type="button"
                        onClick={restartPromoVideo}
                        aria-label={isEn ? 'Restart video' : 'Recommencer la vidéo'}
                        className="h-9 w-9 rounded-full bg-[#1D0B3A]/85 hover:bg-[#1D0B3A] text-white flex items-center justify-center shadow-md transition-colors cursor-pointer"
                      >
                        <RotateCcw className="w-4 h-4" />
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={togglePromoPlay}
                      aria-label={
                        isPromoPlaying
                          ? isEn
                            ? 'Pause video'
                            : 'Mettre en pause'
                          : isEn
                            ? 'Play video'
                            : 'Lire la vidéo'
                      }
                      className="h-9 w-9 rounded-full bg-[#1D0B3A]/85 hover:bg-[#1D0B3A] text-white flex items-center justify-center shadow-md transition-colors cursor-pointer"
                    >
                      {isPromoPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
                    </button>

                    <button
                      type="button"
                      onClick={togglePromoSound}
                      className={`h-9 px-3.5 rounded-full text-xs font-semibold inline-flex items-center gap-2 shadow-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        isPromoMuted
                          ? 'bg-[#9D62EE] hover:bg-[#8146DC] text-white'
                          : 'bg-[#1D0B3A]/85 hover:bg-[#1D0B3A] text-white'
                      }`}
                    >
                      {isPromoMuted ? (
                        <>
                          <VolumeX className="w-3.5 h-3.5" />
                          <span>{isEn ? 'Enable sound' : 'Activer le son'}</span>
                        </>
                      ) : (
                        <>
                          <Volume2 className="w-3.5 h-3.5 text-emerald-300" />
                          <span>{isEn ? 'Sound on' : 'Son activé'}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 6: 3 Pastel Agency Divisions Showcase (Wemantche Rédaction, CV, Devis) */}
        <section id="services" className="scroll-mt-24 max-w-6xl mx-auto px-4 sm:px-6 py-16 lg:py-24 border-t border-[#F2ECF8]">
          <div className="text-center max-w-2xl mx-auto">
            <h2
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#1D0B3A]"
              style={{ textWrap: 'balance' }}
            >
              {isEn ? (
                <>
                  More impact across <span className="text-[#9D62EE]">every deliverable.</span>
                </>
              ) : (
                <>
                  Trois pôles experts pour <span className="text-[#9D62EE]">tous vos documents.</span>
                </>
              )}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#5D5370]">
              {t.servicesSection.subtitle}
            </p>
          </div>

          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {AGENCY_POLES.map((pole) => {
              const description = isEn ? pole.descriptionEn : pole.descriptionFr;
              const category = isEn ? pole.categoryEn : pole.categoryFr;
              const statusText = t.servicesSection.statusLabels[pole.status];
              return (
                <article
                  key={pole.id}
                  className={`${pole.pastelBg} rounded-[24px] p-7 flex flex-col justify-between text-center`}
                >
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-2xl bg-white mx-auto flex items-center justify-center shadow-xs">
                      {pole.id === 'redaction' && <FileText className={`w-5 h-5 ${pole.accentColor}`} />}
                      {pole.id === 'cv' && <Briefcase className={`w-5 h-5 ${pole.accentColor}`} />}
                      {pole.id === 'devis' && <Receipt className={`w-5 h-5 ${pole.accentColor}`} />}
                    </div>

                    <div className="flex items-center justify-center gap-2 text-xs text-[#5D5370]">
                      <span>{category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-[#1D0B3A]">{statusText}</span>
                    </div>

                    <h3 className="font-display text-xl font-bold text-[#1D0B3A]">
                      {pole.name}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#5D5370] leading-relaxed">
                      {description}
                    </p>
                  </div>

                  <div className="mt-7">
                    {pole.href ? (
                      <a
                        href={pole.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full h-11 rounded-full bg-[#1D0B3A] hover:bg-[#31155F] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                      >
                        <span>{isEn ? 'Open platform' : 'Accéder à la plateforme'}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => scrollToContact(pole.name)}
                        className="w-full h-11 rounded-full bg-[#1D0B3A] hover:bg-[#31155F] text-white text-xs font-semibold inline-flex items-center justify-center transition-colors cursor-pointer whitespace-nowrap"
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

        {/* SECTION 7: Transparent FCFA Packages + Regional Client Proof */}
        <section id="formules" className="scroll-mt-24 max-w-6xl mx-auto px-4 sm:px-6 py-16 lg:py-24 border-t border-[#F2ECF8]">
          <div className="text-center max-w-2xl mx-auto">
            <h2
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#1D0B3A]"
              style={{ textWrap: 'balance' }}
            >
              {isEn ? (
                <>
                  Transparent <span className="text-[#9D62EE]">Pricing</span> in FCFA
                </>
              ) : (
                <>
                  Formules claires &amp; <span className="text-[#9D62EE]">tarifs transparents</span>
                </>
              )}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#5D5370]">
              {t.offersSection.subtitle}
            </p>
            <p className="mt-1.5 text-xs text-[#7D7391]">
              {t.offersSection.note}
            </p>
          </div>

          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {AGENCY_OFFERS.map((offer) => {
              const offerName = isEn ? offer.nameEn : offer.nameFr;
              const features = isEn ? offer.featuresEn : offer.featuresFr;
              return (
                <article
                  key={offer.id}
                  className={`p-6 rounded-[24px] flex flex-col justify-between ${
                    offer.featured
                      ? 'bg-[#FAF2FF] border-2 border-[#9D62EE]'
                      : 'bg-white border border-[#EBE3F5]'
                  }`}
                >
                  <div>
                    <h3 className="text-sm font-bold text-[#1D0B3A]">
                      {offerName}
                    </h3>
                    <div className="mt-3 font-display text-2xl font-bold text-[#1D0B3A] tabular-nums">
                      {formatCurrency(offer.price, offer.currency, numLocale)}
                    </div>
                    <ul className="mt-5 space-y-2.5 text-xs text-[#5D5370]">
                      {features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-[#9D62EE] shrink-0 mt-0.5" />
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
                      className={`mt-6 w-full h-10 px-4 rounded-full text-xs font-semibold transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap ${
                        offer.featured
                          ? 'bg-[#1D0B3A] hover:bg-[#31155F] text-white'
                          : 'bg-[#FAF2FF] hover:bg-[#EFE2FC] text-[#1D0B3A]'
                      }`}
                    >
                      <span>{t.offersSection.selectButton}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => scrollToContact(offerName)}
                      className={`mt-6 w-full h-10 px-4 rounded-full text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        offer.featured
                          ? 'bg-[#1D0B3A] hover:bg-[#31155F] text-white'
                          : 'bg-[#FAF2FF] hover:bg-[#EFE2FC] text-[#1D0B3A]'
                      }`}
                    >
                      {t.offersSection.selectButton}
                    </button>
                  )}
                </article>
              );
            })}
          </div>

          {/* Grounded Regional Client Proof Strip (Cotonou, Dakar, Abidjan) */}
          <div className="mt-16 grid md:grid-cols-3 gap-6">
            {regionalProof.map((item) => (
              <div
                key={item.name}
                className="p-6 rounded-[20px] bg-white border border-[#EBE3F5] space-y-3"
              >
                <div className="flex items-center justify-between text-xs text-[#5D5370]">
                  <span className="font-bold text-[#1D0B3A]">{item.name}</span>
                  <span>{item.service}</span>
                </div>
                <p className="text-xs sm:text-sm text-[#5D5370] leading-relaxed">
                  “{item.quote}”
                </p>
                <div className="text-xs text-[#7D7391]">{item.role}</div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 8: Minimalist + / - Hairline FAQ Accordion */}
        <section id="faq" className="scroll-mt-24 max-w-3xl mx-auto px-4 sm:px-6 py-16 lg:py-20">
          <div className="text-center mb-10">
            <h2
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#1D0B3A]"
              style={{ textWrap: 'balance' }}
            >
              {isEn ? (
                <>
                  Frequently asked <span className="text-[#9D62EE]">Questions</span>
                </>
              ) : (
                <>
                  Questions <span className="text-[#9D62EE]">fréquentes</span>
                </>
              )}
            </h2>
            <p className="mt-2.5 text-sm text-[#5D5370]">
              {t.faqSection.subtitle}
            </p>
          </div>

          <div className="divide-y divide-[#EAE2F3] border-y border-[#EAE2F3]">
            {t.faqSection.items.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="font-display text-sm sm:text-base font-semibold text-[#1D0B3A]">
                      {item.question}
                    </span>
                    <span className="text-[#1D0B3A] shrink-0">
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="pb-5 text-sm text-[#5D5370] leading-relaxed">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* SECTION 9: Signature Lavender Bottom CTA Card (matching Pwrite #B484F6 block) */}
        <section id="contact" className="scroll-mt-24 max-w-6xl mx-auto px-4 sm:px-6 py-8">
          <div className="rounded-[28px] bg-[#B484F6] px-6 sm:px-14 py-14 sm:py-16 text-center">
            <h2
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#1D0B3A] max-w-xl mx-auto leading-[1.12]"
              style={{ textWrap: 'balance' }}
            >
              {t.bottomCta.title}
            </h2>
            <p className="mt-3 text-sm text-[#1D0B3A]/85 max-w-lg mx-auto">
              {t.bottomCta.subtitle}
            </p>

            {selectedSubject && !contactDone && (
              <div className="mt-4 text-xs font-semibold text-[#1D0B3A]">
                {isEn ? 'Selected request:' : 'Demande sélectionnée :'} {selectedSubject}
              </div>
            )}

            <form
              onSubmit={handleContactSubmit}
              className="mt-7 max-w-md mx-auto bg-white rounded-full p-1.5 flex items-center gap-2 shadow-md"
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
                className="flex-1 min-w-0 h-10 pl-4 pr-2 bg-transparent text-xs sm:text-sm text-[#1D0B3A] placeholder:text-[#7D7391] focus:outline-none"
              />
              <button
                type="submit"
                className="h-10 px-5 rounded-full bg-[#1D0B3A] hover:bg-[#31155F] text-white text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                {t.bottomCta.contactButton}
              </button>
            </form>

            {contactError && (
              <p className="mt-3 text-xs font-semibold text-[#1D0B3A]">
                {isEn ? 'Please enter a valid email address.' : 'Veuillez saisir une adresse e-mail valide.'}
              </p>
            )}

            {contactDone && (
              <p className="mt-3 text-xs font-semibold text-[#1D0B3A]">
                {t.bottomCta.contactSuccess}
                {selectedSubject ? ` (${selectedSubject})` : ''}
              </p>
            )}

            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-[#1D0B3A]/90">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5" />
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
                className="inline-flex items-center gap-1.5 underline underline-offset-4 hover:text-white transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp {t.footer.contactWhatsapp}</span>
              </a>
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5" />
                <span>{isEn ? 'Free custom quote' : 'Devis gratuit sans engagement'}</span>
              </span>
            </div>
          </div>
        </section>
      </main>

      {/* SECTION 10: Crisp White Minimal Footer with 2x3 Directional Strip */}
      <footer className="bg-white text-[#5D5370] pt-10 pb-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          {/* 2x3 Directional Arrow Link Strip matching Pwrite Footer */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-4 pb-10 border-b border-[#EAE2F3] text-xs sm:text-sm font-medium text-[#1D0B3A]">
            <a
              href={t.footer.contactWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 border-b border-[#F2ECF8] flex items-center justify-between hover:text-[#8146DC] transition-colors"
            >
              <span className="inline-flex items-center gap-2">
                <MessageCircle className="w-4 h-4 text-[#9D62EE]" />
                <span>WhatsApp · {t.footer.contactWhatsapp}</span>
              </span>
              <ArrowRight className="w-4 h-4 text-[#7D7391]" />
            </a>

            <a
              href={REDACTION_PLATFORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 border-b border-[#F2ECF8] flex items-center justify-between hover:text-[#8146DC] transition-colors"
            >
              <span className="inline-flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#9D62EE]" />
                <span>Wemantche Rédaction</span>
              </span>
              <ArrowRight className="w-4 h-4 text-[#7D7391]" />
            </a>

            <a
              href={t.footer.contactFacebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 border-b border-[#F2ECF8] flex items-center justify-between hover:text-[#8146DC] transition-colors"
            >
              <span className="inline-flex items-center gap-2">
                <Globe className="w-4 h-4 text-[#9D62EE]" />
                <span>{t.footer.contactFacebookLabel}</span>
              </span>
              <ArrowRight className="w-4 h-4 text-[#7D7391]" />
            </a>

            <a
              href={`mailto:${t.footer.contactEmail}`}
              className="py-2.5 border-b border-[#F2ECF8] flex items-center justify-between hover:text-[#8146DC] transition-colors"
            >
              <span className="inline-flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#9D62EE]" />
                <span>{t.footer.contactEmail}</span>
              </span>
              <ArrowRight className="w-4 h-4 text-[#7D7391]" />
            </a>

            <div className="py-2.5 border-b border-[#F2ECF8] flex items-center justify-between">
              <span className="inline-flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#9D62EE]" />
                <span>{t.footer.contactAddress}</span>
              </span>
              <span className="text-xs text-[#7D7391]">BJ</span>
            </div>

            <a
              href="#formules"
              className="py-2.5 border-b border-[#F2ECF8] flex items-center justify-between hover:text-[#8146DC] transition-colors"
            >
              <span className="inline-flex items-center gap-2">
                <Receipt className="w-4 h-4 text-[#9D62EE]" />
                <span>{t.nav.offers}</span>
              </span>
              <ArrowRight className="w-4 h-4 text-[#7D7391]" />
            </a>
          </div>

          <div className="pt-10 grid sm:grid-cols-2 lg:grid-cols-12 gap-8 text-xs">
            <div className="lg:col-span-5 space-y-3">
              <div className="flex items-center gap-2.5 font-display text-base font-extrabold text-[#1D0B3A]">
                <img
                  src="/assets/wemantche-logo.png"
                  alt={t.brand.name}
                  width={26}
                  height={26}
                  decoding="async"
                  className="w-6 h-6 rounded-md object-contain"
                />
                <span>{t.brand.name}</span>
              </div>
              <p className="text-[#5D5370] leading-relaxed max-w-sm">
                {t.footer.description}
              </p>
              <div className="text-[#5D5370]">
                <span className="font-semibold text-[#1D0B3A]">{t.footer.coverageTitle} :</span>{' '}
                <span>{t.footer.coverageValue}</span>
              </div>
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => setLocale(locale === 'fr' ? 'en' : 'fr')}
                  className="h-8 px-3 rounded-lg bg-[#FAF2FF] hover:bg-[#EFE2FC] text-xs font-semibold text-[#1D0B3A] inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>{locale === 'fr' ? 'FR / EN' : 'EN / FR'}</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-2 space-y-2.5">
              <div className="font-bold text-[#1D0B3A]">{t.nav.agency}</div>
              <ul className="space-y-2">
                <li>
                  <a href="#agence" className="hover:text-[#1D0B3A] transition-colors">
                    {t.nav.agency}
                  </a>
                </li>
                <li>
                  <a href="#methode" className="hover:text-[#1D0B3A] transition-colors">
                    {t.nav.method}
                  </a>
                </li>
                <li>
                  <a href="#formules" className="hover:text-[#1D0B3A] transition-colors">
                    {t.nav.offers}
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-[#1D0B3A] transition-colors">
                    {t.nav.faq}
                  </a>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-3 space-y-2.5">
              <div className="font-bold text-[#1D0B3A]">{t.footer.polesTitle}</div>
              <ul className="space-y-2">
                <li>
                  <a
                    href={REDACTION_PLATFORM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#1D0B3A] transition-colors inline-flex items-center gap-1"
                  >
                    <span>Wemantche Rédaction</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToContact('Wemantche CV')}
                    className="hover:text-[#1D0B3A] transition-colors cursor-pointer"
                  >
                    Wemantche CV
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToContact('Wemantche Devis')}
                    className="hover:text-[#1D0B3A] transition-colors cursor-pointer"
                  >
                    Wemantche Devis
                  </button>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-2 space-y-2.5">
              <div className="font-bold text-[#1D0B3A]">{t.footer.contactTitle}</div>
              <ul className="space-y-2">
                <li>{t.footer.contactWhatsapp}</li>
                <li>
                  <a href={`mailto:${t.footer.contactEmail}`} className="hover:text-[#1D0B3A] transition-colors">
                    {t.footer.contactEmail}
                  </a>
                </li>
                <li>{t.footer.contactAddress}</li>
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-[#EAE2F3] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#7D7391]">
            <div>{t.footer.copyright}</div>
            <div className="flex flex-wrap items-center gap-5">
              <a href="#agence" className="hover:text-[#1D0B3A]">
                {t.footer.legalLinks.terms}
              </a>
              <a href="#agence" className="hover:text-[#1D0B3A]">
                {t.footer.legalLinks.privacy}
              </a>
              <span>{t.footer.legalLinks.quality}</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
