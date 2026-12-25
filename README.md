# Sunblock

A portfolio template built out of blocks. A Minecraft-style character stands in the hero, and the square sun above it is the theme switch: press it and night falls.

| Day | Night |
| --- | --- |
| ![Sunblock in the light theme](docs/day.png) | ![Sunblock in the dark theme](docs/night.png) |

Steve Mason, his projects and his email address are made up. Replace them with yours.

## What is inside

- **Your own skin in the hero.** One command turns any 64x64 Minecraft skin into the character. It jumps when you press it.
- **Day and night.** Light theme, dark theme, and automatic. The sun and the moon switch between them.
- **One content file.** Name, texts, projects, tools and links are all in `lib/content.ts`.
- **A hotbar for your tools.** One slot per tool, with a short note on what you use it for.
- **Pixel drawings as text.** Project icons are rows of characters in `lib/sprites.ts`, so you can draw new ones in your editor.
- **SEO.** Metadata, social image, sitemap, robots.txt, web manifest and JSON-LD, all filled from the content file.
- **Accessibility.** Keyboard navigation, visible focus, skip link and reduced-motion support.

## Start

You need Node.js 20.9 or newer.

```bash
git clone https://github.com/littl3st4r/sunblock.git
cd sunblock
npm install
npm run dev
```

Open `http://localhost:3000`.

## Make it yours

### 1. Texts and links

Edit `lib/content.ts`. On Vercel the site address is picked up on its own. On other hosts, set `SITE.url` to your real domain before you deploy: the canonical URL, sitemap and social image depend on it.

A project title becomes a link when you give the project an `href`.

### 2. Character

Save your skin as a 64x64 PNG, then run:

```bash
npm run skin -- path/to/your-skin.png
```

Add `--slim` if your skin uses the 3 pixel arms. The command writes `public/skin.webp`. To go back to the default character, run `npm run skin` with no path.

### 3. Colours and size

Edit the variables at the top of `app/globals.css`:

| Variable | What it changes |
| --- | --- |
| `--sky` | Sky colour, the main colour of the site |
| `--hills` | Hills behind the ground |
| `--star` | The accent: sun, star and main buttons |
| `--background` | Page and ground colour |
| `--block` | Size of a terrain block. The whole hero scales with it |

The social image, the favicon and the browser bar use fixed colours. Change them in `app/opengraph-image.tsx`, `app/icon.svg`, `app/layout.tsx` and `app/manifest.ts`.

### 4. Pixel drawings

In `lib/sprites.ts`, `#` is the text colour, `+` is the accent, `o` is a softer tone and `.` is empty.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Creates the production build |
| `npm run start` | Serves the production build |
| `npm run skin` | Renders a skin into the hero character |

## Structure

```text
app/                    Layout, metadata, social image, global styles
app/fonts/              Text fonts and their licenses
components/component/   Navigation, footer, character, sun and moon, hotbar
components/section/     Hero, about, projects, services, contact
components/ui/          Terrain, pixel art, GitHub icon
lib/content.ts          All the texts, projects and links
lib/sprites.ts          Pixel drawings
scripts/render-skin.mjs Skin renderer
skins/default.png       Default skin
```

Built with Next.js 16, React 19, TypeScript, Tailwind CSS 3, `next-themes` and Lenis. Fonts: Handjet for headings and a fan-made Minecraft font for text, with credits in [app/fonts](app/fonts/README.md).

`next.config.mjs` sends a strict Content Security Policy. If you add analytics, embeds or images from another domain, allow that domain there first.

## Forks and credit

Sunblock is the property of [littl3star](https://github.com/littl3st4r). You can use it for free, also for paid work, if you keep the credit:

- **If you fork or republish the code**, write this at the top of your README:

  ```md
  Based on [Sunblock](https://github.com/littl3st4r/sunblock), owned by [littl3star](https://github.com/littl3st4r).
  ```

- **If you publish a site made with it**, keep the "Sunblock by littl3star" link in the footer.

Your texts, projects and skin stay yours. The full terms are in [LICENSE](LICENSE).

The default skin was drawn for this template. Sunblock is not an official Minecraft product and is not approved by or associated with Mojang or Microsoft. If you publish someone else's skin, make sure you are allowed to.
