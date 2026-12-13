# Portfolio-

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
pnpm build        # production build
pnpm start        # serve the build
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
- **Site URL:** copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL` (also set it in Vercel).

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

## AI chat (OpenRouter)

The chat calls `src/app/api/chat/route.ts`, which sends the question to [OpenRouter](https://openrouter.ai) with a system prompt built only from `resume.tsx` and the FAQ files. The API key never reaches the browser.

- Set `OPENROUTER_API_KEY` and `OPENROUTER_MODEL` in `.env` (local) and in Vercel's environment variables (production). `.env` is git-ignored.
- `OPENROUTER_MODEL` can list several models separated by commas, e.g. `google/gemma-4-26b-a4b-it:free,openai/gpt-4o`: OpenRouter tries them in order (free models are often rate-limited).
- If the AI is unavailable (no key, rate limit, network error), the chat answers from the local FAQ files instead.
- Limits: 20 questions per visitor IP per 10 minutes, 500 characters per message, last 10 messages sent as context.

## Deploy to Vercel

1. Push this repo to GitHub.
2. On [vercel.com](https://vercel.com), **Add New → Project**, import the repo. Vercel detects Next.js and pnpm.
3. Add the environment variable `NEXT_PUBLIC_SITE_URL` = your Vercel URL (or custom domain).
4. Deploy. `/` redirects to `/en` or `/fr` based on the visitor's browser language.

## Credits

Template by [Dillion Verma](https://github.com/dillionverma/portfolio), MIT license.
