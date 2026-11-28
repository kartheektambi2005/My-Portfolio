# Tambi Kartheek | Developer Portfolio

A dark-first, animated portfolio built with React 19, TypeScript, Vite and Tailwind CSS v4. Animation uses Motion (Framer Motion) and Lenis smooth scrolling.

## Setup

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run lint       # oxlint
npm run preview    # serve the production build locally
```

Requires Node 20 or newer.

## Features

- **Role switcher** ("View as"): Software Engineer, Web Developer, Frontend Developer, Backend. It changes the headline, intro, skill order, project order and resume button without a reload. The choice is saved in `localStorage`, and `?role=` in the URL overrides it, for example `/?role=frontend`. Valid values: `software`, `web`, `frontend`, `backend`.
- Light and dark themes (saved, follows the system on first visit).
- Respects `prefers-reduced-motion`: no loader, no smooth scroll, no cursor, and transform animations are turned off.
- Custom cursor ring on desktop mouse devices only. It never appears on touch.
- Contact form (Netlify Forms) with validation, a honeypot, and success and error states.
- SEO: meta tags, Open Graph, Twitter cards, Person JSON-LD, `sitemap.xml`, `robots.txt`.

## Editing your content

Everything you will want to change lives in `src/data/`. You never need to touch a component.

| File | What it controls |
| --- | --- |
| `profile.ts` | Name, email, phone, links, the quote, About text, photo |
| `roles.ts` | The four role views: headline, intro, skill order, project order, resume file |
| `skills.ts` | Skill groups and chips |
| `icons.ts` | The icon keys skills can use (from `react-icons`) |
| `projects.ts` | Project cards and detail dialogs |
| `education.ts` | Education timeline |

### Add a project

1. Add one object to the list in `src/data/projects.ts`. Copy an existing one. The `id` just has to be unique.
2. Add a screenshot at `public/images/projects/<id>.webp` (960x600 WebP, about 16:10) and set the `image` field. If you leave `image` out, the card shows a monogram instead.
3. That is all. A project that is not listed in a role's `projectOrder` is shown after the ones that are. To place it in a role, add its `id` to that role's `projectOrder` in `roles.ts`.

Only put true facts in `outcomes`. The "Projects built" and "Live demos online" numbers in About are counted from this list automatically.

### Add a skill

Add `{ id, label, icon }` to a group in `skills.ts`. The `icon` must be a key from `icons.ts`. To use a new icon, import it from `react-icons` in `icons.ts` and add it to the `icons` object. To show a skill first for a role, add its `id` to that role's `leadSkills`.

### Resume

Resumes live in `public/resumes/`. Each role in `roles.ts` has a `resume` path. All four currently point to the same file. Drop in a Backend resume and change that one path to give the Backend view its own.

### Photo

Replace `public/images/profile-640.webp` (640x800) and `public/images/profile-360.webp` (360x450), and update the alt text in `profile.ts`.

## Contact form setup (Netlify Forms)

The form posts to Netlify Forms. A hidden copy of the form is in `index.html`, which is how Netlify finds it at deploy time.

1. Deploy the site to Netlify (below).
2. In Netlify, open **Forms**. After the first deploy you should see a form called `contact`.
3. Open **Site configuration, Notifications, Form submission notifications** and add an email notification so submissions reach you.

The form does not work on `npm run dev` or `npm run preview`, because those servers are not Netlify. It shows the error message with your email address instead. Test it on the deployed site. Spam is filtered by a honeypot field (`bot-field`) and by Netlify.

## Deploy to Netlify

**Option A, from Git:** push this folder to a GitHub repository, then in Netlify choose **Add new site, Import an existing project**. Use:

- Build command: `npm run build`
- Publish directory: `dist`

**Option B, manual:** run `npm run build`, then drag the `dist` folder onto the Netlify dashboard.

Files in `public/` that matter for deployment:

- `_redirects`: sends every path to the single page (SPA routing).
- `_headers`: security headers and the Content-Security-Policy.
- `robots.txt` and `sitemap.xml`: both use `https://kartheek-personal-portfolio.netlify.app`. If your site URL changes, update them, the `canonical` and `og:` URLs and the JSON-LD in `index.html`, and `siteUrl` in `profile.ts`.

If you add a script, font or API from another domain, add it to the Content-Security-Policy in `public/_headers` or the browser will block it. `style-src` allows `'unsafe-inline'` because Motion sets inline styles for animation.

## Project layout

```
src/
  data/          all editable content
  components/    hero, sections, projects, contact, layout, ui
  hooks/         useRole, useTheme, useTypewriter, useSmoothScroll
  lib/           role ordering and loader helpers
  pages/         Home, NotFound
public/          fonts, images, resumes, _headers, _redirects, SEO files
```

