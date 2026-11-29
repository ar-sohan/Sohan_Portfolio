# Portfolio (Astro)

A multi-page portfolio built with Astro and Tailwind CSS. Every page is pre-built HTML, links are prefetched on hover, and page changes use smooth view transitions, so it feels instant without being a single-page app. The whole site ships about 30 KB of JavaScript.

**Pages:** Home · Projects · a case-study page per project · Experience · About · Contact · 404

## Run it

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # type-check + build into dist/
npm run preview   # preview the built site
```

## Updating the content

- **Your details:** `src/data/site.ts`: bio, links, experience, education, skills, "Right now" and certificates.
- **Projects:** one Markdown file each in `src/content/projects/`. The file name becomes the URL (`chargehub.md` → `/projects/chargehub`). Covers live in `src/content/projects/covers/`; Astro converts them to WebP automatically. `featured: true` puts a project on the home page.
- **Certificates:** images in `src/assets/certs/`, listed in `certifications` in `src/data/site.ts`.
- **Photo:** `public/me.jpg`.
- **CV:** add `public/resume.pdf` and set `resumeUrl: "/resume.pdf"` in `src/data/site.ts` to show the download buttons.

## Contact form email

The form sends messages to your inbox through [Web3Forms](https://web3forms.com) (free, no server):

1. Go to web3forms.com and enter arsohan101@gmail.com.
2. Paste the access key they email you into `contactForm.web3formsKey` in `src/data/site.ts`.

Until then, the form opens the visitor's email app with the message filled in.

## Deploy on Netlify

`netlify.toml` already holds the settings (build `npm run build`, publish `dist`, Node 22). Import the repo in Netlify and deploy. If the site's address isn't `md-arif-shahriar-portfolio.netlify.app`, update `site` in `astro.config.mjs` and the URL in `public/robots.txt`.

## Changing the look

- Colors and type scale: top of `src/styles/global.css`
- Fonts: Bricolage Grotesque (headings) and Geist (text), self-hosted via Fontsource
- Quick menu: press `Ctrl K` / `⌘K` on any page
