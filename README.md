# Taxsafar UI/UX Redesign

Modern UI-only redesign of the Taxsafar website using React + Vite, focused on clean visual hierarchy, responsive layouts, and conversion-friendly user flow.

## Tech Stack

- React 19
- Vite 8
- React Router DOM
- Framer Motion
- Plain CSS with design tokens

## Redesigned Pages

- `/` Home
- `/about`
- `/contact`
- `/blog`
- `/faq`
- `/support`
- `/terms`
- `/privacy`
- `/payment-policy`
- `/services/return-filing`
- `/services/registrations`
- `/services/accounting`
- `/services/consultancy`
- `/login`
- `/register`

## Project Structure

- `src/layouts` shared site layout (header/footer)
- `src/pages` route-level pages and templates
- `src/data` centralized page content and lists
- `src/index.css` design tokens, layout, responsive system, and component styles

## Setup

```bash
npm install
npm run dev
```

## Build & Quality Checks

```bash
npm run lint
npm run build
```

## UX and Accessibility Notes

- Responsive behavior for mobile, tablet, and desktop breakpoints.
- Consistent spacing scale, typography hierarchy, and CTA patterns.
- Keyboard focus-visible states across links, buttons, and form controls.
- Semantic page structure and reusable templates for consistency.

## Deployment

Deploy the project to Vercel or Netlify:

1. Push this project to a GitHub repository.
2. Import the repository into your deployment platform.
3. Use default build command `npm run build`.
4. Use output directory `dist`.

## Submission Checklist

- Name
- Email
- Role: Frontend
- GitHub/Drive source link
- Live link (if deployed)
