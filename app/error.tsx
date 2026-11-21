'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { Home, RefreshCw } from 'lucide-react';

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error('Error de renderizado editorial:', error);
  }, [error]);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-8 py-20 sm:py-28">
      <div className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-[8px] p-8 sm:p-14 text-center space-y-6">
        <div className="mx-auto w-14 h-14 rounded-full bg-[#FAFAFA] border border-[#E5E7EB] flex items-center justify-center">
          <RefreshCw className="w-7 h-7 text-[#B48A3E]" />
        </div>

        <div className="space-y-3">
          <span className="text-xs font-semibold uppercase tracking-[0.06em] text-[#B48A3E]">
            Error inesperado
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#111827] tracking-[-0.02em]">
            No pudimos cargar esta sección
          </h1>
          <div className="w-16 h-[2px] bg-[#B48A3E] mx-auto" />
          <p className="text-base leading-[26px] text-[#4B5563] max-w-xl mx-auto">
            El contenido editorial no está disponible en este momento. Puedes
            reintentar la carga o volver a la portada.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-2 bg-[#0F2942] text-[#FFFFFF] text-sm font-medium px-5 py-2.5 rounded-[4px] hover:bg-[#0F2942]/90 transition-colors cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Reintentar</span>
          </button>
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-[#FFFFFF] text-[#0F2942] text-sm font-medium px-5 py-2.5 rounded-[4px] border border-[#0F2942] hover:bg-[#FAFAFA] transition-colors"
          >
            <Home className="w-4 h-4" />
            <span>Ir a la portada</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
