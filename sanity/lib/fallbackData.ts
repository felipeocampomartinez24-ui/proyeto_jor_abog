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
    'Análisis de jurisprudencia constitucional, reformas legislativas, filosofía del derecho y debates doctrinales contemporáneos.',
  'bitacora-de-viaje':
    'Crónicas geográficas, cuadernos de campo y reflexiones de ruta a través de cordilleras, puertos históricos y fronteras culturales.',
  'cuspides-e-historias':
    'Ensayos históricos, perfiles biográficos de juristas y humanistas, y episodios cumbre que definieron el rumbo de las instituciones.',
};

export const FALLBACK_POSTS: Post[] = [
  {
    _id: 'editorial-salud-2026',
    title: '10 datos que evidencian la crisis del sistema de salud colombiano',
    slug: '10-datos-que-evidencian-la-crisis-del-sistema-de-salud-colombiano',
    category: 'noticias-juridicas',
    author: 'Cristian Camilo González Correa y Jesica Alexandra Álvarez Tapia',
    publishedAt: '2026-11-27T13:00:00Z',
    readingTime: '8 min',
    featured: true,
    mainImage: {
      localUrl: '/images/elas-logo.webp',
      alt: 'ELAS — Escuela Laboral y Sindical: 10 datos que evidencian la crisis del sistema de salud colombiano',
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
  {
    _id: 'editorial-1',
    title: 'La Arquitectura del Precedente Constitucional frente a la Incertidumbre Regulatoria',
    slug: 'arquitectura-precedente-constitucional-incertidumbre-regulatoria',
    category: 'noticias-juridicas',
    author: 'Dr. Alejandro Valdivia Morales',
    publishedAt: '2026-11-18T10:00:00Z',
    readingTime: '9 min',
    featured: false,
    mainImage: {
      localUrl: '/images/hero-library.jpg',
      alt: 'Biblioteca jurídica clásica con luz matinal sobre volúmenes de jurisprudencia',
    },
    excerpt:
      'Un examen riguroso sobre la fuerza vinculante de las sentencias de unificación y la preservación de la seguridad jurídica como pilar del Estado Constitucional de Derecho en América Latina.',
    body: [
      {
        _type: 'block',
        _key: 'b1',
        style: 'normal',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: 's1',
            marks: [],
            text: 'Durante las últimas tres décadas, el derecho público iberoamericano ha experimentado una transformación estructural en sus fuentes formales. La ley codificada, concebida en el siglo XIX como expresión autosuficiente de la soberanía parlamentaria, convive hoy con una tupida red de precedentes constitucionales que orientan la interpretación judicial en todas las jurisdicciones.',
          },
        ],
      },
      {
        _type: 'block',
        _key: 'b2',
        style: 'h2',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: 's2',
            marks: [],
            text: 'I. Ratio decidendi y la disciplina de la motivación judicial',
          },
        ],
      },
      {
        _type: 'block',
        _key: 'b3',
        style: 'normal',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: 's3',
            marks: [],
            text: 'La legitimidad de una corte de cierre no descansa únicamente en su investidura orgánica, sino en la coherencia interna de su argumentación. Distinguir con precisión quirúrgica entre la ratio decidendi —aquella regla jurídica indispensable para resolver el litigio concreto— y los obiter dicta constituye el primer deber metodológico de todo operador jurídico.',
          },
        ],
      },
      {
        _type: 'block',
        _key: 'b4',
        style: 'blockquote',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: 's4',
            marks: [],
            text: '«La certeza del derecho no exige la inmovilidad perpetua de la jurisprudencia, sino que todo cambio de criterio sea explícito, razonado y respetuoso de la confianza legítima de los ciudadanos.»',
          },
        ],
      },
      {
        _type: 'block',
        _key: 'b5',
        style: 'normal',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: 's5',
            marks: [],
            text: 'Cuando los tribunales administrativos y civiles aplican de manera consistente la doctrina constitucional, se reduce la litigiosidad superflua y se fortalece la previsibilidad de las relaciones económicas y sociales. La seguridad jurídica deja entonces de ser una abstracción retórica para convertirse en una garantía tangible de igualdad ante la ley.',
          },
        ],
      },
      {
        _type: 'block',
        _key: 'b6',
        style: 'h2',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: 's6',
            marks: [],
            text: 'II. El equilibrio entre evolución interpretativa y estabilidad institucional',
          },
        ],
      },
      {
        _type: 'block',
        _key: 'b7',
        style: 'normal',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: 's7',
            marks: [],
            text: 'Frente a fenómenos emergentes como la automatización algorítmica en la función pública y la transición energética, las altas cortes enfrentan el desafío de actualizar el catálogo de garantías fundamentales sin desbordar las competencias deliberativas del legislador democrático. El rumbo institucional exige prudencia hermenéutica, rigor técnico y fidelidad al texto constitucional.',
          },
        ],
      },
    ],
  },
  {
    _id: 'editorial-2',
    title: 'Sobriedad y Piedra: Los Portales Neoclásicos de la Justicia Republicana',
    slug: 'sobriedad-piedra-portales-neoclasicos-justicia-republicana',
    category: 'noticias-juridicas',
    author: 'Dra. Elena Santamaría Vélez',
    publishedAt: '2026-11-14T09:30:00Z',
    readingTime: '7 min',
    featured: false,
    mainImage: {
      localUrl: '/images/courthouse-columns.jpg',
      alt: 'Columnas neoclásicas de un palacio de justicia iluminadas al atardecer',
    },
    excerpt:
      'Cómo la arquitectura judicial del siglo XIX tradujo los ideales de imparcialidad, publicidad procesal y equilibrio de poderes en frontones, pórticos y salas de audiencia.',
    body: [
      {
        _type: 'block',
        _key: 'c1',
        style: 'normal',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: 'cs1',
            marks: [],
            text: 'El espacio físico donde se imparte justicia nunca es neutral. Desde las basílicas romanas hasta los palacios judiciales republicanos erigidos en el siglo XIX, la disposición de las columnas, la altura de los estrados y la entrada cenital de la luz fueron concebidas para transmitir una pedagogía cívica de respeto a la ley.',
          },
        ],
      },
      {
        _type: 'block',
        _key: 'c2',
        style: 'blockquote',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: 'cs2',
            marks: [],
            text: '«Cada escalinata y cada pórtico dórico recordaban al litigante que ingresaba a un recinto donde la fuerza cedía su lugar a la razón ponderada.»',
          },
        ],
      },
      {
        _type: 'block',
        _key: 'c3',
        style: 'normal',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: 'cs3',
            marks: [],
            text: 'Hoy, cuando la justicia digital traslada gran parte de las audiencias a pantallas remotas, revisitar la simbología arquitectónica de nuestros tribunales históricos permite reflexionar sobre la solemnidad procesal como garantía de seriedad e imparcialidad.',
          },
        ],
      },
    ],
  },
  {
    _id: 'editorial-3',
    title: 'Cuaderno de los Pasos Altos: Neblina y Silencio en la Ruta Trasandina',
    slug: 'cuaderno-pasos-altos-neblina-silencio-ruta-trasandina',
    category: 'bitacora-de-viaje',
    author: 'Felipe Ocampo Martínez',
    publishedAt: '2026-11-10T14:15:00Z',
    readingTime: '11 min',
    featured: false,
    mainImage: {
      localUrl: '/images/andean-voyage.jpg',
      alt: 'Camino empedrado en los Andes con brújula antigua y cuaderno de viaje sobre muro de piedra',
    },
    excerpt:
      'Apuntes de una travesía a cuatro mil metros de altitud, donde los antiguos caminos de herradura conservan la memoria de arrieros, geógrafos y expediciones científicas.',
    body: [
      {
        _type: 'block',
        _key: 'd1',
        style: 'normal',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: 'ds1',
            marks: [],
            text: 'A las cinco de la mañana, el aire en el abra cordillerana tiene la densidad cristalina del vidrio recién forjado. Sobre el muro de piedra seca que delimita el antiguo sendero real, la aguja de bronce de la brújula tarda unos segundos en aquietarse apuntando hacia el norte geográfico.',
          },
        ],
      },
      {
        _type: 'block',
        _key: 'd2',
        style: 'h2',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: 'ds2',
            marks: [],
            text: 'La cartografía de la lentitud',
          },
        ],
      },
      {
        _type: 'block',
        _key: 'd3',
        style: 'normal',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: 'ds3',
            marks: [],
            text: 'Viajar a pie por las crestas andinas obliga a recuperar una medida del tiempo que el transporte moderno ha borrado. Cada legua ganada a la pendiente revela cambios sutiles en la flora de páramo, en la estratigrafía de las rocas metamórficas y en la toponimia que los habitantes locales pronuncian con reverencia.',
          },
        ],
      },
      {
        _type: 'block',
        _key: 'd4',
        style: 'blockquote',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: 'ds4',
            marks: [],
            text: '«Quien anota en una bitácora de viaje no busca conquistar la montaña, sino impedir que el asombro del camino se disuelva en el olvido.»',
          },
        ],
      },
    ],
  },
  {
    _id: 'editorial-4',
    title: 'Campanas de Piedra y Cumbres de Bronce: Crónica de las Plazas Fundacionales',
    slug: 'campanas-piedra-cumbres-bronce-cronica-plazas-fundacionales',
    category: 'cuspides-e-historias',
    author: 'Dr. Mauricio Restrepo Gaviria',
    publishedAt: '2026-11-05T11:20:00Z',
    readingTime: '10 min',
    featured: false,
    mainImage: {
      localUrl: '/images/historic-summit.jpg',
      alt: 'Fotografía documental en blanco y negro de una plaza histórica y campanario bajo montañas andinas',
    },
    excerpt:
      'Un recorrido histórico por los cabildos abiertos, las cartas municipales y las deliberaciones ciudadanas que forjaron la tradición republicana en las ciudades de altura.',
    body: [
      {
        _type: 'block',
        _key: 'e1',
        style: 'normal',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: 'es1',
            marks: [],
            text: 'Las plazas mayores de nuestras ciudades históricas fueron mucho más que centros geométricos de trazado damero. En torno a sus fuentes de piedra y bajo la sombra de sus campanarios convergieron durante siglos el pregón de las ordenanzas, la controversia forense y las asambleas que dieron origen a las primeras constituciones provinciales.',
          },
        ],
      },
      {
        _type: 'block',
        _key: 'e2',
        style: 'h2',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: 'es2',
            marks: [],
            text: 'El archivo vivo de la palabra pública',
          },
        ],
      },
      {
        _type: 'block',
        _key: 'e3',
        style: 'normal',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: 'es3',
            marks: [],
            text: 'Al revisar las actas capitulares conservadas en los archivos históricos, sorprende la precisión conceptual con la que juristas y vecinos debatían sobre el bien común, la representación tributaria y los límites del poder ejecutivo mucho antes de la consolidación de los Estados modernos.',
          },
        ],
      },
    ],
  },
  {
    _id: 'editorial-5',
    title: 'Cartografía del Atlántico Sur: Compases, Derroteros y Tratados de Navegación',
    slug: 'cartografia-atlantico-sur-compases-derroteros-tratados',
    category: 'bitacora-de-viaje',
    author: 'Capitán (r) e Historiador Hernán Cárdenas',
    publishedAt: '2026-10-29T16:45:00Z',
    readingTime: '8 min',
    featured: false,
    mainImage: {
      localUrl: '/images/maritime-cartography.jpg',
      alt: 'Carta náutica histórica del Atlántico con compás de puntas de bronce y diario de navegación',
    },
    excerpt:
      'Entre el arte de la navegación astronómica y el nacimiento del derecho marítimo internacional: notas sobre las cartas hidrográficas del siglo XVIII.',
    body: [
      {
        _type: 'block',
        _key: 'f1',
        style: 'normal',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: 'fs1',
            marks: [],
            text: 'Trazar un rumbo sobre el pergamino de una carta náutica exigía una alianza inseparable entre la geometría esférica y la observación paciente del horizonte. Cada línea de rumbo (loxodrómica) dibujada con compás de puntas secas representaba tanto una ruta física como una promesa de jurisdicción y comercio entre continentes.',
          },
        ],
      },
      {
        _type: 'block',
        _key: 'f2',
        style: 'blockquote',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: 'fs2',
            marks: [],
            text: '«El mar abierto fue el primer gran laboratorio del derecho internacional: allí donde no alcanzaban las murallas, sólo el tratado y la costumbre podían gobernar a las naves.»',
          },
        ],
      },
    ],
  },
  {
    _id: 'editorial-6',
    title: 'Andrés Bello y la Gramática de las Leyes: El Lenguaje como Cúspide Civilizatoria',
    slug: 'andres-bello-gramatica-leyes-lenguaje-cuspide-civilizatoria',
    category: 'cuspides-e-historias',
    author: 'Dr. Alejandro Valdivia Morales',
    publishedAt: '2026-10-21T08:00:00Z',
    readingTime: '12 min',
    featured: false,
    mainImage: {
      localUrl: '/images/hero-library.jpg',
      alt: 'Sala de lectura académica con volúmenes históricos de derecho civil y humanidades',
    },
    excerpt:
      'Una revisión de la obra codificadora y filológica del gran humanista americano, para quien la claridad sintáctica era la primera condición de la justicia.',
    body: [
      {
        _type: 'block',
        _key: 'g1',
        style: 'normal',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: 'gs1',
            marks: [],
            text: 'No fue casualidad que el autor del Código Civil más influyente de Hispanoamérica escribiera también la Gramática de la lengua castellana destinada al uso de los americanos. Para Andrés Bello, una ley ambigua o sintácticamente defectuosa era una fuente inagotable de pleitos y arbitrariedades.',
          },
        ],
      },
      {
        _type: 'block',
        _key: 'g2',
        style: 'normal',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: 'gs2',
            marks: [],
            text: 'Releer hoy sus artículos y notas al pie nos recuerda que el rigor jurídico comienza por el respeto irrestricto a la precisión de cada vocablo.',
          },
        ],
      },
    ],
  },
];
