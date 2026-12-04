'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ExternalLink, Lock, Mail, MapPin, Phone } from 'lucide-react';
import { siteConfig } from '@/lib/siteConfig';

export default function Footer() {
  const pathname = usePathname();

  if (
    pathname?.startsWith('/studio') ||
    pathname?.startsWith('/editar')
  ) {
    return null;
  }

  const { contact } = siteConfig;

  return (
    <footer className="bg-[#0F2942] text-[#FFFFFF] border-t border-[#B48A3E]/30 mt-20">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          {/* Columna 1: Identidad y Descripción */}
          <div className="md:col-span-5 space-y-4">
            <Link
              href="/"
              aria-label="ELASI — Universidad de Caldas, ir al inicio"
              className="inline-flex items-center gap-3"
            >
              <span className="inline-flex items-center rounded-[4px] bg-[#FFFFFF] px-3 py-2">
                <Image
                  src={siteConfig.logo.src}
                  alt={siteConfig.logo.alt}
                  width={siteConfig.logo.width}
                  height={siteConfig.logo.height}
                  sizes="150px"
                  className="h-9 w-auto"
                />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="font-serif text-lg font-bold tracking-tight text-[#FFFFFF]">
                  ELASI
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-white/70">
                  Universidad de Caldas
                </span>
              </span>
            </Link>
            <div className="w-12 h-[2px] bg-[#B48A3E]" />
            <p className="text-sm text-white/80 leading-relaxed max-w-md">
              {siteConfig.footerDescription}
            </p>
          </div>

          {/* Columna 2: Enlaces a las secciones */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.06em] text-[#B48A3E]">
              Secciones del portal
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
          <div className="md:col-span-4 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.06em] text-[#B48A3E]">
              Contacto
            </h3>

            <div className="space-y-1 text-sm text-white/85">
              <p className="font-semibold text-white">{contact.semillero.name}</p>
              <p className="text-white/70 text-xs">
                {contact.semillero.contactName}
              </p>
              <ul className="space-y-1.5 pt-1">
                <li className="flex items-start gap-2">
                  <Mail className="w-3.5 h-3.5 text-[#B48A3E] shrink-0 mt-0.5" />
                  <a
                    href={`mailto:${contact.semillero.email}`}
                    className="hover:underline break-all"
                  >
                    {contact.semillero.email}
                  </a>
                </li>
                <li className="flex items-start gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#B48A3E] shrink-0 mt-0.5" />
                  <a
                    href={contact.semillero.phoneHref}
                    className="hover:underline"
                  >
                    {contact.semillero.phone}
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-1 text-sm text-white/85 pt-3 border-t border-white/10">
              <p className="font-semibold text-white">{contact.clinica.name}</p>
              <ul className="space-y-1.5 pt-1">
                <li className="flex items-start gap-2">
                  <Mail className="w-3.5 h-3.5 text-[#B48A3E] shrink-0 mt-0.5" />
                  <a
                    href={`mailto:${contact.clinica.email}`}
                    className="hover:underline break-all"
                  >
                    {contact.clinica.email}
                  </a>
                </li>
                <li className="flex items-start gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#B48A3E] shrink-0 mt-0.5" />
                  <span className="text-white/80">{contact.clinica.address}</span>
                </li>
                <li>
                  <a
                    href={contact.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#B48A3E] hover:text-[#FFFFFF] transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Ver ubicación en Google Maps
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Barra inferior: Copyright y Acceso editorial discreto */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/65">
          <p className="text-center sm:text-left">
            © {new Date().getFullYear()} ELASI — Escuela Laboral y Sindical ·
            Universidad de Caldas. Todos los derechos reservados.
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
