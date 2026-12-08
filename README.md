# Nithish Kumar T — Developer Portfolio

Personal portfolio for **Nithish Kumar T** (MERN Stack Developer | Full Stack Developer), built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, and Lucide React.

## Features

- Editorial light (warm off-white) and dark (deep charcoal) theme switcher persisted in `localStorage` with `prefers-color-scheme` support
- Interactive MERN System Architecture blueprint in the Hero section
- Verified Featured Projects (`ShopSphere`, `Eventify`, `LocalMate`, and `ReachInbox Email Scheduler` private case study) and Additional Repositories (`ExpenseIQ`, `HelicalInsight`, `Open Data Pipeline`)
- Expandable Architecture Details modal for featured projects
- Internship timeline (`Artifia Tech`), Education, Certifications, and GitHub/LeetCode credentials
- Contact form with optional Web3Forms / Formspree integration and honest `mailto:` fallback
- Verified PDF resume download handler (`public/Nithish_Kumar_FSD.pdf`)
- Reduced-motion accessibility (`MotionConfig reducedMotion="user"` and CSS media query)

## Adding Your Resume PDF

Place your actual resume PDF at:

```text
public/Nithish_Kumar_FSD.pdf
```

The Download Resume buttons in the Hero and Contact sections verify that `/Nithish_Kumar_FSD.pdf` resolves with an `application/pdf` content type before triggering download.

## Contact Form Email Delivery (`/api/contact`)

Contact submissions route to `POST /api/contact` (`api/contact.ts`) using **Nodemailer + Gmail SMTP** to deliver messages to `nithishkumar6442@gmail.com`.

1. Enable **2-Step Verification** on your Google Account.
2. Create a 16-character **App Password** at `https://myaccount.google.com/apppasswords`.
3. Copy `.env.example` to `.env` (for local `npm run dev`) or add the environment variables in **Vercel Project Settings**:

```env
GMAIL_USER=nithishkumar6442@gmail.com
GMAIL_APP_PASSWORD=your_16_char_app_password
CONTACT_TO_EMAIL=nithishkumar6442@gmail.com
```

If `GMAIL_USER` or `GMAIL_APP_PASSWORD` is not configured yet, `/api/contact` returns HTTP `503` and the form automatically displays an honest `mailto:` email draft fallback.

## Scripts

```bash
npm install
npm run dev      # Start development server
npm run build    # Type-check (tsc -b) and build production bundle
npm run preview  # Preview production build locally
npm run lint     # Run ESLint
```

## Deployment (Vercel)

`vercel.json` is pre-configured with SPA rewrites and immutable asset caching. Connect the repository to Vercel with:

- **Framework Preset**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
