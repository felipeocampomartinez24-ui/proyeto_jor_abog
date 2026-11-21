# AGENTS.md

## Commands
- Install: `npm install` (lockfile: `package-lock.json`).
- Dev: `npm run dev` (Next.js dev server).
- Build: `npm run build`; start production: `npm run start`.
- Lint: `npm run lint` (runs `eslint .`; `next.config.ts` sets `eslint.ignoreDuringBuilds: true`, so lint is not enforced by build).
- Clean: `npm run clean`.
- No test script/typecheck script configured. `tsconfig.json` is `strict` with `noEmit`; `next.config.ts` keeps `typescript.ignoreBuildErrors: false`.

## Architecture (Next.js App Router + Sanity)
- `app/`: routes. Home (`app/page.tsx`) loads featured + all posts; category pages (`app/noticias-juridicas`, `app/bitacora-de-viaje`, `app/cuspides-e-historias`) load by category; article detail is `app/articulo/[slug]/page.tsx`; static/about page is `app/historia-y-contactos/page.tsx`.
- `app/studio/[[...index]]/page.tsx`: embedded Sanity Studio v3 (`next-sanity/studio`) using `sanity.config.ts`. It renders setup instructions when Sanity is not configured.
- `components/`: presentation/feed components. `PostCard.tsx` also exports `formatEditorialDate` and `resolvePostImage`; `CategoryListing.tsx` renders category header + grid.
- `sanity/`: CMS integration. `env.ts` reads `NEXT_PUBLIC_SANITY_*`; `lib/client.ts` creates client; `lib/queries.ts` contains GROQ + data access; `lib/image.ts` builds image URLs; `schemaTypes/post.ts` defines the `post` document; `lib/fallbackData.ts` holds `Post`/`CategorySlug` types, category labels/descriptions, and local fallback posts.

## Content/Data Gotchas
- Sanity has a local fallback mode. `isSanityConfigured` in `sanity/env.ts` is false unless `NEXT_PUBLIC_SANITY_PROJECT_ID` is set, matches `/^[a-z0-9-]+$/`, and is not the placeholders/default (`tu_project_id_de_sanity`, `criterioyrumbo`). When unconfigured, fetch fails, or Sanity returns empty where handled, queries fall back to `FALLBACK_POSTS`.
- Category slugs are fixed: `noticias-juridicas`, `bitacora-de-viaje`, `cuspides-e-historias`. Keep them aligned across `sanity/schemaTypes/post.ts`, `sanity/lib/fallbackData.ts`, route folders under `app/`, and query filters.
- Post images may be Sanity assets or local fallback URLs (`mainImage.localUrl`). Use `resolvePostImage`/existing image helpers; remote images are allowlisted in `next.config.ts` for `cdn.sanity.io` and `picsum.photos`.
- Pages/query functions use `revalidate = 60` / `next: { revalidate: 60 }`; content updates are ISR-cached, not instant.

## Config & Environment
- Copy `.env.example` to `.env.local` for local config. Sanity vars used by code: `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, `NEXT_PUBLIC_SANITY_API_VERSION`. Site data (URL, contact, ISSN, social links) lives in `lib/siteConfig.ts` and reads `NEXT_PUBLIC_*` variables; all are optional.
- TypeScript path alias: `@/*` maps to repo root (`tsconfig.json`). Styling is Tailwind CSS v4 via `@tailwindcss/postcss` and `@tailwindcss/typography`; global theme/fonts are in `app/globals.css` and `app/layout.tsx`.
- `next.config.ts`: `reactStrictMode`, `poweredByHeader: false`, security headers, and an image allowlist for `cdn.sanity.io` and `picsum.photos`. ESLint uses the flat config in `eslint.config.mjs`.
