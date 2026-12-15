# hichri-mo.github.io

Bilingual (English / French) portfolio of **Mohamed Hichri**, AI Engineer (LLM, RAG & GenAI).

Built on the open-source [Magic UI portfolio template](https://github.com/dillionverma/portfolio) (MIT, see `LICENSE`) with:

- **Next.js 16** (App Router) + TypeScript, **Tailwind CSS v4**, **shadcn/ui**, **Magic UI** (BlurFade, Dock, FlickeringGrid, BorderBeam, NumberTicker)
- **EN/FR** with `next-intl` (`/en`, `/fr`, browser-language detection, choice remembered in a cookie)
- **Light / dark** themes with `next-themes` (follows the system by default)
- **3D** orbit around the avatar with `three` + `@react-three/fiber` (static fallback on reduced motion / no WebGL)
- **Project slider** with Embla (swipe, arrows, dots, keyboard, autoplay paused on hover/focus)
- **FAQ chatbot** answering from a local JSON file with `fuse.js` (no API, no cost)

Sections: Hero → Experience → Skills → Education → Projects → Current client → Contact.

## Run it

Requires Node 18+ and pnpm.

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm build        # static site in out/
pnpm start        # serve out/ locally
pnpm lint
```

## Where things are

| What | File |
|---|---|
| All CV content (EN + FR) | `src/data/resume.tsx` |
| Interface text (titles, buttons, aria-labels) | `messages/en.json`, `messages/fr.json` |
| Chatbot questions and answers | `content/faq.en.json`, `content/faq.fr.json` |
| Colors (light + dark tokens) | `src/app/globals.css` |
| Page layout / section order | `src/app/[locale]/page.tsx` |
| Sections | `src/components/section/*` |
| 3D orbit | `src/components/three/*` |
| Slider | `src/components/project-carousel.tsx`, `src/components/project-card.tsx` |
| Chatbot | `src/components/faq-chat.tsx` |

Every text field in `resume.tsx` is `{ en: "...", fr: "..." }`. Dates are `"YYYY-MM"` and are formatted automatically per language.

## Fill the placeholders

Search the project for `[PLACEHOLDER` to find them all:

- **Profile photo:** put a square image in `public/` (e.g. `public/me.jpg`) and set `avatarUrl: "/me.jpg"` in `resume.tsx`. Until then the avatar shows "MH".
- **Company / school logos:** put them in `public/` and set each `logoUrl`. Until then a monogram is shown.
- **Project screenshots or videos:** set `image` or `video` on a project. Until then a grid panel with the project's key figure is shown.
- **Certification links:** set `href` on each certification to make its chip clickable.
- **Availability** (chatbot): edit the `availability` answer in both FAQ files.
- **Site URL:** defaults to `https://hichri-mo.github.io`; change `url` in `resume.tsx` if you move to a custom domain.

## How to…

**Add a project:** add an entry to `DATA.projects` in `src/data/resume.tsx`:

```ts
{
  title: { en: "My project", fr: "Mon projet" },
  year: "2026",
  context: { en: "Personal project", fr: "Projet personnel" },
  keyFigure: "10×",                       // shown on the placeholder image
  technologies: ["Python", "FastAPI"],
  description: { en: "…", fr: "…" },
  clientProject: false,                   // true shows the "Client project" badge
  image: "/projects/my-project.png",
  video: "",
},
```

**Add a job:** add an entry to `DATA.work` (newest first; the first one is open by default).

**Add a FAQ entry:** add the same `id` to both `content/faq.en.json` and `content/faq.fr.json`:

```json
{
  "id": "rust",
  "question": "Do you write Rust?",
  "keywords": ["rust", "engine"],
  "answer": "Yes: …",
  "suggested": false
}
```

`keywords` are matched first (accents and case ignored), then a fuzzy search on the question. `suggested: true` shows it as a chip in the chat.

**Change a translation:** edit `messages/en.json` / `messages/fr.json`. Both files must keep the same keys.

## Deploy to GitHub Pages

The site is a static export (`output: "export"`), published at <https://hichri-mo.github.io> by `.github/workflows/deploy.yml` on every push to `main`.

One-time setup: the repo must be named `hichri-mo.github.io`, and **Settings → Pages → Source** must be set to **GitHub Actions**.

GitHub Pages has no server, so API routes, redirects and custom headers are not available. `/` picks `/en/` or `/fr/` in the browser (`src/app/(root)/page.tsx`), and `src/app/global-not-found.tsx` becomes `404.html`.

## Credits

Template by [Dillion Verma](https://github.com/dillionverma/portfolio), MIT license.
