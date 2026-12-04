import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  ExternalLink,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Scale,
  Users,
} from 'lucide-react';
import { siteConfig } from '@/lib/siteConfig';

export const metadata: Metadata = {
  title: `Historia y contactos — ${siteConfig.name}`,
  description:
    'Historia de la Escuela Laboral y Sindical (ELASI) de la Universidad de Caldas y canales de contacto del Semillero Ius Variandi y la Clínica Sociojurídica.',
};

const HISTORY_PARAGRAPHS = [
  'La Escuela Laboral y Sindical (ELASI) es un proyecto académico de la Universidad de Caldas que nace del compromiso de la institución con la formación crítica, la investigación y la defensa de los derechos laborales y sindicales. Desde su creación, la Escuela convoca a estudiantes, docentes, trabajadores y organizaciones sociales en torno a un propósito común: comprender el derecho del trabajo como una herramienta viva al servicio de la dignidad humana.',
  'La Clínica Sociojurídica de la Universidad de Caldas constituye uno de los pilares de este proyecto. A través del acompañamiento jurídico a trabajadores y organizaciones sindicales, la Clínica traduce el conocimiento académico en acción concreta: orienta, documenta y litiga casos que afectan derechos fundamentales, al tiempo que forma a los estudiantes en el ejercicio responsable y ético de la profesión.',
  'El Semillero Ius Variandi articula la investigación formativa con el debate sobre las transformaciones del derecho laboral. Sus integrantes exploran la jurisprudencia, la doctrina y las reformas normativas que inciden en las relaciones de trabajo, y producen análisis que alimentan la discusión académica y el trabajo de incidencia de la Escuela.',
  'La proyección internacional de ELASI se expresa en la participación de sus miembros en escenarios académicos, redes de investigación y espacios de cooperación con universidades y organizaciones de otros países. Estos intercambios permiten contrastar experiencias, actualizar los debates y situar la realidad laboral colombiana en el contexto global de los derechos humanos.',
  'En ELASI entendemos el derecho como un instrumento de transformación social. La defensa de la dignidad humana no se agota en la norma: exige formación, investigación y acción colectiva. Por eso, este portal reúne análisis, documentos y reflexiones que buscan fortalecer el pensamiento crítico y acompañar las luchas por un trabajo digno, seguro y justo.',
];

export default function HistoriaYContactosPage() {
  const { contact } = siteConfig;

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-8 py-12 sm:py-16 space-y-14">
      {/* Encabezado Institucional */}
      <header className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-[8px] p-8 sm:p-12 space-y-4">
        <span className="text-xs font-semibold uppercase tracking-[0.06em] text-[#B48A3E] block">
          Escuela Laboral y Sindical · Universidad de Caldas
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#111827] tracking-[-0.02em]">
          Historia y contactos
        </h1>
        <div className="w-16 h-[2px] bg-[#B48A3E]" />
        <p className="text-lg text-[#4B5563] max-w-3xl leading-relaxed">
          Un espacio de encuentro entre el conocimiento jurídico, la
          investigación y la defensa de los derechos laborales y sindicales,
          comprometido con la construcción de una sociedad más justa.
        </p>
      </header>

      {/* Nuestra historia */}
      <section
        aria-labelledby="nuestra-historia"
        className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-[8px] p-8 sm:p-12"
      >
        <div className="max-w-4xl">
          <div className="space-y-2 border-b border-[#E5E7EB] pb-6">
            <span className="text-xs font-semibold uppercase tracking-[0.06em] text-[#B48A3E]">
              Nuestra historia
            </span>
            <h2
              id="nuestra-historia"
              className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#111827] tracking-[-0.015em]"
            >
              El derecho al servicio de la dignidad humana
            </h2>
          </div>

          <div className="mt-8 space-y-5 text-[17px] leading-[29px] text-[#111827]">
            {HISTORY_PARAGRAPHS.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-10 pt-8 border-t border-[#E5E7EB] grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="flex items-start gap-3">
              <Scale className="w-5 h-5 text-[#B48A3E] shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-[#0F2942]">
                  Formación crítica
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#4B5563]">
                  Espacios de estudio y debate sobre el derecho del trabajo y
                  los derechos humanos.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Users className="w-5 h-5 text-[#B48A3E] shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-[#0F2942]">
                  Acompañamiento jurídico
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#4B5563]">
                  Orientación y representación de trabajadores y organizaciones
                  sindicales.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <GraduationCap className="w-5 h-5 text-[#B48A3E] shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-[#0F2942]">
                  Investigación aplicada
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#4B5563]">
                  Análisis de jurisprudencia, doctrina y reformas laborales con
                  proyección social.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contactos */}
      <section aria-labelledby="contactos" className="space-y-8">
        <div className="space-y-2">
          <span className="text-xs font-semibold uppercase tracking-[0.06em] text-[#B48A3E]">
            Canales oficiales
          </span>
          <h2
            id="contactos"
            className="font-serif text-2xl sm:text-3xl font-semibold text-[#111827]"
          >
            Contacto
          </h2>
          <div className="w-16 h-[2px] bg-[#B48A3E]" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Semillero Ius Variandi */}
          <article className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-[8px] p-8 space-y-5">
            <div className="space-y-1 border-b border-[#E5E7EB] pb-4">
              <h3 className="font-serif text-xl font-semibold text-[#0F2942]">
                {contact.semillero.name}
              </h3>
              <p className="text-sm text-[#4B5563]">
                {contact.semillero.contactName}
              </p>
            </div>

            <ul className="space-y-3 text-sm text-[#111827]">
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#B48A3E] shrink-0 mt-0.5" />
                <a
                  href={`mailto:${contact.semillero.email}`}
                  className="hover:text-[#0F2942] hover:underline break-all"
                >
                  {contact.semillero.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#B48A3E] shrink-0 mt-0.5" />
                <a
                  href={contact.semillero.phoneHref}
                  className="hover:text-[#0F2942] hover:underline"
                >
                  {contact.semillero.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#B48A3E] shrink-0 mt-0.5" />
                <span className="text-[#4B5563]">{contact.address}</span>
              </li>
            </ul>
          </article>

          {/* Clínica Sociojurídica */}
          <article className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-[8px] p-8 space-y-5">
            <div className="space-y-1 border-b border-[#E5E7EB] pb-4">
              <h3 className="font-serif text-xl font-semibold text-[#0F2942]">
                {contact.clinica.name}
              </h3>
              <p className="text-sm text-[#4B5563]">
                Acompañamiento y asesoría jurídica
              </p>
            </div>

            <ul className="space-y-3 text-sm text-[#111827]">
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#B48A3E] shrink-0 mt-0.5" />
                <a
                  href={`mailto:${contact.clinica.email}`}
                  className="hover:text-[#0F2942] hover:underline break-all"
                >
                  {contact.clinica.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#B48A3E] shrink-0 mt-0.5" />
                <span className="text-[#4B5563]">{contact.clinica.address}</span>
              </li>
            </ul>

            <a
              href={contact.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#0F2942] hover:text-[#B48A3E] transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              Ver ubicación en Google Maps
            </a>
          </article>
        </div>
      </section>

      {/* Cierre institucional */}
      <section className="bg-[#0F2942] text-[#FFFFFF] rounded-[8px] p-8 sm:p-12">
        <div className="max-w-3xl space-y-4">
          <span className="text-xs font-semibold uppercase tracking-[0.06em] text-[#B48A3E]">
            Universidad de Caldas
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold">
            Conoce nuestras publicaciones
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-white/80">
            Explora los análisis, crónicas e investigaciones producidos por la
            Escuela Laboral y Sindical y sus semilleros.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-[#FFFFFF] text-[#0F2942] text-sm font-semibold px-5 py-2.5 rounded-[4px] hover:bg-[#FAFAFA] transition-colors"
          >
            <span>Ir a las publicaciones</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
