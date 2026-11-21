import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  BookOpen,
  Compass,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Scale,
  Send,
} from 'lucide-react';
import { siteConfig } from '@/lib/siteConfig';

export const metadata: Metadata = {
  title: `Historia y contactos — ${siteConfig.name}`,
  description:
    'Reseña editorial, principios rectores y canales de comunicación directa con el consejo editorial de Criterio y Rumbo.',
};

export default function HistoriaYContactosPage() {
  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-8 py-12 sm:py-16 space-y-16">
      {/* Encabezado Institucional */}
      <header className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-[8px] p-8 sm:p-12 space-y-4">
        <span className="text-xs font-semibold uppercase tracking-[0.06em] text-[#B48A3E] block">
          Manifiesto & Redacción
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#111827] tracking-[-0.02em]">
          Historia y contactos
        </h1>
        <div className="w-16 h-[2px] bg-[#B48A3E]" />
        <p className="text-lg text-[#4B5563] max-w-3xl leading-relaxed">
          Un espacio de confluencia entre la dogmática jurídica, la observación
          geográfica y la memoria histórica de nuestras instituciones.
        </p>
      </header>

      {/* Reseña editorial en 2 columnas + Tarjeta de contacto directo */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Reseña Editorial del Proyecto (2 columnas internas en 8 columnas del grid) */}
        <section
          aria-label="Reseña editorial"
          className="lg:col-span-8 bg-[#FFFFFF] border border-[#E5E7EB] rounded-[8px] p-8 sm:p-10 space-y-8"
        >
          <div className="space-y-2 border-b border-[#E5E7EB] pb-5">
            <span className="text-xs font-semibold uppercase tracking-[0.06em] text-[#B48A3E]">
              Reseña Editorial
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#111827]">
              La razón jurídica y la brújula del humanismo
            </h2>
          </div>

          {/* Texto en 2 columnas */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-[16px] leading-[26px] text-[#111827]">
            <div className="space-y-4">
              <p>
                <strong>Criterio y Rumbo</strong> nació de una convicción
                compartida por juristas, historiadores y cronistas de viaje: el
                derecho no puede comprenderse cabalmente si se lo aísla de la
                geografía humana y de los procesos históricos que le dieron
                origen. En una época dominada por la inmediatez fragmentaria,
                este portal apuesta por el ensayo reposado, la cita verificable
                y la prosa cuidada.
              </p>
              <p>
                El vocablo <em>Criterio</em> alude a la facultad de discernir
                con rigor metodológico entre la norma contingente y los
                principios permanentes de la justicia. En nuestra sección de{' '}
                <strong>Noticias jurídicas</strong>, examinamos sentencias,
                reformas legislativas y debates constitucionales con espíritu
                crítico e independencia académica.
              </p>
            </div>

            <div className="space-y-4">
              <p>
                Por su parte, el término <em>Rumbo</em> evoca la tradición de
                los cuadernos de bitácora y la exploración del territorio. A
                través de <strong>Bitácora de viaje</strong> y{' '}
                <strong>Cúspides e historias</strong>, recorremos caminos
                andinos, archivos capitulares, puertos históricos y biografías
                intelectuales que forjaron la fisonomía cultural de nuestras
                repúblicas.
              </p>
              <p>
                Creemos en una publicación abierta al diálogo interdisciplinario,
                donde la sobriedad tipográfica del papel impreso dialoga con las
                posibilidades del entorno digital para ofrecer al lector una
                experiencia de lectura limpia, serena y perdurable.
              </p>
            </div>
          </div>

          {/* Tres pilares editoriales */}
          <div className="pt-6 border-t border-[#E5E7EB] grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-[#0F2942] font-semibold text-sm">
                <Scale className="w-4 h-4 text-[#B48A3E]" />
                <span>Rigor Doctrinal</span>
              </div>
              <p className="text-xs text-[#4B5563] leading-relaxed">
                Análisis fundamentado en fuentes primarias, jurisprudencia
                comparada y doctrina clásica.
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-[#0F2942] font-semibold text-sm">
                <Compass className="w-4 h-4 text-[#B48A3E]" />
                <span>Mirada Territorial</span>
              </div>
              <p className="text-xs text-[#4B5563] leading-relaxed">
                Crónicas de campo que conectan el paisaje, la cartografía y la
                vida de las comunidades.
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-[#0F2942] font-semibold text-sm">
                <BookOpen className="w-4 h-4 text-[#B48A3E]" />
                <span>Memoria Histórica</span>
              </div>
              <p className="text-xs text-[#4B5563] leading-relaxed">
                Rescate de hitos republicanos, archivos olvidados y cumbres del
                pensamiento humanista.
              </p>
            </div>
          </div>
        </section>

        {/* Tarjeta de Contacto Directo (4 columnas del grid) */}
        <aside
          aria-label="Contacto directo"
          className="lg:col-span-4 bg-[#FFFFFF] border border-[#E5E7EB] rounded-[8px] p-8 space-y-6"
        >
          <div className="space-y-2 border-b border-[#E5E7EB] pb-4">
            <span className="text-xs font-semibold uppercase tracking-[0.06em] text-[#B48A3E]">
              Canales Oficiales
            </span>
            <h2 className="font-serif text-2xl font-semibold text-[#111827]">
              Contacto Directo
            </h2>
            <p className="text-sm text-[#4B5563]">
              Para envío de manuscritos, correspondencia académica, notas de
              prensa o consultas editoriales:
            </p>
          </div>

          <div className="space-y-4">
            {siteConfig.contact.whatsapp && (
              <a
                href={`${siteConfig.contact.whatsapp.href}?text=${encodeURIComponent(
                  `Hola, deseo comunicarme con el Consejo Editorial de ${siteConfig.name}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3.5 p-4 rounded-[4px] bg-[#FAFAFA] border border-[#E5E7EB] hover:border-[#0F2942] transition-colors group"
              >
                <MessageCircle className="w-5 h-5 text-[#0F2942] shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-semibold text-[#0F2942] group-hover:underline">
                    WhatsApp Editorial
                  </div>
                  <div className="text-xs text-[#4B5563] mt-0.5">
                    Atención directa y envío de crónicas (
                    {siteConfig.contact.whatsapp.display})
                  </div>
                </div>
              </a>
            )}

            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="flex items-start gap-3.5 p-4 rounded-[4px] bg-[#FAFAFA] border border-[#E5E7EB] hover:border-[#0F2942] transition-colors group"
            >
              <Mail className="w-5 h-5 text-[#0F2942] shrink-0 mt-0.5" />
              <div>
                <div className="text-sm font-semibold text-[#0F2942] group-hover:underline">
                  Correo del Consejo Editorial
                </div>
                <div className="text-xs text-[#4B5563] mt-0.5 break-all">
                  {siteConfig.contact.email}
                </div>
              </div>
            </a>

            <div className="flex items-start gap-3.5 p-4 rounded-[4px] bg-[#FAFAFA] border border-[#E5E7EB]">
              <MapPin className="w-5 h-5 text-[#0F2942] shrink-0 mt-0.5" />
              <div>
                <div className="text-sm font-semibold text-[#0F2942]">
                  Redacción
                </div>
                <div className="text-xs text-[#4B5563] mt-0.5">
                  {siteConfig.contact.city}
                </div>
              </div>
            </div>

            <div className="p-4 rounded-[4px] bg-[#FAFAFA] border border-[#E5E7EB] space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#111827]">
                <Globe className="w-4 h-4 text-[#B48A3E]" />
                <span>Redes y Perfiles Académicos</span>
              </div>
              <div className="flex flex-wrap gap-2 pt-1">
                {siteConfig.social.map((network) => (
                  <a
                    key={network.name}
                    href={network.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 text-xs font-medium bg-[#FFFFFF] text-[#0F2942] border border-[#E5E7EB] rounded-[4px] hover:border-[#0F2942] transition-colors"
                  >
                    {network.name}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Botón CTA principal */}
          <div className="pt-2">
            <a
              href={`mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
                'Propuesta de colaboración editorial'
              )}`}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#0F2942] text-[#FFFFFF] text-sm font-medium px-5 py-3 rounded-[4px] hover:bg-[#0F2942]/90 transition-colors"
            >
              <Send className="w-4 h-4" />
              <span>Enviar manuscrito o consulta</span>
            </a>
          </div>

          <div className="pt-4 border-t border-[#E5E7EB] text-xs text-[#4B5563] flex items-center justify-between">
            <span>¿Eres miembro del equipo?</span>
            <Link
              href="/studio"
              className="text-[#0F2942] font-medium hover:underline"
            >
              Ir a Sanity Studio →
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
