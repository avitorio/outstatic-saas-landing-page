# Outstatic SaaS Landing Page

A startup landing page built with [Next.js](https://nextjs.org) and Tailwind CSS, with editable feature sections, a changelog, an FAQ and launch posts managed by [Outstatic](https://outstatic.com).

Outstatic is a Git-based CMS: content is Markdown saved in your GitHub repository, with no database. The hosted dashboard at [outstatic.com](https://outstatic.com) edits Markdown in any GitHub repository, and this template is ready to connect to it.

The copy is for a fictional product, **Acme Pulse**. Replace it with your own.

## Features

- **Next.js 16 static export.** `npm run build` writes plain HTML, CSS and assets to `out/`. No server, API routes or middleware, so it runs on any static host.
- **Outstatic-ready content.** Four collections (features, changelog, FAQ and blog posts) with custom fields, in the `outstatic/` layout the dashboard expects.
- **Landing page sections.** Hero with CTAs and an HTML/CSS product mockup, features grid, "how it works" steps, placeholder testimonials, pricing with a monthly/yearly switch, latest changelog entries, FAQ accordion and a closing CTA band.
- **Pages.** `/features/`, `/pricing/` (plans, comparison table and pricing FAQ), `/changelog/` with a page per entry, `/blog/` with a page per post, privacy and terms placeholders, and a styled 404 page.
- **Drafts stay private.** Documents with `status: "draft"` are left out of every page, the RSS feed and the sitemap.
- **SEO.** Title template, meta descriptions, canonical URLs, Open Graph and Twitter cards with absolute image URLs, JSON-LD (`Organization`, `WebSite`, `SoftwareApplication`, `BlogPosting`), `sitemap.xml`, `robots.txt` and a changelog RSS feed.
- **One config file.** Product name, copy, links, calls to action, brand color and pricing live in `src/config/site.ts`.
- **Design.** Tailwind CSS v4, the Geist font (self-hosted through the `geist` package, no font CDN), light and dark mode that follow the system setting.
- **Accessible.** Skip link, landmarks, visible focus states, a keyboard-friendly mobile menu, `<details>` FAQ accordion, a pricing switch that works without JavaScript, and `prefers-reduced-motion` support.
- **Light on JavaScript.** Markdown is rendered to HTML at build time. The only client components are the header navigation and the mobile menu.

## Use this template

Click **Use this template** at the top of the [GitHub repository](https://github.com/avitorio/outstatic-saas-landing-page) to create your own copy.

Or clone it and start a fresh history:

```bash
git clone https://github.com/avitorio/outstatic-saas-landing-page.git my-landing-page
cd my-landing-page
rm -rf .git
git init
```

Then push it to a new GitHub repository. Outstatic edits content in a GitHub repository, so your copy needs to be on GitHub to connect it.

## Connect to Outstatic

1. Sign in at [outstatic.com](https://outstatic.com) and select a workspace.
2. Click **New Project** and choose **Connect a repository**.
3. Select the GitHub account and the repository you created. The project initially uses the repository's default branch.
4. If the site lives in a subfolder of a monorepo, set that folder (optional).
5. Create the project, then open it to manage your content.

See the [Outstatic documentation](https://outstatic.com/docs) for more.

The repository already contains everything the dashboard reads:

| File | Purpose |
| --- | --- |
| `outstatic/config.json` | Media settings: uploads go to `public/images/` and are referenced as `/images/...`. `mdExtension` is set to `md`. |
| `outstatic/content/collections.json` | The four collections: **Features**, **Changelog**, **FAQ** and **Posts**. |
| `outstatic/content/<collection>/schema.json` | Custom fields for each collection (see [Content collections](#content-collections)). |
| `outstatic/content/<collection>/*.md` | The documents. Frontmatter holds the title, status, author, slug, date and custom fields; the body is Markdown. |
| `outstatic/content/metadata.json` | An index of all documents and their frontmatter, maintained by Outstatic. The site itself doesn't read it. |

**Self-hosting the dashboard (optional).** You can also run the Outstatic dashboard inside a Next.js app, with sign-in through a GitHub OAuth app. See [Setting up GitHub authentication](https://outstatic.com/docs/access-integration/setting-up-github-authentication). This template doesn't include it, because it needs a server and the site is a static export.

## Run locally

You need Node.js 20.9 or newer, the minimum for Next.js 16 (see `engines` in `package.json`). `npm run lint` uses ESLint 10, which needs Node.js 20.19+, 22.13+ or 24+. `.nvmrc` pins Node 24, so with nvm you can run `nvm use`.

```bash
npm install
npm run dev       # start the dev server at http://localhost:3000
npm run build     # build the static site into out/
npx serve out     # preview the built site
```

`next start` doesn't work with a static export. Preview `out/` with any static file server, like `npx serve out` above.

When you edit content in the Outstatic dashboard, the changes are committed to your GitHub repository. Run `git pull` to get them locally.

| Script | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Build the static site into `out/` |
| `npm run lint` | Lint with ESLint (`eslint-config-next`) |
| `npm run typecheck` | Generate Next.js route types, then type-check with `tsc --noEmit` |
| `npm run metadata` | Regenerate `outstatic/content/metadata.json` (optional, see [Metadata](#metadata-optional)) |
| `npm run images` | Re-render the sample SVG artwork to JPG/PNG (only needed if you edit those SVGs) |

## Configure

### Site settings

Edit `src/config/site.ts`:

- `site`: product name, tagline, description, placeholder URL, locale, brand color, default social image, calls to action (sign-up, sign-in and sales links are placeholders), header navigation, footer link groups and social links.
- `home`: copy for the home page sections that don't come from Outstatic: hero, section titles, "how it works" steps, testimonials and the closing CTA. The testimonials are placeholder quotes from fictional people. Replace them or set the array to `[]` to hide the section.
- `pricing`: currency, plans (monthly and yearly price per member, features, CTA) and the rows of the comparison table on `/pricing/`. A plan with `price: null` shows "Custom".

`brandColor` has a light-mode and a dark-mode value. Buttons use white text on the light value and near-black text on the dark value, so pick colors with enough contrast for both. The rest of the palette lives in `src/app/globals.css`. The favicon (`public/favicon.svg`), the icon PNG and the default social image are separate files, so update them too if you change the color.

### Site URL (optional)

`SITE_URL` only affects absolute URLs: canonical links, social cards (`og:image`), `sitemap.xml`, `robots.txt` and the RSS feed. Nothing requires it. Without it, `src/lib/site-url.ts` uses the first of these that is set:

1. `SITE_URL`
2. `NEXT_PUBLIC_SITE_URL`
3. `VERCEL_PROJECT_PRODUCTION_URL` (set by Vercel, `https://` is added)
4. `URL` (set by Netlify)
5. `CF_PAGES_URL` (set by Cloudflare Pages; it is the URL of that deployment)
6. `url` in `src/config/site.ts` (`https://example.com`)
7. `http://localhost:3000`

For a custom domain, set `SITE_URL` to it, without a trailing slash: copy `.env.example` to `.env` for local builds, or add it in your host's environment variable settings.

### Media

Images go in `public/images/` and are served from `/images/...`, the same paths `outstatic/config.json` gives Outstatic for uploads. Post cover images work best at 1200×630 in JPG or PNG, because they double as social preview images, and many networks don't show SVG previews.

The sample covers are hand-made SVGs in `public/images/` with JPG versions generated by `npm run images`. `og-default.png` is the social image for pages without their own cover.

### Fields and tags

Each collection's custom fields are defined in its `schema.json`. You can manage fields and tags in the Outstatic dashboard, or edit the files directly. Field types include String, Text, Number, Select, Tags, Boolean, Date and Image. A field's id becomes its frontmatter key.

To add a tag by hand, add an entry to `properties.tags.values` in that collection's `schema.json`:

```json
{ "value": "security", "label": "Security" }
```

Fields the site uses are read in `src/lib/content.ts`. When you add a new field and want to show it, add it to the matching type and function there.

### Drafts and URLs

- Documents with `status: "published"` are built. Anything else, like `status: "draft"`, is skipped by `src/lib/content.ts`, so it never reaches a page, the sitemap or the feed.
- A document's URL comes from its file name, which Outstatic keeps equal to the `slug`: `outstatic/content/posts/introducing-acme-pulse.md` becomes `/blog/introducing-acme-pulse/`.
- Markdown is rendered at build time with remark and rehype, with GitHub-flavored Markdown (tables, task lists). Raw HTML in Markdown is dropped and the output is sanitized.

## Content collections

| Collection | Custom fields | Where it shows up |
| --- | --- | --- |
| **Features** (`features`) | `description` (Text), `icon` (Select, one of the built-in icons in `src/components/icons.tsx`), `order` (Number) | Features grid on the home page, sorted by `order`. `/features/` shows each feature's body next to its title. |
| **Changelog** (`changelog`) | `version` (String, e.g. `1.4.0`), `description` (Text), `tags` (Tags: New, Improved, Fixed) | `/changelog/` (newest first), `/changelog/<slug>/`, `/changelog/rss.xml`, the latest 3 entries on the home page and the "New in …" link in the hero. |
| **FAQ** (`faq`) | `order` (Number), `showOnPricing` (Boolean) | The title is the question and the body is the answer. All questions appear on the home page; the ones with `showOnPricing` also appear on `/pricing/`. |
| **Posts** (`posts`) | `description` (Text), `coverImage` (Image), `tags` (Tags: Launch, Product, Pricing, Company, Outstatic, Guides) | `/blog/` and `/blog/<slug>/`, with the cover as the social image. |

Every document also has the fields Outstatic manages: `title`, `status`, `author` (`name` and `picture`), `slug` and `publishedAt`. The sample content includes one draft, `outstatic/content/changelog/shared-dashboard-templates.md`, to show that drafts stay off the site.

## Metadata (optional)

`outstatic/content/metadata.json` is an index Outstatic maintains when you save in the dashboard. If you add or edit documents outside the dashboard, you can bring it up to date with the dashboard's **Rebuild metadata**, or locally:

```bash
npm run metadata             # regenerate metadata.json
npm run metadata -- --check  # exit with an error if it is out of date
```

`scripts/rebuild-metadata.mjs` has no dependencies and writes the same format as a full rebuild in the dashboard. Running it twice changes nothing. The site doesn't read this file, so the step is optional.

## Deploy

The site is a static export: `npm run build` produces the `out/` folder, which any static host can serve.

- **Vercel:** import the repository. Framework preset Next.js, build command `npm run build`. Vercel detects the static export.
- **Netlify:** import the repository. Build command `npm run build`, publish directory `out`.
- **Cloudflare Workers:** the repository includes `wrangler.jsonc`, which serves `out/` as static assets with `404.html` for unknown URLs. Build command `npm run build`, deploy command `npx wrangler deploy`.
- **Cloudflare Pages:** connect the repository. Build command `npm run build`, build output directory `out`.

If a host's default Node.js version is older than 20.9, set the `NODE_VERSION` environment variable (for example to `24`). Set `SITE_URL` too if the site has a custom domain (see [Site URL](#site-url-optional)).

If your host builds from the repository, each save in Outstatic is a new commit, which starts a new deploy.

A GitHub Actions workflow (`.github/workflows/build.yml`) runs `npm ci`, `npm run lint`, `npm run typecheck` and `npm run build` on pushes to `main` and on pull requests.

## Project structure

```text
.
├── .github/workflows/build.yml   # CI: install, lint, type-check, build
├── outstatic/
│   ├── config.json               # Outstatic media settings
│   └── content/
│       ├── collections.json      # Features, Changelog, FAQ, Posts
│       ├── metadata.json         # document index maintained by Outstatic
│       ├── features/             # schema.json + one .md per feature
│       ├── changelog/            # schema.json + one .md per release
│       ├── faq/                  # schema.json + one .md per question
│       └── posts/                # schema.json + one .md per post
├── public/
│   ├── favicon.svg
│   ├── apple-touch-icon.png
│   └── images/                   # covers, avatars, social image, uploads (served at /images/)
├── scripts/
│   ├── rebuild-metadata.mjs      # optional: regenerate metadata.json
│   └── render-images.mjs         # optional: SVG artwork -> JPG/PNG
├── src/
│   ├── app/
│   │   ├── layout.tsx            # <html>, fonts, default metadata, header, footer
│   │   ├── page.tsx              # home
│   │   ├── features/  pricing/  privacy/  terms/
│   │   ├── changelog/            # list, [slug]/ entry pages, rss.xml/ feed
│   │   ├── blog/                 # list and [slug]/ post pages
│   │   ├── not-found.tsx         # 404 page (exported as 404.html)
│   │   ├── sitemap.ts  robots.ts
│   │   └── globals.css           # Tailwind, design tokens, prose styles
│   ├── components/               # header, mobile menu, footer, pricing table, FAQ, icons…
│   ├── config/site.ts            # site settings, home page copy, pricing
│   └── lib/
│       ├── content.ts            # reads the Outstatic collections, drops drafts
│       ├── markdown.ts           # Markdown -> sanitized HTML
│       ├── seo.ts                # page metadata and JSON-LD helpers
│       └── site-url.ts           # SITE_URL with host fallbacks
├── .env.example
├── next.config.ts                # output: 'export', trailingSlash, unoptimized images
├── wrangler.jsonc                # Cloudflare Workers static assets
└── package.json
```

## License

[MIT](LICENSE)
