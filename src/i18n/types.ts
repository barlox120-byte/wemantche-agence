export type Locale = 'fr' | 'en';
export type AgencyServiceStatus = 'ACTIVE' | 'FEATURED';

export interface TranslationDictionary {
  seo: {
    title: string;
    description: string;
  };
  brand: {
    name: string;
    tagline: string;
  };
  nav: {
    agency: string;
    method: string;
    services: string;
    offers: string;
    faq: string;
    discoverServices: string;
    viewOffers: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    floatingTags: [string, string, string, string];
    mockup: {
      studioTab: string;
      polesTab: string;
      deliverablesTab: string;
      trackingTab: string;
      statusBadge: string;
      boardTitle: string;
      boardTab1: string;
      boardTab2: string;
      col1Title: string;
      col2Title: string;
      col3Title: string;
      col4Title: string;
      col4Tag: string;
      col4TitleCard: string;
      col4DescCard: string;
      col1Tag1: string;
      col1Tag2: string;
      actionLabel: string;
    };
    trustedPills: [string, string, string];
  };
  bento: {
    heading: string;
    subtitle: string;
    card1Title: string;
    card1Desc: string;
    card1MetricLabel: string;
    card1MetricValue: string;
    card1Rows: {
      label: string;
      value: string;
    }[];
    card2Title: string;
    card2Desc: string;
    card2Items: {
      tag: string;
      status: string;
      title: string;
    }[];
    card3Title: string;
    card3Desc: string;
    card3TitleLabel: string;
    card3Items: {
      title: string;
      sub: string;
      time: string;
    }[];
    card4Title: string;
    card4Desc: string;
    card4TableTitle: string;
    card4ColService: string;
    card4ColSpecialty: string;
    card4ColStatus: string;
    whyHeading: string;
    whySubtitle: string;
    whyMetrics: {
      value: string;
      description: string;
    }[];
  };
  bottomCta: {
    kicker: string;
    title: string;
    subtitle: string;
    button: string;
    contactTitle: string;
    contactSubtitle: string;
    contactPlaceholder: string;
    contactButton: string;
    contactSuccess: string;
  };
  presentation: {
    pillars: {
      title: string;
      description: string;
    }[];
  };
  howItWorks: {
    heading: string;
    subtitle: string;
    activePolesTitle: string;
    activePolesValue: string;
    activePolesTag: string;
    steps: {
      number: string;
      title: string;
      description: string;
    }[];
  };
  servicesSection: {
    heading: string;
    subtitle: string;
    orderAction: string;
    statusLabels: Record<AgencyServiceStatus, string>;
  };
  offersSection: {
    heading: string;
    subtitle: string;
    selectButton: string;
    note: string;
  };
  testimonialsSection: {
    heading: string;
    subtitle: string;
    items: {
      pole: string;
      deliverable: string;
      quote: string;
      author: string;
      role: string;
    }[];
  };
  faqSection: {
    heading: string;
    subtitle: string;
    items: {
      question: string;
      answer: string;
    }[];
  };
  footer: {
    description: string;
    coverageTitle: string;
    coverageValue: string;
    legalLinks: {
      terms: string;
      privacy: string;
      quality: string;
    };
    contactTitle: string;
    contactEmail: string;
    contactWhatsapp: string;
    contactWhatsappUrl: string;
    contactFacebookLabel: string;
    contactFacebookUrl: string;
    contactAddress: string;
    whatsappCta: string;
    polesTitle: string;
    copyright: string;
  };
}
