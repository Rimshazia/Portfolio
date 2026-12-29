# Rimsha Zia — Portfolio

Personal portfolio built with Vite, React, Framer Motion and react-github-calendar.

## Run

```bash
npm install
npm run dev       # local dev server
npm run build     # production build into dist/
npm run preview   # preview the production build
```

## Add your files

| File | Where |
| --- | --- |
| `Rimsha_Zia_CV.pdf` | `public/` |
| `lensize.png` | `public/screenshots/` |
| `hms.png` | `public/screenshots/` |
| `chatbot.png` | `public/screenshots/` |

Screenshots look best at 16:10 (for example 1600×1000). File names are case sensitive on Vercel.
A placeholder box shows for any missing screenshot.

## Edit content

- Projects: `src/data/projects.js` (the "More things I've made" descriptions are placeholders)
- Email, GitHub, LinkedIn, CV path: `src/data/links.js`
- Theme colors: top of `src/index.css` (calendar colors are in `src/components/Resume.jsx`)

## Deploy

Vercel: import the repo and keep the Vite preset (build `npm run build`, output `dist`).
