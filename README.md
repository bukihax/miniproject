# Adebukola Aaliyah — React Portfolio

A personal portfolio website built with **React**, **Vite**, **Tailwind CSS**, and **Framer Motion**.

## Features

- Multi-page SPA with React Router (Home, About, Projects, Contact)
- Dark theme with red accent color matching personal brand
- Animated hero section with Framer Motion ring animations
- Contact form with client-side validation
- Fully responsive across desktop, tablet, and mobile
- Persistent Navbar & Footer with smooth transitions
- Accessible markup (ARIA labels, semantic HTML)

## Tech Stack

| Tool | Purpose |
|---|---|
| React 19 + Vite | UI & build tooling |
| React Router v7 | Client-side routing |
| Tailwind CSS v3 | Utility-first styling |
| Framer Motion | Animations & transitions |

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx        # Fixed nav with mobile hamburger
│   ├── Footer.jsx        # Footer with social links
│   └── SectionHeading.jsx
├── pages/
│   ├── Home.jsx          # Hero + stats
│   ├── About.jsx         # Bio + skills grid
│   ├── Projects.jsx      # Project cards
│   └── Contact.jsx       # Contact form with validation
├── App.jsx               # Router setup
└── index.css             # Tailwind + global styles
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Installation

```bash
# 1. Clone the repo
git clone https://github.com/bukihax/portfolio-react.git
cd portfolio-react

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build        # outputs to dist/
npm run preview      # preview the production build locally
```

---

## Deployment

### Option 1 — Netlify (recommended)

1. Push your code to GitHub.
2. Go to [netlify.com](https://netlify.com) → **Add new site** → **Import from Git**.
3. Select your repo and set:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. Click **Deploy** — live in ~1 minute at a `.netlify.app` URL.

> For React Router to work correctly on Netlify, create `public/_redirects` with:
> ```
> /*    /index.html   200
> ```

---

### Option 2 — Vercel

1. Push your code to GitHub.
2. Go to [vercel.com](https://vercel.com) → **Add New Project** → import your repo.
3. Vercel auto-detects Vite. Click **Deploy**.
4. Live at `https://your-repo.vercel.app` — React Router works out of the box.

---

### Option 3 — GitHub Pages

1. Install gh-pages:
   ```bash
   npm install -D gh-pages
   ```

2. Update `vite.config.js` to set the base path:
   ```js
   export default defineConfig({
     base: '/portfolio-react/',
     plugins: [react()],
   })
   ```

3. Add to `package.json` scripts:
   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d dist"
   ```

4. Run:
   ```bash
   npm run deploy
   ```
   Site goes live at `https://bukihax.github.io/portfolio-react/`.

   > **Note:** React Router needs a custom `404.html` workaround for GitHub Pages. Netlify/Vercel are simpler for SPAs.

---

## Customization

| What | Where |
|---|---|
| Name / intro copy | `src/pages/Home.jsx` |
| Bio and skills | `src/pages/About.jsx` |
| Project cards | `src/pages/Projects.jsx` — edit the `projects` array |
| Contact info | `src/pages/Contact.jsx` |
| Accent color | `tailwind.config.js` → `colors.accent` |
| Real email sending | Wire up [EmailJS](https://emailjs.com) in `Contact.jsx` |

## License

MIT
