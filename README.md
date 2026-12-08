# Hammad Khan – Software Engineering Portfolio

A modern, responsive, and production-ready portfolio showcasing my work as a Software Engineering student with a focus on Full-Stack Development, AI, and modern web technologies.

> Built with React, Vite, Tailwind CSS, Framer Motion and EmailJS.

---

## Live Demo

**Portfolio:** [https://hammaddkportfolio.vercel.app](https://hammad-portfolio-jade.vercel.app/)

---

## Design

**Ember Press** — the halftone print language of the illustrated portrait, set against an
engineer's spec sheet. Burnt-orange, ink and cream; Archivo (condensed width axis) for display,
Instrument Serif italics for voice, JetBrains Mono for annotations.

Chapters: Hero spread → velocity tapes → scroll-scrubbed manifesto → Stack (live architecture
map) → pinned horizontal Work reel → career Log → Contact.

## Tech

React 18 · Vite · Tailwind CSS · Framer Motion · React Router · EmailJS (loaded on demand)

## Engineering notes

- No WebGL or icon libraries: covers and diagrams are inline SVG; ~117 KB gzipped JS.
- Portrait served as responsive AVIF/WebP and preloaded as the LCP image.
- Monogram is a single alpha mask recoloured with CSS (`.monogram`).
- All content lives in `src/data/profile.js`.
- `prefers-reduced-motion` disables the preloader, parallax, pinning and loops.
- Legacy routes `/projects`, `/work`, `/tools`, `/contact` land on their sections.

## Structure

```text
src/
  components/   shell: Nav, Preloader, Cursor, Footer, primitives
  sections/     Hero, Tapes, About, Stack, Work, Log, Contact (+ SVG art)
  pages/        Home, NotFound
  data/         profile.js — single source of content
  hooks/ lib/   media queries, clock, motion tokens, scroll helpers
brand/          original portrait and monogram sources
public/img/     generated, optimised derivatives
```

---

# Getting Started

## Clone the repository

```bash
git clone https://github.com/<your-username>/portfolio.git
```

## Navigate into the project

```bash
cd portfolio
```

## Install dependencies

```bash
npm install
```

## Configure environment variables

Create a `.env` file in the project root.

```env
VITE_EMAILJS_PUBLIC_KEY=your_public_key
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
```

## Run development server

```bash
npm run dev
```

## Build for production

```bash
npm run build
```

## Preview production build

```bash
npm run preview
```

---

# Quality Checks

Format code

```bash
npm run format
```

Lint project

```bash
npm run lint
```

Production build

```bash
npm run build
```

---

# Deployment

This project is deployed using **Vercel**.

To deploy:

1. Push the repository to GitHub.
2. Import the repository into Vercel.
3. Configure the required EmailJS environment variables.
4. Deploy.

---

# Future Improvements

- Blog integration
- CMS support
- Multi-language support
- Project filtering enhancements
- Additional interactive visualizations
- Analytics dashboard

---

# Contact

**Hammad Khan**

Software Engineering Student

GitHub: https://github.com/hammadk-devv

LinkedIn: https://www.linkedin.com/in/hammad-khan-a8229a352

Portfolio: https://hammaddkportfolio.vercel.app

Email: hammadrx8@gmail.com, hammad@strauxtechnologies.com

---

## License

This project is licensed under the MIT License.
