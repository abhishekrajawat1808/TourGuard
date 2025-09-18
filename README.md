## TourGuard – Smart Tourist Safety & Incident Response

Production-ready Next.js 14 (App Router, TypeScript) landing experience with Tailwind CSS, shadcn-style UI primitives, Framer Motion animations, and lucide-react icons.

### Tech
- Next.js 14, TypeScript, App Router
- Tailwind CSS with brand palette and glassmorphism
- shadcn/ui-style primitives (no generator) for Button, Card, Badge, Tabs, Accordion, Dialog, Sheet, Tooltip, Input, Textarea
- Framer Motion for reveals and micro-interactions
- next-themes for theme switching

### Getting Started

```bash
npm install
npm run dev
# build
npm run build && npm start
# lint
npm run lint
# tests
npm run test
```

Open `http://localhost:3000`.

### Project Structure
- `app/` – App Router pages and components
- `app/(components)/*` – UI and sections
- `lib/seo.ts` – Metadata defaults
- `lib/schema.ts` – JSON-LD
- `public/assets/*` – images & svg placeholders

### Accessibility
WCAG 2.1 AA targets: focus-visible outlines, ARIA labels, keyboardable components, prefers-reduced-motion respected for background nodes.

### Branding
Primary gradient: from #2E65F3 via #6B5CF6 to #9C45FF, accent cyan #00E5FF, safety-green #30D158, amber #FFB020.

### Notes
- The `/simulate` route presents the full interactive mock.
- Replace placeholders in `public/assets/` with optimized images.

### Admin Map (Google Maps)
Front-end only. To enable Google Maps on the admin dashboard:

Add to `.env.local`:

```
NEXT_PUBLIC_GOOGLE_MAPS_KEY=YOUR_KEY
```

If not provided, the admin map shows a dark fallback block and the rest of the UI remains functional.


