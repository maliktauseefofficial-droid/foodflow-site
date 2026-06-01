# FoodFlow AI — Setup Instructions

## Quick Start

```bash
cd foodflow-site
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Routes

| Route    | Description                              |
|----------|------------------------------------------|
| `/`      | Full landing page (11 sections)          |
| `/login` | Premium login page with role selector    |
| `/demo`  | Interactive dashboard preview (4 views)  |

---

## Tech Stack

- **Next.js 16.2** (App Router, Turbopack, static export)
- **React 19** with TypeScript
- **Tailwind CSS v4** (`@import "tailwindcss"` syntax)
- **Framer Motion** — hero reveal, scroll animations, floating cards, counters
- **Recharts** — area charts, bar charts in dashboards
- **Lucide React** — icon set throughout
- **clsx + tailwind-merge** — conditional class merging

---

## Folder Structure

```
foodflow-site/
├── app/
│   ├── layout.tsx          # Root layout, metadata, fonts
│   ├── page.tsx            # Homepage (/) — assembles all sections
│   ├── globals.css         # Tailwind v4, custom theme, glass/glow utilities
│   ├── login/page.tsx      # /login route
│   └── demo/page.tsx       # /demo route (full interactive dashboard)
│
├── components/
│   ├── landing/
│   │   ├── Navbar.tsx               # Sticky transparent→frosted nav, mobile menu
│   │   ├── HeroSection.tsx          # Cinematic hero, parallax, floating cards
│   │   ├── ProblemSection.tsx       # 6-card problem grid, glassmorphism
│   │   ├── SolutionFlow.tsx         # 8-step animated pipeline
│   │   ├── ModuleCards.tsx          # 10 platform module cards
│   │   ├── DashboardPreview.tsx     # 4-tab dashboard mockup with charts
│   │   ├── AttributionReceipt.tsx   # Animated receipt card + explainer
│   │   ├── TorontoPilotSection.tsx  # 8 Toronto location cards + strategy
│   │   ├── HotelConciergeSection.tsx# Hotel room QR flow
│   │   ├── TrustSection.tsx         # 6 trust/compliance badges
│   │   ├── PartnerCTA.tsx           # Testimonials + 3 partner tier cards
│   │   └── Footer.tsx               # CTA bar + 4-column links
│   │
│   ├── auth/
│   │   ├── LoginPage.tsx    # Full-screen login with floating cards
│   │   └── RoleSelector.tsx # 2×2 role picker (Owner/Kitchen/Hotel/Admin)
│   │
│   └── ui/
│       ├── GradientButton.tsx  # primary / secondary / outline / ghost variants
│       ├── FloatingCard.tsx    # Animated floating glassmorphism card
│       ├── AnimatedCounter.tsx # Count-up on scroll entry
│       ├── ScrollReveal.tsx    # whileInView wrapper
│       └── SectionHeading.tsx  # Badge + title + highlight + subtitle
│
├── lib/
│   ├── mock-data.ts    # All mock data (revenue, dishes, kitchen, attribution)
│   ├── animations.ts   # Framer Motion variant presets
│   └── utils.ts        # cn(), formatCurrency(), formatNumber()
│
└── public/images/      # ← ADD REAL IMAGES HERE (see list below)
```

---

## Image Placeholders

Replace CSS gradient placeholders with real images in these files:

| CSS class                  | Used in                    | Suggested real image                  |
|----------------------------|----------------------------|---------------------------------------|
| `.img-placeholder-toronto` | HeroSection, TorontoPilot  | `toronto-food-tech-hero.jpg`          |
| `.img-placeholder-hotel`   | HotelConciergeSection      | `hotel-room-concierge.jpg`            |
| `.img-placeholder-niagara` | TorontoPilotSection        | `niagara-tourism-food.jpg`            |
| `.img-placeholder-kitchen` | (optional)                 | `commercial-kitchen-ai.jpg`           |

To swap in real images, replace `className="... img-placeholder-toronto"` with:
```tsx
<Image src="/images/toronto-food-tech-hero.jpg" alt="..." fill className="object-cover" />
```

---

## Color Palette

| Token            | Value     | Usage                          |
|------------------|-----------|--------------------------------|
| Charcoal 950     | `#0a0a0f` | Page background                |
| Charcoal 800     | `#1a1a24` | Card backgrounds               |
| Saffron 400      | `#fbbf24` | Primary accent, CTAs, gold     |
| Emerald 500      | `#10b981` | Secondary accent, success      |
| Rose 500         | `#f43f5e` | Problem cards, kitchen alerts  |
| Purple 400       | `#a78bfa` | AI/review features             |

---

## Customization

- **Mock data**: Edit `lib/mock-data.ts` to update all dashboard numbers, testimonials, locations, modules
- **Brand colors**: Edit `app/globals.css` under `@theme {}`
- **Navigation links**: Edit `components/landing/Navbar.tsx` → `navLinks[]`
- **Partner tiers**: Edit `components/landing/PartnerCTA.tsx` → `plans[]`
- **Attribution receipt**: Edit `lib/mock-data.ts` → `attributionReceipt`

---

## Production Build

```bash
npm run build   # Turbopack production build
npm run start   # Serve production build
```

All 3 routes prerender as static content — zero server-side dependencies.
