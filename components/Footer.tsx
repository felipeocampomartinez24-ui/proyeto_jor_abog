'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Lock, Mail, MapPin, Phone } from 'lucide-react';
import { siteConfig } from '@/lib/siteConfig';

export default function Footer() {
  const pathname = usePathname();

  if (
    pathname?.startsWith('/studio') ||
    pathname?.startsWith('/editar')
  ) {
    return null;
  }

  return (
    <footer className="bg-[#0F2942] text-[#FFFFFF] border-t border-[#B48A3E]/30 mt-20">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          {/* Columna 1: Identidad y Descripción */}
          <div className="md:col-span-5 space-y-4">
            <Link
              href="/"
              className="font-serif text-2xl font-bold tracking-tight text-[#FFFFFF] inline-block"
            >
              {siteConfig.name.toUpperCase()}
            </Link>
            <div className="w-12 h-[2px] bg-[#B48A3E]" />
            <p className="text-sm text-white/80 leading-relaxed max-w-md">
              {siteConfig.footerDescription}
            </p>
          </div>

          {/* Columna 2: Enlaces a las 4 secciones */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.06em] text-[#B48A3E]">
              Secciones del Portal
            </h3>
            <ul className="space-y-2.5 text-sm text-white/85">
              <li>
                <Link
                  href="/noticias-juridicas"
                  className="hover:text-[#B48A3E] transition-colors"
                >
                  Noticias jurídicas
                </Link>
              </li>
              <li>
                <Link
                  href="/bitacora-de-viaje"
                  className="hover:text-[#B48A3E] transition-colors"
                >
                  Bitácora de viaje
                </Link>
              </li>
              <li>
                <Link
                  href="/cuspides-e-historias"
                  className="hover:text-[#B48A3E] transition-colors"
                >
                  Cúspides e historias
                </Link>
              </li>
              <li>
                <Link
                  href="/historia-y-contactos"
                  className="hover:text-[#B48A3E] transition-colors"
                >
                  Historia y contactos
                </Link>
              </li>
            </ul>
          </div>

          {/* Columna 3: Datos de Contacto */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.06em] text-[#B48A3E]">
              Contacto Editorial
            </h3>
            <ul className="space-y-3 text-sm text-white/85">
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#B48A3E] shrink-0 mt-0.5" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="hover:underline break-all"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              {siteConfig.contact.whatsapp && (
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#B48A3E] shrink-0" />
                  <a
                    href={siteConfig.contact.whatsapp.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline"
                  >
                    {siteConfig.contact.whatsapp.display}
                  </a>
                </li>
              )}
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#B48A3E] shrink-0 mt-0.5" />
                <span>{siteConfig.contact.city}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Barra inferior: Copyright y Acceso editorial discreto */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/65">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. Todos los derechos
            reservados.
            {siteConfig.issn ? ` ISSN ${siteConfig.issn}.` : ''}
          </p>

          <Link
            href="/editar"
            className="inline-flex items-center gap-1.5 text-white/60 hover:text-[#B48A3E] transition-colors py-1 px-2 rounded-[4px] hover:bg-white/5"
            title="Panel privado de gestión editorial"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Acceso Editorial</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
