'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, Menu, X } from 'lucide-react';

const PUBLICATIONS_LINKS = [
  {
    name: 'Noticias jurídicas',
    href: '/noticias-juridicas',
    description: 'Jurisprudencia, doctrina y análisis normativo',
  },
  {
    name: 'Bitácora de viaje',
    href: '/bitacora-de-viaje',
    description: 'Crónicas de ruta, geografía y cuadernos de campo',
  },
  {
    name: 'Cúspides e historias',
    href: '/cuspides-e-historias',
    description: 'Ensayos históricos, perfiles y memoria institucional',
  },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (
    pathname?.startsWith('/studio') ||
    pathname?.startsWith('/editar')
  ) {
    return null;
  }

  const isPublicationActive = PUBLICATIONS_LINKS.some(
    (link) => pathname === link.href
  );

  return (
    <header className="sticky top-0 z-50 w-full bg-[#FFFFFF] border-b border-[#E5E7EB] shadow-[0_4px_12px_rgba(17,24,39,0.04)]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 h-20 flex items-center justify-between gap-8">
        {/* Left: Brand Wordmark */}
        <Link
          href="/"
          className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-[#0F2942] whitespace-nowrap shrink-0 flex items-center gap-3 group"
        >
          <span>CRITERIO Y RUMBO</span>
        </Link>

        {/* Right: Desktop Navigation */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-[#111827]"
        >
          <Link
            href="/"
            className={`py-2 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
              pathname === '/'
                ? 'border-[#B48A3E] text-[#0F2942] font-semibold'
                : 'border-transparent text-[#4B5563] hover:text-[#0F2942]'
            }`}
          >
            Inicio
          </Link>

          {/* Dropdown Publicaciones */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setDropdownOpen((prev) => !prev)}
              aria-expanded={dropdownOpen}
              className={`flex items-center gap-1.5 py-2 transition-colors whitespace-nowrap shrink-0 border-b-2 cursor-pointer ${
                isPublicationActive || dropdownOpen
                  ? 'border-[#B48A3E] text-[#0F2942] font-semibold'
                  : 'border-transparent text-[#4B5563] hover:text-[#0F2942]'
              }`}
            >
              <span>Publicaciones</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-150 ${
                  dropdownOpen ? 'rotate-180 text-[#B48A3E]' : ''
                }`}
              />
            </button>

            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-72 bg-[#FFFFFF] border border-[#E5E7EB] rounded-[4px] shadow-[0_8px_24px_rgba(17,24,39,0.08)] py-2 z-50">
                <div className="px-4 py-1.5 border-b border-[#E5E7EB] mb-1">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#B48A3E]">
                    Secciones Editoriales
                  </span>
                </div>
                {PUBLICATIONS_LINKS.map((item) => {
                  const active = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setDropdownOpen(false)}
                      className={`block px-4 py-2.5 transition-colors ${
                        active
                          ? 'bg-[#FAFAFA] text-[#0F2942] font-semibold'
                          : 'text-[#111827] hover:bg-[#FAFAFA]'
                      }`}
                    >
                      <div className="text-sm font-medium text-[#0F2942]">
                        {item.name}
                      </div>
                      <div className="text-xs text-[#4B5563] mt-0.5 leading-snug">
                        {item.description}
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          <Link
            href="/historia-y-contactos"
            className={`py-2 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
              pathname === '/historia-y-contactos'
                ? 'border-[#B48A3E] text-[#0F2942] font-semibold'
                : 'border-transparent text-[#4B5563] hover:text-[#0F2942]'
            }`}
          >
            Historia y contactos
          </Link>
        </nav>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
          className="md:hidden p-2.5 text-[#0F2942] hover:bg-[#FAFAFA] border border-[#E5E7EB] rounded-[4px] transition-colors"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#FFFFFF] border-b border-[#E5E7EB] px-4 pt-3 pb-6 space-y-4">
          <div className="flex flex-col space-y-1">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className={`px-3 py-2.5 rounded-[4px] text-base font-medium ${
                pathname === '/'
                  ? 'bg-[#0F2942] text-[#FFFFFF]'
                  : 'text-[#111827] hover:bg-[#FAFAFA]'
              }`}
            >
              Inicio
            </Link>

            <div className="pt-2 pb-1 px-3">
              <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#B48A3E]">
                Publicaciones
              </span>
            </div>

            {PUBLICATIONS_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`pl-6 pr-3 py-2.5 rounded-[4px] text-sm font-medium ${
                  pathname === item.href
                    ? 'bg-[#0F2942] text-[#FFFFFF]'
                    : 'text-[#4B5563] hover:bg-[#FAFAFA] hover:text-[#0F2942]'
                }`}
              >
                {item.name}
              </Link>
            ))}

            <div className="pt-2 border-t border-[#E5E7EB] mt-2">
              <Link
                href="/historia-y-contactos"
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-3 py-2.5 rounded-[4px] text-base font-medium ${
                  pathname === '/historia-y-contactos'
                    ? 'bg-[#0F2942] text-[#FFFFFF]'
                    : 'text-[#111827] hover:bg-[#FAFAFA]'
                }`}
              >
                Historia y contactos
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
