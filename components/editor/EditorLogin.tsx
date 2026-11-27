'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Eye, EyeOff, Loader2, Lock } from 'lucide-react';

export default function EditorLogin() {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!password.trim()) {
      setError('Ingresa la contraseña editorial.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/auth-editor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        error?: string;
      };

      if (!response.ok) {
        setError(
          data.error || 'No fue posible validar la contraseña. Intenta de nuevo.'
        );
        return;
      }

      router.refresh();
    } catch {
      setError('No se pudo conectar con el servidor. Intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto w-full max-w-md">
      <div className="rounded-[6px] border border-[#E5E7EB] bg-[#FFFFFF] p-8 sm:p-10 shadow-[0_12px_40px_rgba(17,24,39,0.06)]">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-[#B48A3E]/40 bg-[#B48A3E]/10">
            <Lock className="h-5 w-5 text-[#B48A3E]" />
          </div>
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B48A3E]">
            Área reservada
          </p>
          <h1 className="font-serif text-3xl font-bold tracking-[-0.02em] text-[#0F2942]">
            Acceso Editorial
          </h1>
          <div className="mx-auto mt-4 h-[2px] w-12 bg-[#B48A3E]" />
          <p className="mt-4 text-sm leading-relaxed text-[#4B5563]">
            Ingresa la contraseña del consejo editorial para administrar las
            publicaciones de Criterio y Rumbo.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="editor-password"
              className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.06em] text-[#4B5563]"
            >
              Contraseña
            </label>
            <div className="relative">
              <input
                id="editor-password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="current-password"
                autoFocus
                placeholder="••••••••"
                className="w-full rounded-[4px] border border-[#D1D5DB] bg-[#FFFFFF] px-3.5 py-2.5 pr-11 text-sm text-[#111827] outline-none transition focus:border-[#0F2942] focus:ring-2 focus:ring-[#0F2942]/10"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={
                  showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'
                }
                className="absolute inset-y-0 right-0 flex w-10 items-center justify-center text-[#6B7280] transition hover:text-[#0F2942]"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          {error && (
            <p
              role="alert"
              className="rounded-[4px] border border-[#F3C7C7] bg-[#FDF2F2] px-3 py-2 text-sm text-[#9B1C1C]"
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-[4px] bg-[#0F2942] px-4 py-2.5 text-sm font-semibold text-[#FFFFFF] transition hover:bg-[#0B1F33] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Verificando…
              </>
            ) : (
              'Entrar al panel'
            )}
          </button>
        </form>

        <div className="mt-8 border-t border-[#E5E7EB] pt-5">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#4B5563] transition hover:text-[#0F2942]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Volver al sitio público
          </Link>
        </div>
      </div>

      <p className="mt-6 text-center text-xs leading-relaxed text-[#6B7280]">
        La sesión se mantiene activa durante 24 horas en este navegador.
      </p>
    </div>
  );
}
