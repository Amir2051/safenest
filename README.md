# Ronzoro — Cyber Intelligence Platform

Private cyber threat intelligence and victim advocacy platform. Combines fraud reporting, OSINT actor profiling, blockchain tracing, and consolidated intelligence submission to IC3, FBI Cyber Division, and Secret Service ECSAP.

---

## Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 18 + Vite 6 |
| Routing | React Router DOM v7 |
| State | TanStack Query v5 |
| UI Primitives | shadcn/ui + Radix UI |
| Styling | Tailwind CSS v3 + CSS custom properties |
| Animation | Framer Motion |
| Backend | Base44 SDK |
| Forms | React Hook Form + Zod |
| Charts | Recharts |
| Maps | React Leaflet |

---

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server (http://localhost:5173)
npm run dev

# Type check
npm run typecheck

# Lint
npm run lint

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## Project Structure

```
src/
├── pages/          # Route-level page components (auto-registered)
├── components/     # Shared UI components
│   └── ui/         # shadcn/ui primitives (do not edit directly)
├── hooks/          # Custom React hooks
├── lib/            # Utilities, auth context, query client
├── assets/         # Static assets (images, icons)
├── App.jsx         # Root app with auth + routing
├── main.jsx        # Entry point
├── index.css       # Global styles + design tokens
└── pages.config.js # Auto-generated page registry (edit mainPage only)
```

---

## Adding a New Page

1. Create `src/pages/MyNewPage.jsx`
2. The Base44 Vite plugin auto-registers it
3. Access it at `/MyNewPage`
4. To make it the landing page, edit `pages.config.js`:
   ```js
   mainPage: "MyNewPage",
   ```

---

## Design System

The design system is defined in `src/index.css` using CSS custom properties:

```css
/* Key tokens */
--font-display    Outfit (headings)
--font-body       Inter (body text)
--font-mono       Geist Mono (code, data, hashes)

--bg-void         #000000 (deepest background)
--bg-surface      #0a0f1a (page background)
--bg-card         #111927 (card background)

--cyan            #06b6d4 (primary accent)
--purple          #7c3aed (secondary accent)

--border-default  rgba(6,182,212,0.18)
--border-focus    rgba(6,182,212,0.6)
```

### Utility Classes

```jsx
// Cards
<div className="glass-card p-6">...</div>

// Buttons
<button className="btn-glow px-6 py-2.5">Action</button>
<button className="btn-ghost-cyber px-4 py-2">Cancel</button>

// Badges
<span className="badge-cyber text-cyber-500 border-cyber-500/30">
  ACTIVE
</span>

// Gradient text
<h1 className="gradient-text text-3xl font-display font-bold">
  Intelligence
</h1>

// Live indicator
<span className="live-dot" />

// Hash / address display
<code className="hash-display">0x1a2b3c4d...</code>

// Status colors
<span className="threat-critical">CRITICAL</span>
<span className="threat-high">HIGH</span>
<span className="threat-medium">MEDIUM</span>
<span className="threat-low">LOW</span>
```

---

## Environment Variables

```env
VITE_APP_NAME=Ronzoro
VITE_APP_ENV=development
BASE44_LEGACY_SDK_IMPORTS=false
```

---

## License

Private — All rights reserved. Ronzoro Intelligence Platform.
