# Muhammad Saif — Portfolio Website

A premium, fully responsive personal portfolio for **Muhammad Saif**, SEO Expert
& Front-End Developer based in Bahawalpur, Pakistan.

Built with pure **HTML5, CSS3 and vanilla JavaScript** — no backend, no
database, no build step, no paid APIs and no external dependencies. It is ready
to host for free on **GitHub Pages**.

## Project structure

```
portfolio/
├── index.html          # All page content, sections and SEO metadata
├── style.css           # All styling (design tokens at the top)
├── script.js           # Navigation, scroll effects, contact form
├── assets/
│   ├── images/         # Profile photo + project placeholder images
│   └── icons/          # Favicon
└── README.md           # This file
```

## Sections

1. Hero — headline, title, Hire Me / Explore My Work, LinkedIn, GitHub and
   WhatsApp shortcuts
2. About Me — background, highlights and quick facts
3. Services — nine SEO service cards
4. Skills & Expertise — SEO, front-end development and software engineering
5. Professional Experience — Phonico Software House and education
6. Featured Projects — clearly labelled case-study placeholders
7. Why Work With Me
8. Testimonials — clearly labelled placeholders awaiting genuine feedback
9. Contact Me — Email Me, WhatsApp Me and Call Me buttons, full contact
   details, and a no-backend form
10. Footer — navigation plus email, phone, WhatsApp, LinkedIn and GitHub

## Contact links already configured

- Email: `saififriendsforever@gmail.com`
- Phone: `+92 319 6947987`
- WhatsApp: <https://wa.me/923196947987>
- GitHub: <https://github.com/saififriends4ever-cell>
- LinkedIn: <https://linkedin.com/in/muhammad-saif-4504b7364/>

The contact form validates the visitor's details, then opens their email app
with a pre-filled message addressed to `saififriendsforever@gmail.com`
(`mailto:` fallback — no backend needed). The address is set as
`CONTACT_EMAIL` at the top of `script.js`.

## Preview locally

**Option A — just open it:** double-click `index.html`. Everything works,
including the contact form's email fallback.

**Option B — local server (recommended, closest to production):**

```bash
cd portfolio
python3 -m http.server 8000
# then visit http://localhost:8000
```

Any static server works (`npx serve .`, VS Code Live Server, etc.).

## What to edit next

The site is personalised and production-ready. These are the remaining
intentional placeholders and post-deployment updates:

| What | Where | What to do |
| --- | --- | --- |
| Profile photo | `assets/images/profile.jpg` | Already added. To change it later, replace this file with another portrait photo (roughly 4:5, e.g. 800×1000) using the same filename. |
| Projects | `#projects` in `index.html` | Replace each “Project title coming soon” card with a real project: image in `assets/images/` (roughly 16:10, e.g. 1200×750), title, honest description, technology/service tags, and real links. Only publish projects and results you can evidence. |
| Testimonials | `#testimonials` in `index.html` | Replace the placeholders only with genuine client feedback, published with permission. |
| Canonical / social URLs | Top of `index.html` | Set to https://saififriends4ever-cell.github.io/ for GitHub Pages deployment. Update these if you move to a custom domain. |
| Colours and fonts | `:root` at the top of `style.css` | Professional blue, dark grey, white and golden accent tokens live there; change them once and the whole site follows. Typography uses a system font stack, so there are no external font requests. |

## Deploy free on GitHub Pages

Muhammad Saif's GitHub username is `saififriends4ever-cell`, so there are two good
options:

- **Root URL (recommended for a personal portfolio):** name the repository
  `saififriends4ever-cell.github.io`. The site will live at
  `https://saififriends4ever-cell.github.io/`.
- **Project URL:** name the repository e.g. `portfolio`. The site will live at
  `https://saififriends4ever-cell.github.io/portfolio/`.

### Option A — upload in the browser (no Git needed)

1. Sign in at <https://github.com>.
2. Click **New repository**. Name it `saififriends4ever-cell.github.io` for a root URL,
   or `portfolio` for a project URL. Keep it **Public**, then click
   **Create repository**.
3. On the empty repository page, click **uploading an existing file**.
4. Drag in the **contents** of this `portfolio/` folder — `index.html`,
   `style.css`, `script.js`, `README.md` and the `assets/` folder — so that
   `index.html` sits at the **root** of the repository.
   *(If you upload the `portfolio` folder itself, the site will live under an
   extra `/portfolio/` path instead.)*
5. Click **Commit changes**.
6. Go to **Settings → Pages**. Under **Build and deployment**, set
   **Source: Deploy from a branch**, **Branch: `main`**, folder **`/ (root)`**,
   then **Save**.
7. Wait a minute or two, refresh the Pages settings, and open the live URL:
   `https://saififriends4ever-cell.github.io/` (root repository) or
   `https://saififriends4ever-cell.github.io/portfolio/` (project repository).
8. Update the canonical, Open Graph and Schema.org URLs in `index.html` to the
   live URL, then re-upload that file.

### Option B — with Git

For the root-URL repository:

```bash
cd portfolio
git init
git add .
git commit -m "Add Muhammad Saif portfolio website"
git branch -M main
git remote add origin https://github.com/saififriends4ever-cell/saififriends4ever-cell.github.io.git
git push -u origin main
```

For a project repository, use
`https://github.com/saififriends4ever-cell/portfolio.git` as the remote instead. Then
enable Pages as in step 6 above. Every future `git push` redeploys
automatically.

### Updating the site later

Edit the files, then either re-upload them via **Add file → Upload files**
(browser) or commit and push (Git). GitHub Pages redeploys within a minute or
two; hard-refresh (`Ctrl/Cmd + Shift + R`) if you still see the old version.

## Accessibility & performance notes

- Semantic HTML5 landmarks, one `<h1>`, skip-to-content link, labelled
  navigation, visible focus states, `aria-expanded` mobile menu,
  Escape/outside-click to close, and scrollspy with `aria-current`.
- `prefers-reduced-motion` disables smooth scrolling and animations.
- Content is fully visible with JavaScript disabled (reveal animations are a
  progressive enhancement).
- No external requests: system fonts, inline SVG icons, local images.
- Responsive from small phones to large desktops (breakpoints at 1020px,
  880px, 620px and 400px).

## Pre-publish checklist

- [x] Profile photo added and hero image/alt text updated
- [ ] Project placeholders replaced with real, evidenced projects
- [ ] Testimonials are genuine quotes published with permission
- [ ] Canonical, Open Graph and Schema.org URLs point at the live site
- [ ] Email, phone, WhatsApp, LinkedIn and GitHub links tested after deployment
- [ ] Checked on a real phone, tablet and desktop browser
