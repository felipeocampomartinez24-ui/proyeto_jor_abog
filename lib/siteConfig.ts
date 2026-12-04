const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://elasi.ucaldas.edu.co'
).replace(/\/+$/, '');

const mapsUrl =
  process.env.NEXT_PUBLIC_MAPS_URL ||
  'https://www.google.com/maps/search/?api=1&query=Universidad+de+Caldas+Sede+Palogrande+Manizales';

export const siteConfig = {
  name: 'ELASI',
  fullName: 'Escuela Laboral y Sindical',
  institution: 'Universidad de Caldas',
  title: 'ELASI — Escuela Laboral y Sindical · Universidad de Caldas',
  description:
    'Portal de la Escuela Laboral y Sindical (ELASI) de la Universidad de Caldas: conocimiento jurídico, investigación y defensa de los derechos laborales y sindicales.',
  footerDescription:
    'La Escuela Laboral y Sindical (ELASI) de la Universidad de Caldas articula docencia, investigación y proyección social para la defensa de los derechos laborales y sindicales y la construcción de una sociedad más justa.',
  url: siteUrl,
  locale: 'es_CO',
  logo: {
    src: '/images/elasi-logo.webp',
    alt: 'ELASI — Escuela Laboral y Sindical, Universidad de Caldas',
    width: 371,
    height: 128,
  },
  contact: {
    email:
      process.env.NEXT_PUBLIC_CONTACT_EMAIL ||
      'clinica.juridica@ucaldas.edu.co',
    city: process.env.NEXT_PUBLIC_CONTACT_CITY || 'Manizales, Caldas',
    address:
      'Sede Palogrande, segundo piso — Universidad de Caldas, Manizales',
    mapsUrl,
    semillero: {
      name: 'Semillero Ius Variandi',
      contactName: 'Ángela Eliana Corrales',
      email: 'angela.corrales@ucaldas.edu.co',
      phone: '(606) 878 1500, ext. 22128',
      phoneHref: 'tel:+576068781500',
    },
    clinica: {
      name: 'Clínica Sociojurídica',
      email: 'clinica.juridica@ucaldas.edu.co',
      address:
        'Sede Palogrande, segundo piso — Universidad de Caldas, Manizales',
    },
  },
} as const;
