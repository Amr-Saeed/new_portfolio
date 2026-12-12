# Amr Saeed portfolio

Next.js (App Router), TypeScript, Tailwind CSS, React Three Fiber.

    npm install
    npm run dev      # http://localhost:3000

Deploy: push to GitHub and import the repo in Vercel.

- Text and projects: `lib/projects.ts`, `app/about/page.tsx`, `components/ContactForm.tsx`
- Point cloud scenes: `lib/shapes.ts`, per-page look in `components/PointCloud.tsx`
- Work list scroll and warp: `components/WorkList.tsx` (filters in `components/Filters.tsx`)
- Headline scramble and liquid swirl: `components/Headline.tsx`, `lib/fx.ts`
- Hover text scramble: `components/Scr.tsx`
- Page change animation: `components/Shell.tsx`
- Sound: drop a track you have the rights to at `public/audio/theme.mp3` and it plays on a loop instead of the generated drone (`lib/sound.ts`)
- Colors and fonts: `app/globals.css`
