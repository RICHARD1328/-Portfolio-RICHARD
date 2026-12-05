# Richard Ruban Kumar R — Personal Portfolio

A minimal, dark, frontend-only developer portfolio built with **React.js + Vite (JavaScript)**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Tech Stack

- **Framework:** React 19 + Vite (JavaScript, no TypeScript)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Animations:** Framer Motion (with `prefers-reduced-motion` support)
- **Icons:** Lucide React + custom SVG social marks
- **Typography:** Space Grotesk, Inter, and JetBrains Mono (Google Fonts)

## Project Structure

```text
├── public/
│   ├── favicon.svg          # Custom SVG monogram favicon
│   ├── og-image.svg         # Open Graph preview banner
│   ├── profile.jpg          # Profile headshot
│   └── resume.pdf           # Downloadable resume PDF
├── src/
│   ├── components/
│   │   ├── About.jsx
│   │   ├── BrandIcons.jsx
│   │   ├── Certifications.jsx
│   │   ├── CodingStats.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Navbar.jsx
│   │   ├── Projects.jsx
│   │   ├── SectionHeading.jsx
│   │   ├── Skills.jsx
│   │   ├── Timeline.jsx
│   │   └── Volunteering.jsx
│   ├── data/
│   │   └── portfolio.js     # Centralized content, links, and placeholders
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html               # SEO & Open Graph meta tags
├── netlify.toml             # Netlify build & SPA redirect configuration
├── vercel.json              # Vercel build & SPA rewrite configuration
└── vite.config.js
```

## Local Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open the local URL printed in the terminal (usually `http://localhost:5173`).

3. **Lint & production build:**
   ```bash
   npm run lint
   npm run build
   npm run preview
   ```

## Customizing Content & Replacing Placeholders

All portfolio content lives in [`src/data/portfolio.js`](src/data/portfolio.js). Remaining placeholders you can update anytime:

1. **Project Links:** Fill in `githubUrl` and `liveUrl` for each entry in `projects` (empty links display a disabled button with a `"Coming soon"` tooltip).
2. **Contact Form Endpoint:** Replace `YOUR_FORM_ID` in `contact.formspreeEndpoint` with your Formspree endpoint URL (until configured, submitting opens a pre-filled `mailto:` draft).
3. **Competitive Programming Links (optional):** Add `profileUrl` for LeetCode and CodeChef in `codingProfiles`.

## Deployment

### Deploy to Netlify

**Option A — Git Integration (Recommended):**
1. Push this repository to GitHub, GitLab, or Bitbucket.
2. In Netlify, click **Add new site** -> **Import an existing project**.
3. Netlify reads `netlify.toml` automatically:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. Click **Deploy site**.

**Option B — Netlify CLI:**
```bash
npm install -g netlify-cli
npm run build
netlify deploy --prod --dir=dist
```

### Deploy to Vercel

**Option A — Git Integration (Recommended):**
1. Push this repository to GitHub, GitLab, or Bitbucket.
2. In Vercel, click **Add New...** -> **Project** and import the repository.
3. Vercel detects Vite (`vercel.json` is pre-configured):
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy**.

**Option B — Vercel CLI:**
```bash
npm install -g vercel
vercel --prod
```
