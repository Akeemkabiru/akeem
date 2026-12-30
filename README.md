# akeemkabiru

Akeem Kabiru's portfolio: software engineering now, computational science next. Built with Next.js (App Router), React, TypeScript, Tailwind CSS and MDX. Every page is static.

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run typecheck
npm run build
npm run preview    # production build with drafts included, for review only
```

Set `NEXT_PUBLIC_SITE_URL` (for example `https://example.com`) in production. Canonical links, the sitemap and share images depend on it. On Vercel it falls back to the project's production domain.

## Where things live

| Folder | Holds |
| --- | --- |
| `app/` | Routes, metadata, sitemap, share images |
| `components/` | UI, grouped by the feature it belongs to |
| `content/` | All copy: MDX entries and typed data files |
| `lib/` | Content loading and validation, the simulation, SEO |
| `styles/` | Design tokens, base styles, prose, motion |

## Changing content

| To | Do this |
| --- | --- |
| Add a software project | Add `content/work/<slug>.mdx` |
| Publish an article or note | Add `content/writing/<slug>.mdx` |
| Add an experiment | Copy `content/experiments/_template.mdx` to `<slug>.mdx` |
| Add a product | Add an entry to `content/products.ts` |
| Edit the biography | `content/profile.ts` |
| Edit links or navigation | `content/site.ts` |
| Edit research interests | `content/science.ts` |

Each MDX file exports `metadata`, checked against a schema in `lib/content/`. A mistake fails the build and names the file. Files starting with `_` are ignored.

Articles in the `computational-science` category also appear on `/science`.

**Screenshots.** Project covers are drawn schematics until there is a real image. Put the image in `public/` and change the cover:

```js
cover: { kind: "image", src: "/work/rivheal.png", alt: "…", width: 1600, height: 1000 }
```

Inside a case study, use `<Screenshot src alt width height caption />`.

**Drafts.** Add `draft: true` to an entry's `metadata` to keep it out of production. It still shows in `npm run dev` and `npm run preview`. To publish, remove the flag (articles also need a `published` date). Several entries are drafts until the questions in `CONTENT_VERIFICATION.md` are settled.

**Navigation.** Products and Writing join the menus and sitemap once they have something published.

**Missing facts.** Wrap them in `<AuthorNote>`. Notes show in `npm run dev` and never in production. Search `content/` and `app/` for `AuthorNote` to see what's outstanding.

**MDX components.** `AreaGrid`, `TermList`, `Figure`, `Screenshot`, `StepFlow`, `StateTable`, `PotentialExplorer` and `AuthorNote` work without an import. Maths is written in LaTeX between `$` signs.

## Scientific visualisations

3Dmol.js, NGL, Three.js and Plotly are deliberately not installed. When an experiment needs one, write a client component in `components/science/`, load it with `next/dynamic` and import it in that experiment's MDX file. Only that page then downloads it.

## Design rules

- **Two voices.** `data-voice="software"` sets headings in Schibsted Grotesk, `data-voice="science"` in STIX Two. `<Page voice>` sets it for a page.
- **One accent.** `accent` marks one thing at a time. It isn't decoration.
- **Tokens first.** Colours, type sizes and spacing are in `styles/tokens.css`. Each colour carries its light and dark value.
- **Motion is optional.** Everything works with reduced motion, and the simulation starts paused.
# akeem
