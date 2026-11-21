const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://criterioyrumbo.vercel.app'
).replace(/\/+$/, '');

const whatsappUrl = process.env.NEXT_PUBLIC_WHATSAPP_URL?.trim() || '';

export const siteConfig = {
  name: 'Criterio y Rumbo',
  title: 'Criterio y Rumbo — Jurisprudencia, Bitácora & Cultura',
  description:
    'Portal editorial de análisis jurídico, bitácora de viaje y crónicas de cúspides e historias con rigor académico y vocación literaria.',
  footerDescription:
    'Portal editorial dedicado al pensamiento jurídico riguroso, la crónica geográfica de largo aliento y la memoria histórica de las instituciones. Un espacio de lectura pausada, reflexión académica y vocación humanista.',
  url: siteUrl,
  locale: 'es_CO',
  contact: {
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'consejo@criterioyrumbo.org',
    city: process.env.NEXT_PUBLIC_CONTACT_CITY || 'Bogotá, Colombia',
    whatsapp: whatsappUrl
      ? {
          href: whatsappUrl,
          display:
            process.env.NEXT_PUBLIC_WHATSAPP_DISPLAY || 'WhatsApp editorial',
        }
      : null,
  },
  social: [
    {
      name: 'X (Twitter)',
      href: process.env.NEXT_PUBLIC_SOCIAL_X || 'https://twitter.com',
    },
    {
      name: 'LinkedIn',
      href: process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN || 'https://linkedin.com',
    },
    {
      name: 'Facebook',
      href: process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK || 'https://facebook.com',
    },
  ],
  issn: process.env.NEXT_PUBLIC_ISSN || null,
};
