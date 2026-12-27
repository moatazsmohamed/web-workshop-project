# Web Workshop Project — Moataz Mohamed

A five page personal website built from scratch with HTML, CSS and JavaScript, and published on
GitHub Pages.

Live site: **https://moatazsmohamed.github.io/web-workshop-project/**

## The idea

The site is about me and the things I actually build: Arabic-first web products for students,
teams and family. Every project on it is real, with a real link, and the copy is written by hand,
no Lorem ipsum anywhere.

The visual identity is two colours and one accent: near-black background, off-white text, and
gold for anything you can click or that needs attention. Two typefaces: Sora for headings, Inter
for text. No flashing, no strong glow, nothing that moves on its own.

Project screenshots are captured from the live products, cropped to 16:10, compressed to WebP, and
given descriptive `alt` text. The home-page portrait and footer mark come from mo3taz.me.

## Pages

| Page | File | What is on it |
| --- | --- | --- |
| Home | `index.html` | Intro, three featured projects, how I work, a note about this build |
| About | `about.html` | Who I am, how I got here, the tools I use |
| Projects | `projects.html` | Eight projects, each with a screenshot of the live site, a live search box and filters by type |
| Case study | `project.html` | ICPC Hub overview and live home screenshot |
| Contact | `contact.html` | A validated contact form plus direct contact details |

Every page has the same navigation bar and the same footer, with the current page marked in gold.
Each page has its own `<title>` and its own meta description.

## Technologies

- **HTML5**: semantic structure (`header`, `nav`, `main`, `section`, `article`, `figure`, `footer`).
- **CSS3**: Flexbox and Grid for every layout, custom properties for the colour theme, media queries
  for three breakpoints (375px, 768px, 1280px and up).
- **JavaScript (vanilla, no library)**: the mobile menu, the dark/light switch, the live project
  filter, the tabs on the case study page, and the form validation.
- **Git and GitHub**: version control and the public repository.
- **GitHub Pages**: free hosting for the live link.

## JavaScript interactions

1. **Mobile menu**: opens and closes under 720px, closes itself when a link is clicked.
2. **Dark / light theme**: switches the whole palette and remembers the choice in `localStorage`.
3. **Live project search and filters**: typing filters the eight projects by name, description or
   technology; the filter buttons narrow them by type; an empty state appears when nothing matches.
4. **Form validation**: each field is checked on blur and on submit, the error message appears under
   that field, and a success message replaces the form state when everything is valid. The message
   is saved as a draft in `localStorage` while you type.
5. **Scroll reveal**: sections fade up once when they enter the viewport, and the animation is
   skipped entirely when the system asks for reduced motion.
6. **Screenshot viewer**: clicking any screenshot (or pressing Enter on it) opens it larger with its
   caption over a dark backdrop; Escape, the close button or a click outside closes it, and focus
   goes back to the image you came from.

## File structure

```
web-workshop-project/
├── index.html
├── about.html
├── projects.html
├── project.html
├── contact.html
├── css/
│   └── style.css
├── js/
│   ├── main.js        (menu, theme, reveal, tabs)
│   ├── projects.js    (search + filters)
│   └── contact.js     (form validation + draft)
├── images/
│   ├── moataz-portfolio-hero.webp (portrait from mo3taz.me)
│   ├── moataz-portfolio-mark.webp (portfolio mark from mo3taz.me)
│   ├── hero-browser.webp        (Nexora, archived hero screenshot)
│   ├── shot-batu.webp           (BATU Talent Hub, home)
│   ├── shot-batu-services.webp  (BATU Talent Hub, services)
│   ├── shot-batu-mobile.webp    (BATU Talent Hub at 390px)
│   ├── shot-sanad.webp          (Sanad, home)
│   ├── shot-icpc.webp           (ICPC Hub, home)
│   ├── shot-engezny.webp        (Engezny, dashboard)
│   ├── shot-motrix.webp         (Motrix Hub, home)
│   ├── shot-nexora.webp         (Nexora, dashboard)
│   ├── shot-trace.webp          (TRACE, sign-in)
│   ├── shot-rahma.webp          (Rahma & Noor, home)
│   ├── hero-art.webp            (artwork, kept for the archive)
│   ├── about-art.webp           (artwork, kept for the archive)
│   ├── work-*.webp              (the first artwork set, kept for the archive)
│   ├── og-cover.webp            (share card)
│   └── favicon.svg
└── README.md
```

The project screenshots are real captures from live addresses checked before capture. The portrait
and portfolio mark come from Moataz's own site at mo3taz.me:

| Image | Live source |
| --- | --- |
| `hero-browser.webp`, `shot-nexora.webp` | https://nexora-mm.vercel.app |
| `shot-batu.webp`, `shot-batu-services.webp`, `shot-batu-mobile.webp` | https://batu-hub.vercel.app |
| `shot-sanad.webp` | Sanad, from my own project captures (the repo is public: `sanad-showcase`) |
| `shot-icpc.webp` | https://icpc-hub.vercel.app |
| `shot-engezny.webp` | https://engeznyyy.vercel.app |
| `shot-motrix.webp` | https://motrix-hub.vercel.app |
| `shot-trace.webp` | https://trace-neon-xi.vercel.app |
| `shot-rahma.webp` | https://rahma-noor.vercel.app |
| `moataz-portfolio-hero.webp` | https://mo3taz.me/assets/image-a39526e458.webp |
| `moataz-portfolio-mark.webp` | https://mo3taz.me/pictogram-192.png?v=2 |

All project captures are WebP: the card screenshots are 1200x750 and between 16KB and 62KB. The
portrait is 768x1584 at 130KB and the portfolio mark is 192x192 at 5KB. Content images have
descriptive `alt` text and explicit dimensions; the decorative footer mark has empty alt text. The
hero portrait loads first on purpose.

## How to run it

The site is static, so there is nothing to install.

1. Download or clone the repository.
2. Open `index.html` in a browser, or serve the folder:

   ```bash
   python3 -m http.server 8000
   ```

3. Go to `http://localhost:8000/`.

## Responsive check

Tested at 375px (mobile), 768px (tablet) and 1280px (desktop): no horizontal scrolling, no
overlapping text, the project grid drops from three columns to two to one, and the menu turns into
a button below 720px.

## What changed after the first version

The first version of this site used geometric line artwork for every project. This version replaces
it with screenshots of the real products, adds the screenshot viewer, and keeps the same identity,
the same five pages and the same interactions underneath.

## Notes

- The contact form has no backend (the assignment has no server), so it validates, saves a draft and
  shows a success message. The real email address is on the same page.
- Built by Moataz Mohamed, 2026.
