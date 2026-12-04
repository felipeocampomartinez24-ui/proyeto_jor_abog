import type { PortableTextBlock } from 'sanity';

export type CategorySlug =
  | 'noticias-juridicas'
  | 'bitacora-de-viaje'
  | 'cuspides-e-historias';

export interface Post {
  _id: string;
  title: string;
  slug: string;
  category: CategorySlug;
  author: string;
  publishedAt: string;
  readingTime: string;
  featured: boolean;
  mainImage?: {
    asset?: {
      _ref?: string;
      _type?: string;
      url?: string;
    };
    alt?: string;
    localUrl?: string;
  };
  excerpt: string;
  body: PortableTextBlock[];
}

export const CATEGORY_LABELS: Record<CategorySlug, string> = {
  'noticias-juridicas': 'Noticias jurídicas',
  'bitacora-de-viaje': 'Bitácora de viaje',
  'cuspides-e-historias': 'Cúspides e historias',
};

export const CATEGORY_DESCRIPTIONS: Record<CategorySlug, string> = {
  'noticias-juridicas':
    'Análisis de jurisprudencia, reformas legislativas y debates sobre derecho laboral, seguridad social y derechos sindicales.',
  'bitacora-de-viaje':
    'Crónicas y relatos de campo sobre el trabajo, los territorios y las comunidades que acompañan la Escuela Laboral y Sindical.',
  'cuspides-e-historias':
    'Historia del movimiento sindical, perfiles de líderes sociales y episodios que marcaron la conquista de los derechos laborales.',
};

export const FALLBACK_POSTS: Post[] = [
  {
    _id: 'editorial-salud-2026',
    title: '10 datos que evidencian la crisis del sistema de salud colombiano',
    slug: '10-datos-que-evidencian-la-crisis-del-sistema-de-salud-colombiano',
    category: 'noticias-juridicas',
    author: 'Cristian Camilo González Correa y Jesica Alexandra Álvarez Tapia',
    publishedAt: '2026-11-27T13:00:00Z',
    readingTime: '12 min',
    featured: true,
    mainImage: {
      localUrl: '/images/elasi-logo.webp',
      alt: 'ELASI — Escuela Laboral y Sindical: 10 datos que evidencian la crisis del sistema de salud colombiano',
    },
    excerpt:
      'Diagnóstico técnico de Asocapitales y UNIPS Colombia (Línea Base 2026) que revela el estado crítico del sistema de salud en las 31 ciudades capitales del país y el cuello de botella en la dispensación ambulatoria de medicamentos.',
    body: [
      {
        _type: 'block',
        _key: 'salud-p1',
        style: 'normal',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: 'salud-s1',
            marks: [],
            text: 'Para nadie es un secreto que el sistema de salud en el país está en un momento de crisis, y si bien esta problemática data de hace muchos años, pareciera ser que el sistema pasa por una de sus peores crisis.',
          },
        ],
      },
      {
        _type: 'block',
        _key: 'salud-p2',
        style: 'normal',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: 'salud-s2',
            marks: [],
            text: 'Y es que no es un problema menor, tristemente en Colombia hemos normalizado que la atención a los pacientes sea pésima en los diversos servicios que se ofrecen, pero es que cuando estamos hablando de vidas que se están perdiendo es más que necesario encender las alarmas sobre lo que está sucediendo.',
          },
        ],
      },
      {
        _type: 'block',
        _key: 'salud-p3',
        style: 'normal',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: 'salud-s3',
            marks: [],
            text: 'No se trata de buscar culpables, porque entraríamos en una discusión sin fin, pero se vuelve de carácter urgente encontrar soluciones a los diversos problemas que encontramos en el sistema, ya que los más afectados son los millones de colombianos, los que están cansados de paños de agua tibia, de ver que le inyectan dineros que nunca ven reflejados en mejorías, y que sueñan con tener un sistema de salud donde primen la eficiencia y la dignidad.',
          },
        ],
      },
      {
        _type: 'block',
        _key: 'salud-p4',
        style: 'normal',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: 'salud-s4a',
            marks: [],
            text: 'Un reciente diagnóstico técnico elaborado por la Asociación Colombiana de Ciudades Capitales (Asocapitales) y la UNIPS Colombia, titulado ',
          },
          {
            _type: 'span',
            _key: 'salud-s4b',
            marks: ['em'],
            text: 'Estado del Sistema de Salud en las Ciudades Capitales – Línea Base 2026',
          },
          {
            _type: 'span',
            _key: 'salud-s4c',
            marks: [],
            text: ', dejó en evidencia el complejo panorama que afronta el país.',
          },
        ],
      },
      {
        _type: 'block',
        _key: 'salud-p5',
        style: 'normal',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: 'salud-s5',
            marks: [],
            text: 'El informe es un diagnóstico descriptivo construido con información autorreportada por las autoridades sanitarias territoriales. Ordena esa información, la cuantifica, la hace comparable entre dimensiones y la resume en un índice compuesto.',
          },
        ],
      },
      {
        _type: 'block',
        _key: 'salud-p6',
        style: 'normal',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: 'salud-s6',
            marks: [],
            text: 'Hay que tener en cuenta que no es un sistema de evaluación de las gestiones realizadas en las secretarías de salud, ni tiene el ánimo de comparar cómo funciona el sistema en las diferentes ciudades. Un dato no menor, es que en cuatro de las cinco ciudades capitales que se vieron afectadas (Armenia, Cali, Pereira y Quibdó) por el terremoto del 10 de agosto, se les dio respuesta a las encuestas con posterioridad al evento.',
          },
        ],
      },
      {
        _type: 'block',
        _key: 'salud-p7',
        style: 'normal',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: 'salud-s7',
            marks: [],
            text: 'Aquí te presentamos el resumen clave con los 10 datos más relevantes que permiten evidenciar la grave situación general de la salud, seguido de un análisis profundo sobre la grave crisis en la dispensación de medicamentos.',
          },
        ],
      },
      {
        _type: 'block',
        _key: 'salud-h2-1',
        style: 'h2',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: 'salud-h2-1s',
            marks: [],
            text: '10 datos que explican el estado de la salud en las ciudades capitales',
          },
        ],
      },
      {
        _type: 'block',
        _key: 'salud-d1',
        style: 'normal',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: 'salud-d1a',
            marks: ['strong'],
            text: '1. Cobertura total del análisis: ',
          },
          {
            _type: 'span',
            _key: 'salud-d1b',
            marks: [],
            text: '31 de 31 ciudades capitales respondieron al cuestionario técnico, logrando una cobertura del 100% del universo evaluado.',
          },
        ],
      },
      {
        _type: 'block',
        _key: 'salud-d2',
        style: 'normal',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: 'salud-d2a',
            marks: ['strong'],
            text: '2. Cero ciudades fuera de riesgo: ',
          },
          {
            _type: 'span',
            _key: 'salud-d2b',
            marks: [],
            text: 'Ninguna capital se ubica en riesgo bajo o moderado; todas se encuentran en banda alta (16 ciudades) o crítica (15 ciudades).',
          },
        ],
      },
      {
        _type: 'block',
        _key: 'salud-d3',
        style: 'normal',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: 'salud-d3a',
            marks: ['strong'],
            text: '3. Alto riesgo territorial: ',
          },
          {
            _type: 'span',
            _key: 'salud-d3b',
            marks: [],
            text: 'El Índice Territorial de Riesgo del Sistema de Salud (ITRSS) se ubica en un promedio de 71,0 puntos sobre 100.',
          },
        ],
      },
      {
        _type: 'block',
        _key: 'salud-d4',
        style: 'normal',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: 'salud-d4a',
            marks: ['strong'],
            text: '4. Acceso crítico y generalizado: ',
          },
          {
            _type: 'span',
            _key: 'salud-d4b',
            marks: [],
            text: '30 de las 31 capitales registran un riesgo alto o crítico en el acceso a los servicios, siendo la dimensión más homogénea y afectada del país.',
          },
        ],
      },
      {
        _type: 'block',
        _key: 'salud-d5',
        style: 'normal',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: 'salud-d5a',
            marks: ['strong'],
            text: '5. Empeoramiento de barreras: ',
          },
          {
            _type: 'span',
            _key: 'salud-d5b',
            marks: [],
            text: '27 de 31 ciudades reportan que las barreras de acceso aumentaron de forma significativa en el último año, y ninguna percibió mejorías.',
          },
        ],
      },
      {
        _type: 'block',
        _key: 'salud-d6',
        style: 'normal',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: 'salud-d6a',
            marks: ['strong'],
            text: '6. EPS bajo medidas especiales: ',
          },
          {
            _type: 'span',
            _key: 'salud-d6b',
            marks: [],
            text: '87 de las 197 EPS que operan en las capitales se encuentran bajo medida especial, con una mediana territorial del 50%.',
          },
        ],
      },
      {
        _type: 'block',
        _key: 'salud-d7',
        style: 'normal',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: 'salud-d7a',
            marks: ['strong'],
            text: '7. Red prestadora en riesgo: ',
          },
          {
            _type: 'span',
            _key: 'salud-d7b',
            marks: [],
            text: '30 de 31 capitales califican su red de salud como inestable, con signos claros de deterioro o en inminente riesgo de colapso.',
          },
        ],
      },
      {
        _type: 'block',
        _key: 'salud-d8',
        style: 'normal',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: 'salud-d8a',
            marks: ['strong'],
            text: '8. Crisis en medicamentos: ',
          },
          {
            _type: 'span',
            _key: 'salud-d8b',
            marks: [],
            text: '23 de 31 ciudades denuncian dificultades críticas en el abastecimiento ambulatorio de medicamentos.',
          },
        ],
      },
      {
        _type: 'block',
        _key: 'salud-d9',
        style: 'normal',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: 'salud-d9a',
            marks: ['strong'],
            text: '9. Tratamientos de alto costo amenazados: ',
          },
          {
            _type: 'span',
            _key: 'salud-d9b',
            marks: [],
            text: '27 de 31 capitales priorizan la interrupción de tratamientos de alto costo como la mayor severidad esperada en la matriz de riesgos.',
          },
        ],
      },
      {
        _type: 'block',
        _key: 'salud-d10',
        style: 'normal',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: 'salud-d10a',
            marks: ['strong'],
            text: '10. Exigencias urgentes al Gobierno: ',
          },
          {
            _type: 'span',
            _key: 'salud-d10b',
            marks: [],
            text: '30 de 31 capitales exigen al Gobierno Nacional garantizar el suministro de tecnologías y medicamentos de alto costo, además de apoyar el saneamiento de la cartera entre EPS e IPS.',
          },
        ],
      },
      {
        _type: 'block',
        _key: 'salud-h2-2',
        style: 'h2',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: 'salud-h2-2s',
            marks: [],
            text: 'La crisis en los dispensarios: El verdadero cuello de botella',
          },
        ],
      },
      {
        _type: 'block',
        _key: 'salud-disp-intro',
        style: 'normal',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: 'salud-disp-intros',
            marks: [],
            text: 'Más allá de la infraestructura hospitalaria, el informe de Asocapitales y UNIPS Colombia señala que la problemática más recurrente y grave radica en los dispensarios y la entrega efectiva de fármacos a los ciudadanos:',
          },
        ],
      },
      {
        _type: 'block',
        _key: 'salud-h3-1',
        style: 'h3',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: 'salud-h3-1s',
            marks: [],
            text: 'Crisis crítica en la dispensación ambulatoria',
          },
        ],
      },
      {
        _type: 'block',
        _key: 'salud-disp-1a',
        style: 'normal',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: 'salud-disp-1as',
            marks: [],
            text: '• 23 de 31 ciudades capitales (el 74% del total) reportan dificultades críticas en el abastecimiento y la dispensación ambulatoria de medicamentos a los pacientes.',
          },
        ],
      },
      {
        _type: 'block',
        _key: 'salud-disp-1b',
        style: 'normal',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: 'salud-disp-1bs',
            marks: [],
            text: '• En contraste, el abastecimiento hospitalario es percibido con menor severidad (solo 8 ciudades con dificultades críticas), lo que demuestra que el verdadero cuello de botella no es la falta de fármacos en las instituciones, sino la entrega efectiva al ciudadano en las farmacias o dispensarios ambulatorios.',
          },
        ],
      },
      {
        _type: 'block',
        _key: 'salud-h3-2',
        style: 'h3',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: 'salud-h3-2s',
            marks: [],
            text: 'El medicamento como la mayor causa de quejas (PQRD)',
          },
        ],
      },
      {
        _type: 'block',
        _key: 'salud-disp-2a',
        style: 'normal',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: 'salud-disp-2as',
            marks: [],
            text: '• 28 de 31 ciudades identifican la falta de entrega de medicamentos como la causa principal del incremento masivo de Peticiones, Quejas, Reclamos y Denuncias (PQRD) por parte de los usuarios en el último año.',
          },
        ],
      },
      {
        _type: 'block',
        _key: 'salud-disp-2b',
        style: 'normal',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: 'salud-disp-2bs',
            marks: [],
            text: '• El desabastecimiento de medicamentos y tecnologías es considerado por 29 de 31 ciudades como el evento crítico que genera mayor afectación directa a los ciudadanos.',
          },
        ],
      },
      {
        _type: 'block',
        _key: 'salud-h3-3',
        style: 'h3',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: 'salud-h3-3s',
            marks: [],
            text: 'Grupos terapéuticos más afectados en los dispensarios',
          },
        ],
      },
      {
        _type: 'block',
        _key: 'salud-disp-3intro',
        style: 'normal',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: 'salud-disp-3intros',
            marks: [],
            text: 'Las Secretarías de Salud reportan que los medicamentos con mayores barreras y dificultades de suministro en las redes de dispensación corresponden a:',
          },
        ],
      },
      {
        _type: 'block',
        _key: 'salud-disp-3a',
        style: 'normal',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: 'salud-disp-3as',
            marks: [],
            text: '• Medicamentos oncológicos (afectados en 27 capitales).',
          },
        ],
      },
      {
        _type: 'block',
        _key: 'salud-disp-3b',
        style: 'normal',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: 'salud-disp-3bs',
            marks: [],
            text: '• Medicamentos cardiovasculares y antihipertensivos (afectados en 26 capitales).',
          },
        ],
      },
      {
        _type: 'block',
        _key: 'salud-disp-3c',
        style: 'normal',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: 'salud-disp-3cs',
            marks: [],
            text: '• Antidiabéticos e insulinas (afectados en 25 capitales).',
          },
        ],
      },
      {
        _type: 'block',
        _key: 'salud-disp-3d',
        style: 'normal',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: 'salud-disp-3ds',
            marks: [],
            text: '• Tratamientos para salud mental/psiquiátricos, enfermedades huérfanas e inmunosupresores.',
          },
        ],
      },
      {
        _type: 'block',
        _key: 'salud-disp-4',
        style: 'normal',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: 'salud-disp-4a',
            marks: ['strong'],
            text: 'Impacto clínico directo: ',
          },
          {
            _type: 'span',
            _key: 'salud-disp-4b',
            marks: [],
            text: 'Las fallas continuas en los dispensarios provocan que 30 de 31 ciudades reporten la interrupción directa de tratamientos en curso para los pacientes, generando progresión de enfermedades y mayores complicaciones.',
          },
        ],
      },
      {
        _type: 'block',
        _key: 'salud-disp-5',
        style: 'normal',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: 'salud-disp-5a',
            marks: ['strong'],
            text: 'Exigencias al Gobierno Nacional: ',
          },
          {
            _type: 'span',
            _key: 'salud-disp-5b',
            marks: [],
            text: 'Ante esta situación, 30 de 31 ciudades capitales exigen de manera unánime y urgente al Ministerio de Salud y al Gobierno Nacional garantizar el suministro efectivo de medicamentos y tecnologías de alto costo para superar esta crisis de dispensación.',
          },
        ],
      },
      {
        _type: 'block',
        _key: 'salud-fuente',
        style: 'blockquote',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: 'salud-fuente-a',
            marks: ['strong'],
            text: 'Fuente: ',
          },
          {
            _type: 'span',
            _key: 'salud-fuente-b',
            marks: [],
            text: 'Asocapitales y UNIPS Colombia. Estado del Sistema de Salud en las Ciudades Capitales — Línea Base 2026. Bogotá D.C., 2026.',
          },
        ],
      },
    ],
  },
];
