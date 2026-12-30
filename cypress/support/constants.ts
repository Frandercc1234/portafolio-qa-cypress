export const LOCALES = ['en', 'es'] as const;
export type Locale = (typeof LOCALES)[number];

/** Casos destacados, en el orden en que los muestra el inicio. Los dos primeros van en grande. */
export const FEATURED_SLUGS = [
  'comprobante-cr',
  'purareserva-mobile',
  'purareserva',
  'payments-service',
  'nicoya-zmt',
  'asada-gamalotal',
] as const;

/** Casos de "Other projects" / "Otros proyectos", en el orden del inicio. */
export const OTHER_SLUGS = ['pipeline-bccr', 'turismo-cr'] as const;

/** Última fila de "Other projects": la suite de QA no tiene caso, lleva a QA Lab. */
export const QA_ROW_TITLE: Record<Locale, string> = {
  en: 'QA suite for this portfolio',
  es: 'Suite de QA para este portafolio',
};

/** Todos los casos, en el orden que recorre "Next project". */
export const SLUGS = [...FEATURED_SLUGS, ...OTHER_SLUGS] as const;
export type Slug = (typeof SLUGS)[number];

/** El `h1` de cada caso, leído de producción. */
export const CASE_TITLES: Record<Locale, Record<Slug, string>> = {
  en: {
    'comprobante-cr': 'comprobante-cr: Costa Rica e-invoice validator',
    'purareserva-mobile': 'PuraReserva Mobile',
    purareserva: 'PuraReserva',
    'payments-service': 'Payments service: idempotency, outbox and Kubernetes',
    'nicoya-zmt': 'Maritime Zone system, Nicoya',
    'asada-gamalotal': 'ASADA inventory system',
    'pipeline-bccr': 'Costa Rica economic indicators pipeline',
    'turismo-cr': 'Tourism arrivals dashboard',
  },
  es: {
    'comprobante-cr': 'comprobante-cr: validador de comprobantes electrónicos',
    'purareserva-mobile': 'PuraReserva Mobile',
    purareserva: 'PuraReserva',
    'payments-service': 'Servicio de pagos: idempotencia, outbox y Kubernetes',
    'nicoya-zmt': 'Sistema de la Zona Marítimo Terrestre, Nicoya',
    'asada-gamalotal': 'Sistema de inventario de la ASADA',
    'pipeline-bccr': 'Pipeline de indicadores del BCCR',
    'turismo-cr': 'Dashboard de llegadas de turistas',
  },
};

/** Secciones del inicio en orden, con su `h2`. */
export const HOME_SECTIONS: Record<Locale, [id: string, title: string][]> = {
  en: [
    ['about', 'About me'],
    ['projects', 'Selected work'],
    ['other', 'Other projects'],
    ['stack', 'Stack'],
    ['experience', 'Experience and education'],
    ['contact', 'Contact'],
  ],
  es: [
    ['about', 'Sobre mí'],
    ['projects', 'Trabajo destacado'],
    ['other', 'Otros proyectos'],
    ['stack', 'Stack'],
    ['experience', 'Experiencia y educación'],
    ['contact', 'Contacto'],
  ],
};

/** Enlaces del menú superior. "Other projects" no tiene entrada propia. */
export const MENU: Record<Locale, [id: string, label: string][]> = {
  en: [
    ['about', 'About me'],
    ['projects', 'Projects'],
    ['stack', 'Stack'],
    ['experience', 'Experience'],
    ['contact', 'Contact'],
  ],
  es: [
    ['about', 'Sobre mí'],
    ['projects', 'Proyectos'],
    ['stack', 'Stack'],
    ['experience', 'Experiencia'],
    ['contact', 'Contacto'],
  ],
};

export const STACK_GROUPS: Record<Locale, string[]> = {
  en: ['Frontend', 'Backend', 'Data', 'Quality', 'Infrastructure and observability'],
  es: ['Frontend', 'Backend', 'Datos', 'Calidad', 'Infra y observabilidad'],
};

export const SOCIAL_LINKS: [name: string, href: string][] = [
  ['WhatsApp', 'https://wa.me/50683183074'],
  ['LinkedIn', 'https://www.linkedin.com/in/frander-centeno-6a1982323/'],
  ['GitHub', 'https://github.com/Frandercc1234'],
];

export const CV_PATH: Record<Locale, string> = {
  en: '/cv/CV_Frander_Centeno_EN.pdf',
  es: '/cv/CV_Frander_Centeno_ES.pdf',
};

export const OWNER_NAME = 'Frander Centeno';

export const CASE_SECTIONS: Record<Locale, string[]> = {
  en: ['Problem', 'My role', 'What I built', 'Key decisions', 'Results', "What I'd do next"],
  es: ['Problema', 'Mi rol', 'Qué construí', 'Decisiones clave', 'Resultados', 'Qué haría después'],
};

export const CV_LINK_NAME = /download cv|descargar cv/i;
/** Desde 1024 px el sitio muestra el menú completo y el CV en la cabecera. */
export const DESKTOP_MIN_WIDTH = 1024;
