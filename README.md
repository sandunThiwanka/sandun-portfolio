# Sandun Thiwanka — Creative Designer Portfolio

A single-page, dark-themed portfolio website built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

---

## Quick Start

Double-click **`start-portfolio.bat`** to automatically install dependencies (on first run), start the Vite dev server, and open the site in your browser — or run manually:

```bash
npm install
npm run dev
```

To build for production:

```bash
npm run build
npm run preview
```

---

## How to Customize

### Owner sign-in

The footer no longer links to the dashboard. Open `/#admin` directly to sign in.
Authentication is handled by the server endpoint at `/api/admin`. The password
and session signing key must be configured before sign-in works.

In Vercel, open **Project → Settings → Environment Variables** and add
`ADMIN_PASSWORD` (at least 12 characters, ideally a long unique password) and
`ADMIN_SESSION_SECRET` (at least 32 random characters). Redeploy after saving.
Generate a signing key locally with:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

For local development, put these values in an ignored `.env.local` file and
restart Vite. Never commit the values or prefix them with `VITE_`.
Sign-in uses a signed, HttpOnly, SameSite session cookie that expires after
eight hours. Configure a rate limit for POST requests to `/api/admin` in
Vercel Firewall for additional brute-force protection.

Dashboard edits still save to the current browser. To publish changes to
everyone, export `content.js`, update `src/data/content.js`, and push the
change to GitHub. The dashboard does not provide server-side content storage.

### Option A: Built-In Admin Dashboard (No Code)
Click the **Admin** button in the footer (or navigate to `/#admin`) to open the built-in **Portfolio Admin Dashboard**:

- **Edit every section:** Site identity, navigation links, hero & tools marquee, about cards & stats, services & icons, projects, process steps, testimonials, CTA banner, contact details, socials, and footer.
- **Upload or link images:** Paste a `/images/...` path or upload an image directly from your device.
- **Live 3-color theme editor:** Customize `--color-accent`, `--color-bg`, and `--color-text` with instant preview.
- **Contact Inbox:** View messages submitted through the Contact form.
- **Publish permanently:** Changes auto-save in your browser's `localStorage`. Click **Export content.js** in the Admin header and replace `src/data/content.js` to make your updates permanent for all visitors (or use **Backup JSON** / **Import JSON**).

---

### Option B: Edit `src/data/content.js` Directly
Every piece of visible copy — headings, bio, stats, services, projects, process steps, testimonials, contact info, and social links — is stored in **`src/data/content.js`**.

- **Personal details & contact info:** Update `content.site` (`name`, `logoText`, `email`, `phone`, `location`).
- **Hero & specialties:** Update `content.hero`.
- **Tools marquee:** Add or remove items in `content.toolsSection.tools`.
- **About & stats:** Update `content.about`.
- **Services:** Edit `content.services.items` and `content.services.featureCard`.
- **Selected projects:** Edit `content.projects.items` and replace `link: "#"` with your Behance, Dribbble, or live project URLs.
- **Social links:** Update `content.socials` with your real profile URLs.

---

### 2. Replace Placeholder Images (`public/images/`)
Current placeholder artwork uses self-contained `.svg` graphics inside `public/images/`:

- `hero-portrait.svg`
- `about-1.svg`, `about-2.svg`, `about-3.svg`
- `project-1.svg`, `project-2.svg`, `project-3.svg`, `project-4.svg`

To use your own `.jpg`, `.png`, or `.webp` photos/renders:
1. Drop your image files into `public/images/` (e.g., `public/images/hero-portrait.jpg`).
2. Update the corresponding path in `src/data/content.js` (e.g., `image: "/images/hero-portrait.jpg"`).

---

### 3. Update Theme Colors (`src/styles/index.css`)
The palette uses strictly three base colors defined in `src/styles/index.css` (and mapped in `tailwind.config.js`):

```css
:root {
  --color-accent: #096CED;
  --color-bg: #0D0D10;
  --color-text: #F5F6F8;

  --color-accent-rgb: 9 108 237;
  --color-bg-rgb: 13 13 16;
  --color-text-rgb: 245 246 248;
}
```

If you change a hex color, also update its matching space-separated RGB channels (`--color-*-rgb`) so Tailwind's opacity utilities (such as `bg-text/[0.04]` and `bg-accent/15`) stay in sync.

---

### 4. Connect the Contact Form (`src/components/Contact.jsx`)
The contact form is front-end only and prepares a `mailto:` link on submit. To connect a hosted form endpoint (such as Formspree or Web3Forms), update `handleSubmit` inside `src/components/Contact.jsx`.
