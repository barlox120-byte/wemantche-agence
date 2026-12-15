import { useEffect, useState } from 'react';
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

type ToneId = 'formal' | 'persuasive' | 'executive' | 'commercial';
type StepTwoMode = 'ats' | 'tone' | 'structure';
type DeliveryPackId = 'cv' | 'devis' | 'redaction';
type DeliveryFormatId = 'pdf' | 'docx';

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
    pastelBg: 'bg-[#EFF6FE]',
    accentColor: 'text-[#0B56A4]',
    barColor: 'bg-[#0B56A4]',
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

  // Interactive Step 1 state
  const [activeTone, setActiveTone] = useState<ToneId>('persuasive');
  // Interactive Step 2 state
  const [stepTwoMode, setStepTwoMode] = useState<StepTwoMode>('ats');
  // Interactive Step 3 deliverable preview state
  const [activePack, setActivePack] = useState<DeliveryPackId>('cv');
  const [activeFormat, setActiveFormat] = useState<DeliveryFormatId>('pdf');

  // Image fallback state (Zero-Broken-Image Policy)
  const [writerImgFailed, setWriterImgFailed] = useState(false);
  const [careerImgFailed, setCareerImgFailed] = useState(false);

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

  const stepThreePacks: Record<
    DeliveryPackId,
    {
      tabLabel: string;
      division: string;
      title: string;
      fileBase: string;
      sla: string;
      pdfSpecs: string;
      docxSpecs: string;
      items: string[];
      subject: string;
    }
  > = {
    cv: {
      tabLabel: isEn ? 'ATS Resume' : 'CV & Lettre',
      division: 'Wemantche CV',
      title: isEn ? 'Executive Career Pack' : 'Dossier Carrière & ATS',
      fileBase: 'wemantche-dossier-cv',
      sla: '24h–48h',
      pdfSpecs: isEn
        ? 'Print-ready vector layout · 2 pages · ATS readable'
        : 'Mise en page vectorielle · 2 pages · Compatible ATS',
      docxSpecs: isEn
        ? 'Editable Microsoft Word styles · Embedded typography'
        : 'Styles Word modifiables · Polices et marges calibrées',
      items: isEn
        ? [
            'ATS-compatible hierarchy with quantified career impact',
            'Matching cover letter tailored to your target employer',
            'Two rounds of direct revisions included via WhatsApp',
          ]
        : [
            'Hiérarchie compatible ATS et réalisations chiffrées',
            'Lettre de motivation ciblée alignée sur votre poste',
            'Deux retouches directes incluses sous 24h sur WhatsApp',
          ],
      subject: 'Wemantche CV',
    },
    devis: {
      tabLabel: isEn ? 'Proforma Quote' : 'Devis Proforma',
      division: 'Wemantche Devis',
      title: isEn ? 'Client Proposal & Proforma' : 'Proposition & Proforma B2B',
      fileBase: 'wemantche-devis-proforma',
      sla: '24h',
      pdfSpecs: isEn
        ? 'Client-ready signature sheet · FCFA / EUR totals'
        : 'Document prêt à signer · Totaux FCFA / EUR vérifiés',
      docxSpecs: isEn
        ? 'Reusable editable template for future client bids'
        : 'Modèle réutilisable avec tableaux et mentions intégrées',
      items: isEn
        ? [
            'Clear line-item scope, deliverables, and milestone schedule',
            'Transparent payment terms and legal validity notices',
            'Clean brand header calibrated for SMEs and institutions',
          ]
        : [
            'Postes détaillés, livrables et calendrier d’exécution',
            'Conditions de règlement et mentions commerciales claires',
            'En-tête professionnel structuré pour PME et institutions',
          ],
      subject: 'Wemantche Devis',
    },
    redaction: {
      tabLabel: isEn ? 'Editorial Copy' : 'Rédaction Web',
      division: 'Wemantche Rédaction',
      title: isEn ? 'Publication & Copy Pack' : 'Pack Contenu & Courrier',
      fileBase: 'wemantche-redaction-pro',
      sla: '24h–48h',
      pdfSpecs: isEn
        ? 'Clean editorial layout · Verified facts & structure'
        : 'Mise en page éditoriale · Structure et relecture double',
      docxSpecs: isEn
        ? 'Ready for WordPress, LinkedIn, or institutional press'
        : 'Prêt à copier-coller pour site web, presse ou courrier',
      items: isEn
        ? [
            'SEO-structured headings, metadata, and conversion copy',
            'Double proofreading for French & English clarity',
            'Direct ordering and follow-up via redaction.wemantche.com',
          ]
        : [
            'Titres optimisés SEO, accroches et appels à l’action clairs',
            'Double relecture orthotypographique en français ou anglais',
            'Suivi fluide en ligne ou via redaction.wemantche.com',
          ],
      subject: 'Wemantche Rédaction',
    },
  };

  const activePackData = stepThreePacks[activePack];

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
    <div className="min-h-screen bg-white text-[#050A38]">
      {/* Strict 3-Zone Editorial Top Bar */}
      <header
        className={`sticky top-0 z-50 transition-[background-color,border-color] duration-200 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md border-b border-[#E5EEFB]'
            : 'bg-white/95 backdrop-blur-md border-b border-transparent'
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-18 flex items-center justify-between gap-8">
          {/* Zone 1: Brand mark + single-line wordmark */}
          <a
            href="#top"
            className="flex items-center gap-2.5 font-display text-lg font-extrabold tracking-tight text-[#050A38] whitespace-nowrap shrink-0"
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
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4B5675]"
          >
            <a href="#agence" className="hover:text-[#050A38] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0">
              {t.nav.agency}
            </a>
            <a href="#services" className="hover:text-[#050A38] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0">
              {t.nav.services}
            </a>
            <a href="#methode" className="hover:text-[#050A38] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0">
              {t.nav.method}
            </a>
            <a href="#faq" className="hover:text-[#050A38] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0">
              {t.nav.faq}
            </a>
          </nav>

          {/* Zone 3: Single primary action button (Desktop) + Mobile menu toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => scrollToContact()}
              className="hidden md:inline-flex h-10 px-5 rounded-full bg-[#050A38] hover:bg-[#0D1A5E] hover:-translate-y-0.5 active:scale-[0.98] text-white text-xs font-semibold items-center justify-center transition-all whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.nav.discoverServices}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
              className="md:hidden w-10 h-10 flex items-center justify-center rounded-full border border-[#DCE7F8] text-[#050A38] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-[#E5EEFB] px-4 py-4 space-y-3 text-sm wm-fade-up">
            <nav className="flex flex-col gap-2 font-medium text-[#050A38]">
              <a href="#agence" onClick={() => setMobileMenuOpen(false)} className="py-1.5">
                {t.nav.agency}
              </a>
              <a href="#services" onClick={() => setMobileMenuOpen(false)} className="py-1.5">
                {t.nav.services}
              </a>
              <a href="#methode" onClick={() => setMobileMenuOpen(false)} className="py-1.5">
                {t.nav.method}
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
              className="w-full h-11 rounded-full bg-[#050A38] text-white text-xs font-semibold cursor-pointer"
            >
              {t.nav.discoverServices}
            </button>
          </div>
        )}
      </header>

      <main>
        {/* SECTION 1: Pure White Editorial Hero with WEMANTCHE Sapphire Orbital Arc */}
        <section
          id="top"
          className="relative overflow-hidden bg-white pt-16 pb-20 sm:pt-24 sm:pb-28"
        >
          {/* Soft Sapphire Concentric Orbital Ring & Crescent Arc */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[360px] h-[360px] sm:w-[540px] sm:h-[540px] rounded-full wm-hero-crescent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[480px] h-[480px] sm:w-[700px] sm:h-[700px] rounded-full border border-dashed border-[#D6E5FC] wm-spin-slow"
          />

          {/* Subtle Minimal Editorial Vector Doodles around Perimeter (Desktop) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 40 40"
            className="hidden lg:block pointer-events-none absolute top-20 left-[14%] w-8 h-8 wm-float-slow"
            fill="none"
          >
            <path d="M6 20L33 7L24 33L18 22L6 20Z" stroke="#050A38" strokeWidth="1.8" strokeLinejoin="round" />
            <path d="M18 22L33 7" stroke="#0B56A4" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
          <svg
            aria-hidden="true"
            viewBox="0 0 40 40"
            className="hidden lg:block pointer-events-none absolute top-28 right-[15%] w-8 h-8 wm-float-reverse"
            fill="none"
          >
            <path d="M29 7L33 11L15 29L8 31L10 24L29 7Z" stroke="#050A38" strokeWidth="1.8" strokeLinejoin="round" />
            <path d="M24 12L28 16" stroke="#0B56A4" strokeWidth="1.8" />
          </svg>
          <svg
            aria-hidden="true"
            viewBox="0 0 36 36"
            className="hidden lg:block pointer-events-none absolute bottom-16 left-[19%] w-7 h-7 wm-float-slow"
            fill="none"
          >
            <rect x="7" y="5" width="22" height="26" rx="3" stroke="#050A38" strokeWidth="1.7" />
            <path d="M12 13H24M12 19H21M12 24H17" stroke="#0B56A4" strokeWidth="1.7" strokeLinecap="round" />
          </svg>

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
            <h1
              className="font-display font-bold tracking-tight text-[#050A38] leading-[1.06] wm-fade-up"
              style={{ fontSize: 'clamp(2.45rem, 5.2vw, 4.1rem)', textWrap: 'balance' }}
            >
              {isEn ? (
                <>
                  Copy that <span className="text-[#0B56A4]">persuades,</span>
                  <br />
                  resumes &amp; quotes <span className="text-[#0B56A4]">that win.</span>
                </>
              ) : (
                <>
                  Des écrits qui <span className="text-[#0B56A4]">convainquent,</span>
                  <br />
                  des CV &amp; devis <span className="text-[#0B56A4]">gagnants.</span>
                </>
              )}
            </h1>

            <p className="mt-6 text-sm sm:text-base text-[#4B5675] leading-relaxed max-w-xl mx-auto wm-fade-up-delay">
              {t.hero.subtitle}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 wm-fade-up-delay-2">
              <button
                type="button"
                onClick={() => scrollToContact()}
                className="h-12 px-8 rounded-full bg-[#050A38] hover:bg-[#0D1A5E] hover:-translate-y-0.5 active:scale-[0.98] text-white text-sm font-semibold inline-flex items-center justify-center transition-all shadow-sm whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.hero.primaryCta}
              </button>
              <a
                href={REDACTION_PLATFORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group text-sm font-semibold text-[#050A38] hover:text-[#0B56A4] inline-flex items-center gap-1.5 underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                <span>Wemantche Rédaction</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs font-medium text-[#4B5675] wm-fade-up-delay-2">
              <a
                href={REDACTION_PLATFORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#0B56A4] transition-colors"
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
        <section id="agence" className="scroll-mt-24 max-w-6xl mx-auto px-4 sm:px-6 py-16 lg:py-24 border-t border-[#EBF1FA]">
          <div data-reveal className="wm-reveal grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <h2
                className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-[#050A38] leading-[1.12]"
                style={{ textWrap: 'balance' }}
              >
                {isEn ? (
                  <>
                    How <span className="text-[#0B56A4]">WEMANTCHE</span> Sharpens Your Documents
                  </>
                ) : (
                  <>
                    Comment <span className="text-[#0B56A4]">WEMANTCHE</span> valorise vos écrits et dossiers
                  </>
                )}
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#4B5675] leading-relaxed max-w-xl">
                {t.bento.subtitle}
              </p>
              <div className="mt-6">
                <a
                  href="#services"
                  className="h-11 px-7 rounded-full bg-[#050A38] hover:bg-[#0D1A5E] hover:-translate-y-0.5 active:scale-[0.98] text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center transition-all whitespace-nowrap shrink-0"
                >
                  {isEn ? 'Explore 3 divisions' : 'Découvrir nos 3 pôles'}
                </a>
              </div>
            </div>

            {/* Minimal Editorial Pen-Writing SVG Accent in WEMANTCHE Ice & Sapphire */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end" aria-hidden="true">
              <div className="w-full max-w-xs rounded-[28px] bg-[#EFF6FE] p-8 flex items-center justify-center">
                <svg viewBox="0 0 220 140" className="w-full h-auto" fill="none">
                  <rect x="24" y="22" width="128" height="96" rx="12" fill="#FFFFFF" stroke="#D3E4FC" strokeWidth="1.5" />
                  <path d="M44 48H126" stroke="#050A38" strokeWidth="3" strokeLinecap="round" />
                  <path d="M44 64H112" stroke="#0B56A4" strokeWidth="3" strokeLinecap="round" />
                  <path d="M44 80H98" stroke="#BFD8FB" strokeWidth="3" strokeLinecap="round" />
                  <path d="M44 96H86" stroke="#BFD8FB" strokeWidth="3" strokeLinecap="round" />
                  <g className="wm-pen-write">
                    <path d="M188 18L202 32L144 90L124 96L130 76L188 18Z" fill="#0B56A4" stroke="#050A38" strokeWidth="2" strokeLinejoin="round" />
                    <path d="M174 32L188 46" stroke="#050A38" strokeWidth="2" />
                  </g>
                </svg>
              </div>
            </div>
          </div>

          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
            {capabilities.map((cap, index) => {
              const Icon = cap.icon;
              return (
                <div
                  key={cap.title}
                  data-reveal
                  style={{ transitionDelay: `${index * 65}ms` }}
                  className="wm-reveal group space-y-2.5 rounded-2xl p-3 -m-3 hover:bg-[#F5F9FF] transition-colors duration-200"
                >
                  <div className="w-9 h-9 rounded-xl bg-[#EFF6FE] text-[#0B56A4] flex items-center justify-center transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-3">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="font-display text-base font-bold text-[#050A38]">
                    {cap.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4B5675] leading-relaxed">
                    {cap.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* SECTION 3: Spotlight 1 — Wemantche Rédaction (Portrait Left + Copy Right) */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 lg:py-20">
          <div data-reveal className="wm-reveal grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 relative flex justify-center">
              <div className="group relative w-full max-w-md rounded-[28px] bg-white p-4">
                {!writerImgFailed ? (
                  <div className="overflow-hidden rounded-[24px]">
                    <img
                      src={wemantcheWriterBlue}
                      alt={isEn ? 'Wemantche Rédaction copywriting specialist' : 'Rédactrice professionnelle Wemantche Rédaction'}
                      width={720}
                      height={720}
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() => setWriterImgFailed(true)}
                      className="w-full aspect-square object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                ) : (
                  <div className="w-full aspect-square rounded-[24px] bg-[#EFF6FE] flex flex-col items-center justify-center gap-3 text-[#050A38]">
                    <FileText className="w-10 h-10 text-[#0B56A4]" />
                    <span className="font-display font-bold text-sm">Wemantche Rédaction</span>
                  </div>
                )}

                {/* Crisp Sapphire Brand Snippet */}
                <div className="sm:absolute sm:bottom-6 sm:left-0 mt-4 sm:mt-0 w-full sm:w-56 rounded-2xl bg-[#0B56A4] text-white p-4 shadow-lg shadow-[#0B56A4]/25 wm-float-card">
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
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#050A38] leading-[1.12]"
                style={{ textWrap: 'balance' }}
              >
                {isEn ? (
                  <>
                    Dedicated <span className="text-[#0B56A4]">Copywriting</span> Platform
                  </>
                ) : (
                  <>
                    Plateforme <span className="text-[#0B56A4]">Rédaction Pro</span> &amp; Contenus
                  </>
                )}
              </h2>
              <p className="text-sm sm:text-base text-[#4B5675] leading-relaxed max-w-lg">
                {isEn
                  ? 'Order website pages, long-form articles, academic or business documents, and official correspondence directly through our dedicated Wemantche Rédaction platform.'
                  : 'Commandez vos articles de fond, textes de sites web, dossiers professionnels ou académiques et courriers officiels directement depuis notre plateforme dédiée Wemantche Rédaction.'}
              </p>
              <div className="pt-1">
                <a
                  href={REDACTION_PLATFORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group h-11 px-7 rounded-full bg-[#050A38] hover:bg-[#0D1A5E] hover:-translate-y-0.5 active:scale-[0.98] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-all whitespace-nowrap shrink-0"
                >
                  <span>{isEn ? 'Open Wemantche Rédaction' : 'Accéder à la plateforme'}</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: Spotlight 2 — Wemantche CV & Devis (Copy Left + Portrait & Toolbar Right) */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 lg:py-20">
          <div data-reveal className="wm-reveal grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-5 order-2 lg:order-1">
              <h2
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#050A38] leading-[1.12]"
                style={{ textWrap: 'balance' }}
              >
                {isEn ? (
                  <>
                    Craft, Structure, and <span className="text-[#0B56A4]">Close Faster</span>
                  </>
                ) : (
                  <>
                    Rédiger, structurer et <span className="text-[#0B56A4]">convaincre plus vite</span>
                  </>
                )}
              </h2>
              <p className="text-sm sm:text-base text-[#4B5675] leading-relaxed max-w-lg">
                {isEn
                  ? 'From ATS-ready resumes and targeted cover letters to itemized FCFA client quotes and proforma invoices, our specialists deliver polished PDF and Word files within 24 to 48 hours.'
                  : 'Du CV optimisé ATS et sa lettre de motivation jusqu’aux devis et factures proformas chiffrés en FCFA, nos spécialistes livrent vos documents prêts à convaincre en 24 à 48h.'}
              </p>
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => scrollToContact('Wemantche CV / Devis')}
                  className="group h-11 px-7 rounded-full bg-[#050A38] hover:bg-[#0D1A5E] hover:-translate-y-0.5 active:scale-[0.98] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-all whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{isEn ? 'Request a resume or quote' : 'Commander un CV ou devis'}</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 relative flex justify-center order-1 lg:order-2">
              <div className="group relative w-full max-w-md rounded-[28px] bg-white p-4">
                {!careerImgFailed ? (
                  <div className="overflow-hidden rounded-[24px]">
                    <img
                      src={editorialCareerSpecialist}
                      alt={isEn ? 'Wemantche CV and quotes specialist' : 'Spécialiste CV ATS et devis WEMANTCHE'}
                      width={720}
                      height={720}
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() => setCareerImgFailed(true)}
                      className="w-full aspect-square object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                ) : (
                  <div className="w-full aspect-square rounded-[24px] bg-[#EFF6FE] flex flex-col items-center justify-center gap-3 text-[#050A38]">
                    <Briefcase className="w-10 h-10 text-[#0B56A4]" />
                    <span className="font-display font-bold text-sm">Wemantche CV &amp; Devis</span>
                  </div>
                )}

                {/* Sleek Document Formatting Card */}
                <div className="sm:absolute sm:bottom-5 sm:right-0 mt-4 sm:mt-0 w-full sm:w-64 rounded-2xl bg-[#050A38] text-white p-4 shadow-lg shadow-[#050A38]/20 space-y-2 wm-float-card">
                  <div className="text-xs font-semibold">
                    {isEn ? 'ATS & Proforma Ready' : 'Structure ATS & Devis'}
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-white/85">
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

        {/* SECTION 5: Interactive 3-Step Stacked Showcase */}
        <section id="methode" className="scroll-mt-24 max-w-6xl mx-auto px-4 sm:px-6 py-16 lg:py-24">
          <div data-reveal className="wm-reveal text-center max-w-2xl mx-auto">
            <h2
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#050A38]"
              style={{ textWrap: 'balance' }}
            >
              {isEn ? (
                <>
                  How <span className="text-[#0B56A4]">WEMANTCHE</span> works for you
                </>
              ) : (
                <>
                  Comment travailler avec <span className="text-[#0B56A4]">WEMANTCHE</span>
                </>
              )}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#4B5675]">
              {t.howItWorks.subtitle}
            </p>
          </div>

          <div className="mt-12 space-y-6">
            {/* Step 1 — Soft Sapphire Ice (#EFF6FE) with Interactive Tone Selector */}
            <div data-reveal className="wm-reveal rounded-[28px] bg-[#EFF6FE] p-7 sm:p-11 grid lg:grid-cols-12 gap-8 items-center transition-transform duration-300 hover:-translate-y-1">
              <div className="lg:col-span-5 space-y-3">
                <div className="font-display text-4xl font-bold text-[#0B56A4] tabular-nums">1.</div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#050A38] leading-tight">
                  {isEn ? 'Define your brief & tone' : 'Précisez votre besoin et votre ton'}
                </h3>
                <p className="text-xs sm:text-sm text-[#4B5675] leading-relaxed">
                  {t.howItWorks.steps[0].description}
                </p>
              </div>

              <div className="lg:col-span-7">
                <div className="rounded-2xl bg-white p-5 sm:p-6 shadow-sm border border-[#DCE9FD] space-y-4">
                  <div className="text-xs font-semibold text-[#4B5675]">
                    {isEn ? 'Select a target tone to preview:' : 'Choisissez un registre pour prévisualiser :'}
                  </div>
                  <p key={activeTone} className="text-xs sm:text-sm text-[#050A38] leading-relaxed min-h-[3.25rem] wm-fade-up">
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
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all active:scale-95 cursor-pointer whitespace-nowrap shrink-0 ${
                            active
                              ? 'bg-[#0B56A4] text-white shadow-xs'
                              : 'bg-[#EFF6FE] text-[#050A38] hover:bg-[#DFECFD]'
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

            {/* Step 2 — Soft Emerald Mint (#ECFDF5) with Interactive Deliverable Preview */}
            <div data-reveal className="wm-reveal rounded-[28px] bg-[#ECFDF5] p-7 sm:p-11 grid lg:grid-cols-12 gap-8 items-center transition-transform duration-300 hover:-translate-y-1">
              <div className="lg:col-span-5 space-y-3">
                <div className="font-display text-4xl font-bold text-[#059669] tabular-nums">2.</div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#050A38] leading-tight">
                  {isEn ? 'Drafting, ATS & customization' : 'Rédaction, structure & sur-mesure'}
                </h3>
                <p className="text-xs sm:text-sm text-[#4B5675] leading-relaxed">
                  {t.howItWorks.steps[2].description}
                </p>
              </div>

              <div className="lg:col-span-7">
                <div className="rounded-2xl bg-white p-5 sm:p-6 shadow-sm border border-[#D1FAE5] space-y-4">
                  <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#ECFDF5] rounded-lg w-fit">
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
                        className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all active:scale-95 cursor-pointer whitespace-nowrap shrink-0 ${
                          stepTwoMode === tab.id
                            ? 'bg-white text-[#050A38] shadow-xs'
                            : 'text-[#4B5675] hover:text-[#050A38]'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  <div key={stepTwoMode} className="wm-fade-up">
                    <div className="text-sm font-bold text-[#050A38]">
                      {stepTwoSnippets[stepTwoMode].title}
                    </div>
                    <p className="mt-1.5 text-xs sm:text-sm text-[#4B5675] leading-relaxed">
                      {stepTwoSnippets[stepTwoMode].body}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-[#D1FAE5] flex items-center gap-2 text-xs font-semibold text-[#059669]">
                    <Check className="w-4 h-4 shrink-0" />
                    <span>{stepTwoSnippets[stepTwoMode].highlight}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 3 — Soft Indigo Ice (#EEF2FF) with Motion Presentation Video */}
            <div data-reveal className="wm-reveal rounded-[28px] bg-[#EEF2FF] p-7 sm:p-11 grid lg:grid-cols-12 gap-8 items-center transition-transform duration-300 hover:-translate-y-1">
              <div className="lg:col-span-5 space-y-3">
                <div className="font-display text-4xl font-bold text-[#4F46E5] tabular-nums">3.</div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#050A38] leading-tight">
                  {isEn ? 'Final PDF & Word in 24–48h' : 'Livraison PDF & Word sous 24–48h'}
                </h3>
                <p className="text-xs sm:text-sm text-[#4B5675] leading-relaxed">
                  {t.howItWorks.steps[3].description}
                </p>
              </div>

              <div className="lg:col-span-7">
                <div className="rounded-2xl bg-white p-5 sm:p-6 shadow-sm border border-[#DCE4FE] space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-1 p-1 bg-[#EEF2FF] rounded-lg">
                      {(['cv', 'devis', 'redaction'] as const).map((packId) => {
                        const active = activePack === packId;
                        return (
                          <button
                            key={packId}
                            type="button"
                            onClick={() => setActivePack(packId)}
                            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all active:scale-95 cursor-pointer whitespace-nowrap shrink-0 ${
                              active
                                ? 'bg-white text-[#050A38] shadow-xs'
                                : 'text-[#4B5675] hover:text-[#050A38]'
                            }`}
                          >
                            {stepThreePacks[packId].tabLabel}
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex items-center gap-1 p-1 bg-[#F4F7FC] rounded-lg">
                      {(['pdf', 'docx'] as const).map((fmt) => {
                        const active = activeFormat === fmt;
                        return (
                          <button
                            key={fmt}
                            type="button"
                            onClick={() => setActiveFormat(fmt)}
                            className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                              active
                                ? 'bg-[#050A38] text-white'
                                : 'text-[#4B5675] hover:text-[#050A38]'
                            }`}
                          >
                            {fmt === 'pdf' ? 'PDF HD' : 'Word (.docx)'}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div key={`${activePack}-${activeFormat}`} className="pt-4 border-t border-[#DCE4FE] space-y-4 wm-fade-up">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-[#EFF6FE] flex items-center justify-center shrink-0">
                          <svg width="24" height="18" viewBox="0 0 28 20" fill="none" aria-hidden="true">
                            <path d="M2 16L6.5 4L11 11.5L15.5 4L20 16" stroke="#0B56A4" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M8 4L12.5 16L17 8.5L21.5 16L26 4" stroke="#050A38" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </div>
                        <div>
                          <div className="text-sm font-bold text-[#050A38]">{activePackData.title}</div>
                          <div className="mt-0.5 text-xs text-[#4B5675] flex flex-wrap items-center gap-1.5">
                            <span className="font-mono text-[#0B56A4]">
                              {activePackData.fileBase}.{activeFormat}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{activeFormat === 'pdf' ? activePackData.pdfSpecs : activePackData.docxSpecs}</span>
                          </div>
                        </div>
                      </div>

                      <div className="text-xs font-semibold text-[#4F46E5] tabular-nums whitespace-nowrap shrink-0">
                        {activePackData.division} · {activePackData.sla}
                      </div>
                    </div>

                    <ul className="space-y-2.5 pt-1">
                      {activePackData.items.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#050A38]">
                          <Check className="w-4 h-4 text-[#0B56A4] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-3 border-t border-[#DCE4FE] flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs text-[#4B5675]">
                      {isEn ? 'PDF + editable Word included' : 'Fichiers PDF + Word éditable inclus'}
                    </span>
                    <button
                      type="button"
                      onClick={() => scrollToContact(activePackData.subject)}
                      className="h-9 px-4 rounded-full bg-[#050A38] hover:bg-[#0D1A5E] active:scale-[0.98] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <span>{isEn ? 'Order this deliverable' : 'Commander ce livrable'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 6: 3 Official WEMANTCHE Divisions Showcase */}
        <section id="services" className="scroll-mt-24 max-w-6xl mx-auto px-4 sm:px-6 py-16 lg:py-24 border-t border-[#EBF1FA]">
          <div data-reveal className="wm-reveal text-center max-w-2xl mx-auto">
            <h2
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#050A38]"
              style={{ textWrap: 'balance' }}
            >
              {isEn ? (
                <>
                  More impact across <span className="text-[#0B56A4]">every deliverable.</span>
                </>
              ) : (
                <>
                  Trois pôles experts pour <span className="text-[#0B56A4]">tous vos documents.</span>
                </>
              )}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#4B5675]">
              {t.servicesSection.subtitle}
            </p>
          </div>

          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {AGENCY_POLES.map((pole, index) => {
              const description = isEn ? pole.descriptionEn : pole.descriptionFr;
              const category = isEn ? pole.categoryEn : pole.categoryFr;
              const statusText = t.servicesSection.statusLabels[pole.status];
              return (
                <article
                  key={pole.id}
                  data-reveal
                  style={{ transitionDelay: `${index * 90}ms` }}
                  className={`wm-reveal group ${pole.pastelBg} rounded-[24px] p-7 flex flex-col justify-between text-center transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg hover:shadow-[#0B56A4]/10`}
                >
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-2xl bg-white mx-auto flex items-center justify-center shadow-xs transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                      {pole.id === 'redaction' && <FileText className={`w-5 h-5 ${pole.accentColor}`} />}
                      {pole.id === 'cv' && <Briefcase className={`w-5 h-5 ${pole.accentColor}`} />}
                      {pole.id === 'devis' && <Receipt className={`w-5 h-5 ${pole.accentColor}`} />}
                    </div>

                    <div className="flex items-center justify-center gap-2 text-xs text-[#4B5675]">
                      <span>{category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-[#050A38]">{statusText}</span>
                    </div>

                    <h3 className="font-display text-xl font-bold text-[#050A38]">
                      {pole.name}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#4B5675] leading-relaxed">
                      {description}
                    </p>

                    <div className={`h-1 w-16 mx-auto rounded-full ${pole.barColor} opacity-80 transition-all duration-300 group-hover:w-24`} />
                  </div>

                  <div className="mt-7">
                    {pole.href ? (
                      <a
                        href={pole.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full h-11 rounded-full bg-[#050A38] hover:bg-[#0D1A5E] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                      >
                        <span>{isEn ? 'Open platform' : 'Accéder à la plateforme'}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => scrollToContact(pole.name)}
                        className="w-full h-11 rounded-full bg-[#050A38] hover:bg-[#0D1A5E] active:scale-[0.98] text-white text-xs font-semibold inline-flex items-center justify-center transition-all cursor-pointer whitespace-nowrap"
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

        {/* SECTION 7: Regional Client Proof Strip (Cotonou, Dakar, Abidjan) */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 lg:py-20 border-t border-[#EBF1FA]">
          <div data-reveal className="wm-reveal text-center max-w-2xl mx-auto">
            <h2
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#050A38]"
              style={{ textWrap: 'balance' }}
            >
              {isEn ? (
                <>
                  Trusted across <span className="text-[#0B56A4]">West Africa &amp; beyond</span>
                </>
              ) : (
                <>
                  Adopté par les professionnels <span className="text-[#0B56A4]">de la région</span>
                </>
              )}
            </h2>
          </div>

          <div className="mt-10 grid md:grid-cols-3 gap-6">
            {regionalProof.map((item, index) => (
              <div
                key={item.name}
                data-reveal
                style={{ transitionDelay: `${index * 80}ms` }}
                className="wm-reveal p-6 rounded-[20px] bg-white border border-[#E1EAF8] space-y-3 transition-all duration-300 hover:-translate-y-1 hover:border-[#A9C9FA] hover:shadow-md hover:shadow-[#0B56A4]/10"
              >
                <div className="flex items-center justify-between text-xs text-[#4B5675]">
                  <span className="font-bold text-[#050A38]">{item.name}</span>
                  <span>{item.service}</span>
                </div>
                <p className="text-xs sm:text-sm text-[#4B5675] leading-relaxed">
                  “{item.quote}”
                </p>
                <div className="text-xs text-[#6E7996]">{item.role}</div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 8: Minimalist + / - Hairline FAQ Accordion */}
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

        {/* SECTION 9: WEMANTCHE Sapphire Ice Bottom CTA Card */}
        <section id="contact" className="scroll-mt-24 max-w-6xl mx-auto px-4 sm:px-6 py-8">
          <div data-reveal className="wm-reveal rounded-[28px] bg-[#E7F0FF] border border-[#C6DCFD] px-6 sm:px-14 py-14 sm:py-16 text-center">
            <h2
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#050A38] max-w-xl mx-auto leading-[1.12]"
              style={{ textWrap: 'balance' }}
            >
              {t.bottomCta.title}
            </h2>
            <p className="mt-3 text-sm text-[#4B5675] max-w-lg mx-auto">
              {t.bottomCta.subtitle}
            </p>

            {selectedSubject && !contactDone && (
              <div className="mt-4 text-xs font-semibold text-[#0B56A4]">
                {isEn ? 'Selected request:' : 'Demande sélectionnée :'} {selectedSubject}
              </div>
            )}

            <form
              onSubmit={handleContactSubmit}
              className="mt-7 max-w-md mx-auto bg-white rounded-full p-1.5 flex items-center gap-2 shadow-md border border-[#D4E3FC]"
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
                className="h-10 px-5 rounded-full bg-[#0B56A4] hover:bg-[#094788] text-white text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                {t.bottomCta.contactButton}
              </button>
            </form>

            {contactError && (
              <p className="mt-3 text-xs font-semibold text-[#050A38]">
                {isEn ? 'Please enter a valid email address.' : 'Veuillez saisir une adresse e-mail valide.'}
              </p>
            )}

            {contactDone && (
              <p className="mt-3 text-xs font-semibold text-[#059669]">
                {t.bottomCta.contactSuccess}
                {selectedSubject ? ` (${selectedSubject})` : ''}
              </p>
            )}

            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-[#050A38]/85">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#0B56A4]" />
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
                className="inline-flex items-center gap-1.5 underline underline-offset-4 hover:text-[#0B56A4] transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#0B56A4]" />
                <span>WhatsApp {t.footer.contactWhatsapp}</span>
              </a>
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#059669]" />
                <span>{isEn ? 'Free custom quote' : 'Devis gratuit sans engagement'}</span>
              </span>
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
