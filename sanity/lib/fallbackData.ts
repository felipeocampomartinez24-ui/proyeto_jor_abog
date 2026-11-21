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
    _id: 'editorial-1',
    title: 'La Arquitectura del Precedente Constitucional frente a la Incertidumbre Regulatoria',
    slug: 'arquitectura-precedente-constitucional-incertidumbre-regulatoria',
    category: 'noticias-juridicas',
    author: 'Dr. Alejandro Valdivia Morales',
    publishedAt: '2026-11-18T10:00:00Z',
    readingTime: '9 min',
    featured: true,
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
