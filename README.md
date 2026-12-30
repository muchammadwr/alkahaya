# AlkaHaya Studio

Minimalist editorial landing page for **AlkaHaya Studio** — bridging software engineering, applied data & AI, digital marketing, and visual post-production.

## Tech Stack

- **React 19** + **TypeScript**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Vite 6**
- **Lucide React** (icons)

## Features

- Quiet-luxury editorial aesthetic with Light (warm alabaster) & Dark (obsidian) theme switcher persisted in `localStorage`
- Responsive asymmetric layout with mobile navigation drawer
- Interactive Services accordion with direct inquiry pre-selection
- Filterable Selected Works showcase (`All`, `Software`, `Data & AI`, `Marketing`)
- Minimalist inquiry form with service pill selectors

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```text
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── About.tsx
│   │   ├── Contact.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── Navbar.tsx
│   │   ├── Principles.tsx
│   │   ├── SelectedWorks.tsx
│   │   ├── Services.tsx
│   │   └── VisualStrip.tsx
│   ├── data/
│   │   └── studioData.ts
│   ├── hooks/
│   │   └── useTheme.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```
