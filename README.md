# Akshay Rajasekaran — Portfolio

Personal portfolio site: a one-page overview of who I am, my skills, the projects I've built, and a contact form.

**Live:** https://akshay-rajasekaran.vercel.app/

## Stack

- React 19 + Vite 8
- Plain CSS (variables in `src/index.css`) and inline styles, Montserrat font
- Contact form via [Formspree](https://formspree.io/)
- Deployed on Vercel (every push to `main` redeploys)

## Structure

- `src/components/Navbar.jsx` — fixed top navigation with a mobile menu
- `src/components/Hero.jsx` — landing section
- `src/components/About.jsx`, `Skills.jsx`, `Projects.jsx` — content lives in arrays at the top of each file
- `src/components/Contact.jsx` — Formspree contact form

## Development

```bash
npm install
npm run dev      # local dev server
npm run build    # production build into dist/
npm run lint     # ESLint
```

## CI/CD

- **CI:** `.github/workflows/ci.yml` runs `npm ci`, `npm run lint` and `npm run build` on every pull request and every push to `main`.
- **CD:** Vercel's GitHub integration deploys automatically. Each pull request gets a preview URL, and merging to `main` deploys to production.
