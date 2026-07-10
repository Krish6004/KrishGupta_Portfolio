# KRISH AI OS - Portfolio v1.0

A premium, interactive digital portfolio experience for **Krish Gupta**, AI & Machine Learning Engineer. Modeled as a personal operating system interface, this application fuses high-end visual design with real-time statistics integration.

---

## 🚀 Features

- **Futuristic Boot Sequence**: Simulates a kernel init logs boot sequence with progress tracking.
- **Custom Particles Cursor**: Trailing glowing canvas particle emitter that scales and responds on active targets.
- **Interactive 3D Hologram**: Lightweight rotating neural network sphere built with **React Three Fiber** and **Three.js** that drifts on mouse position.
- **Ambient Dynamic Backgrounds**: Canvas-based slow floating nodes and oklch-drifting ambient glow filters.
- **macOS Case Study Windows**: Clicking project cards launches a custom glass panel overlay modeled on macOS desk folders containing comprehensive project profiles.
- **Interactive Mail Terminal**: The contact form processes inputs via custom SMTP transmitter logs, triggering canvas confetti feedback on success.
- **Live Stats APIs**: Connects server-side routes to fetch active data from:
  - **GitHub API** (repos count, followers, public avatar)
  - **LeetCode GraphQL API** (number of problems solved across difficulties, global ranking)
- **Fluid Lenis Scrolling**: Native, responsive smooth scrolling integrations.
- **SEO & Core Web Vitals Optimization**: Implements `content-visibility: auto` to defer offscreen element checks, optimizing first paint times.

---

## 🛠️ Tech Stack

- **Core**: Next.js 15 (App Router), TypeScript, Tailwind CSS (v4)
- **Motion**: Framer Motion, GSAP
- **3D Graphics**: Three.js, React Three Fiber, React Three Drei
- **UI Elements**: Shadcn UI, Lucide Icons, Canvas Confetti
- **Performance & Scroll**: Lenis, React Intersection Observer

---

## 📂 Project Architecture

```
├── app/
│   ├── api/
│   │   ├── github/route.ts    # Server-side GitHub statistics fetcher
│   │   └── leetcode/route.ts  # Server-side LeetCode GraphQL fetcher
│   ├── layout.tsx             # Root layout wrapping ScrollProvider and custom fonts
│   ├── page.tsx               # Main Dashboard page containing layout elements
│   ├── robots.ts              # Crawler indexing metadata
│   └── sitemap.ts             # Dynamic XML sitemap generator
├── components/
│   ├── ui/                    # Shadcn UI primitives (button, dialog, input, label, textarea)
│   ├── OS/
│   │   ├── Background.tsx     # Floating canvas particle node layout
│   │   ├── CustomCursor.tsx   # Emitter particle custom pointer
│   │   ├── Footer.tsx         # Clean monospace footbar
│   │   ├── Loader.tsx         # OS Boot Sequence loading screen
│   │   └── Navbar.tsx         # Floating glass navigation dock
│   ├── Sections/
│   │   ├── About.tsx          # Dynamic biographic logs & details card
│   │   ├── Achievements.tsx   # Metric statistics panels with animated counters
│   │   ├── Contact.tsx        # Command-line glass SMTP transmitter mail form
│   │   ├── Hero.tsx           # Terminal prompt, typing loops, and 3D NeuralSphere
│   │   ├── Journey.tsx        # Vertical path timeline
│   │   └── NeuralSphere.tsx   # Three.js 3D WebGL rotating particle cloud
│   └── Providers/
│       └── ScrollProvider.tsx # Lenis smooth scroll provider
├── data/
│   ├── projectsData.ts        # Comprehensive mock details for selected works
│   ├── skillsData.ts          # Technical skill set categorization tags
│   └── timelineData.ts        # Academic history and milestone logs
├── hooks/
│   ├── usePrefersReducedMotion.ts  # Track motion accessibility settings
│   └── useWindowSize.ts            # Resize helper for R3F Canvas scaling
├── lib/
│   └── utils.ts               # CSS class merges helper
├── styles/
│   └── globals.css            # Custom CSS animations, scrollbars, and tailwind layers
└── types/
    └── index.ts               # Shared project TypeScript models
```

---

## 💻 Local Quickstart

### Prerequisites
Make sure you have Node.js (v18.0.0 or higher) and npm installed.

### 1. Install Dependencies
```bash
npm install
```
*(This app runs on React 19 / Next 15. If package managers block peer resolutions, append `--legacy-peer-deps`)*

### 2. Launch Local Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) inside your browser.

### 3. Build & Production Check
Verify compilation is optimized and clean:
```bash
npm run build
```

---

## ⚡ Deployment to Vercel

### Option 1: Vercel Dashboard (Recommended)
1. Commit and push your code to a public/private GitHub repository.
2. Sign in to the [Vercel Dashboard](https://vercel.com) and click **Add New** &gt; **Project**.
3. Select your repository and click **Import**.
4. Leave build settings as default (Next.js preset).
5. Click **Deploy**. Vercel will bootstrap, compile, and host your portfolio under a fast edge server.

### Option 2: Vercel CLI
If you have Vercel CLI installed globally:
```bash
npm install -g vercel
vercel
```
Follow the prompt commands to link, configure, and push deployment.
