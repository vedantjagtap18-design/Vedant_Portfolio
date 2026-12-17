# Vedant Jagtap — The Two Sides

A responsive React + Vite portfolio with an interactive split-screen landing page and separate Logic and Art sections.

## Run locally

1. Install Node.js (LTS).
2. In this folder run `npm install`.
3. Run `npm run dev` and open the local URL Vite prints.
4. Run `npm run build` before deployment.

## Deploy

Import this folder/repository into Vercel. Framework preset: Vite. Build command: `npm run build`. Output directory: `dist`.

## Poetry archive

- The Art section includes the public **Linesfromheart** poetry archive.
- The archive contains all 71 titled entries parsed from the supplied poetry manuscript.
- Search checks poem titles and full text; category filters and original/reverse ordering are available.
- Selecting a card opens a dedicated, distraction-free reading view.
- Original supplied wording, line breaks, titles and signatures are retained in `src/poetryData.js`.
- Four Marathi poems have additional Marathi-script / Minglish / English reading versions where source material permits; switch versions inside the poem reader. Companion translations are additive and do not replace the original text.
- Hindi Devanagari companion versions are not yet complete; the existing Hindi/Hinglish originals remain unchanged.
- Category assignments are editorial starting points and can be adjusted in the data file.
- The archive is static and public; no login or database is required.

## Other content

- Original supplied images are in `public/assets`.
- Resume PDF and Celonis certificate are included.
- The site has no database or admin dashboard.
