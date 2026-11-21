import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Compass } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-8 py-20 sm:py-28">
      <div className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-[8px] p-8 sm:p-14 text-center space-y-6">
        <div className="mx-auto w-14 h-14 rounded-full bg-[#FAFAFA] border border-[#E5E7EB] flex items-center justify-center">
          <Compass className="w-7 h-7 text-[#B48A3E]" />
        </div>

        <div className="space-y-3">
          <span className="text-xs font-semibold uppercase tracking-[0.06em] text-[#B48A3E]">
            Error 404
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#111827] tracking-[-0.02em]">
            La página que buscas no existe
          </h1>
          <div className="w-16 h-[2px] bg-[#B48A3E] mx-auto" />
          <p className="text-base leading-[26px] text-[#4B5563] max-w-xl mx-auto">
            El enlace puede haber cambiado o la publicación ya no está
            disponible. Vuelve a la portada para continuar explorando el
            archivo editorial.
          </p>
        </div>

        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-[#0F2942] text-[#FFFFFF] text-sm font-medium px-5 py-2.5 rounded-[4px] hover:bg-[#0F2942]/90 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Volver a la portada</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
