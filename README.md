# DIGITAL VISION | الرؤية الرقمية — Premium Website

Premium creative advertising website built with React + TypeScript + Vite + Tailwind CSS 4 + Framer Motion.
Arabic RTL primary, English toggle. All portfolio images are real company projects (in `public/photos`).

## Run
```
npm install
npm run dev      # development
npm run build    # production build -> dist/
npm run preview  # serve production build
```

## Structure
- `src/data/brand.ts` — brand identity, WhatsApp links, services & portfolio data
- `src/i18n.tsx` — AR/EN dictionary + RTL switching
- `src/components/` — Navbar, Hero, About, Services, Portfolio, Why, FollowUs, Contact, Footer, WhatsApp (floating button + order system)

## WhatsApp ordering
Contact form + every service/portfolio item generates a pre-filled Arabic WhatsApp message via `https://wa.me/201558982539?text=...`.
