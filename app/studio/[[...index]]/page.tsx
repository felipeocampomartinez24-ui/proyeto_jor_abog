'use client';

import React from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import config from '@/sanity.config';
import { isSanityConfigured } from '@/sanity/env';
import { ArrowLeft, CheckCircle2, Terminal } from 'lucide-react';

const NextStudio = dynamic(
  () => import('next-sanity/studio').then((mod) => mod.NextStudio),
  { ssr: false }
);
const StudioClient = dynamic(() => import('@/components/StudioClient'), {
  ssr: false,
});

export default function StudioPage() {
  if (!isSanityConfigured) {
    return (
      <div className="min-h-screen bg-[#FAFAFA] text-[#111827] py-12 px-4 sm:px-8">
        <div className="max-w-3xl mx-auto bg-[#FFFFFF] border border-[#E5E7EB] rounded-[8px] p-8 sm:p-12 space-y-8">
          <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.06em] text-[#B48A3E]">
                Sanity Studio v3 · Administración Editorial
              </span>
              <h1 className="font-serif text-3xl font-bold text-[#0F2942] mt-1">
                Configuración de Estudio Editorial
              </h1>
            </div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#0F2942] hover:underline"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Volver al portal</span>
            </Link>
          </div>

          <p className="text-base text-[#4B5563] leading-relaxed">
            El estudio de <strong>Sanity CMS v3</strong> ya está integrado en la
            ruta <code>/studio</code>. Para activar el inicio de sesión de
            editores en vivo, vincula tu <code>Project ID</code> gratuito de
            Sanity.io en las variables de entorno:
          </p>

          <div className="space-y-4">
            <h2 className="font-serif text-xl font-semibold text-[#111827] flex items-center gap-2">
              <Terminal className="w-5 h-5 text-[#B48A3E]" />
              <span>1. Variables de entorno (.env.local / Vercel)</span>
            </h2>
            <pre className="bg-[#0F2942] text-[#FFFFFF] p-4 rounded-[4px] text-xs sm:text-sm overflow-x-auto">
              <code>{`NEXT_PUBLIC_SANITY_PROJECT_ID="tu_project_id_real"
NEXT_PUBLIC_SANITY_DATASET="production"
NEXT_PUBLIC_SANITY_API_VERSION="2024-11-01"`}</code>
            </pre>
          </div>

          <div className="space-y-3 bg-[#FAFAFA] border border-[#E5E7EB] rounded-[4px] p-6">
            <h3 className="text-sm font-semibold text-[#0F2942] flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#B48A3E]" />
              <span>Esquema editorial configurado (post.ts)</span>
            </h3>
            <p className="text-xs text-[#4B5563] leading-relaxed">
              Incluye validación para: <strong>Título</strong>,{' '}
              <strong>Slug</strong>, <strong>Categoría</strong> (
              <code>noticias-juridicas</code>, <code>bitacora-de-viaje</code>,{' '}
              <code>cuspides-e-historias</code>), <strong>Autor</strong>,{' '}
              <strong>Fecha de publicación</strong>,{' '}
              <strong>Tiempo de lectura</strong>,{' '}
              <strong>Destacado en Hero</strong>,{' '}
              <strong>Imagen principal con Hotspot y Alt</strong>,{' '}
              <strong>Extracto</strong> y <strong>Cuerpo PortableText</strong>.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return <NextStudio config={config} />;
  return <StudioClient />;
}
