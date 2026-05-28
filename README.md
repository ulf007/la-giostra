# La Giostra

A single-page sports-data app for the seven-manager, seven-club Italian coaching carousel meme.

## Local development

```bash
npm i
npm run dev
```

## Checks

```bash
npm run build
npm test
```

## Lovable Cloud / Supabase

The planned tables and RLS policies live in `supabase/schema.sql`. The running app currently uses the curated local seed in `src/data/seed.ts`, which mirrors the Lovable Cloud shape and can be replaced by Supabase queries later.

## Assets

Replace crest placeholders in `public/assets/crests/` and add manager portraits in `public/assets/managers/`. Portrait filenames are listed in `public/assets/managers/README.md`; square JPG crops work best.
