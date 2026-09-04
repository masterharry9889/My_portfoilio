# Aniket Verma — Interactive Portfolio ✦

**🌐 Live Website:** [vermaaniket.vercel.app](https://vermaaniket.vercel.app/)

A high-performance, 3D interactive portfolio website built with **Next.js (App Router)**, **TypeScript**, **Three.js**, **Tailwind CSS**, and **Framer Motion**. Features dynamic 3D scenes, custom WebGL canvas animations, server-cached GitHub API integration, and comprehensive lazy loading for optimal Core Web Vitals.

---

## ⚡ Tech Stack & Architecture

- **Framework:** [Next.js 14](https://nextjs.org/) (App Router & React Server Components)
- **Language:** [TypeScript](https://www.typescriptlang.org/) (100% strict type safety)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) & Modern CSS Modules
- **3D Graphics & Canvases:** [Three.js](https://threejs.org/), [@react-three/fiber](https://docs.pmnd.rs/react-three-fiber), [@react-three/drei](https://github.com/pmndrs/drei), [OGL](https://github.com/oamap/ogl)
- **Animations:** [Framer Motion](https://www.framer.com/motion/) & WebGL Particle Shaders
- **Performance & Optimization:**
  - **Dynamic Code-Splitting:** Dynamic phase/route imports via `next/dynamic` (`ssr: false`)
  - **Deferred 3D Rendering:** `LazyCanvas` `IntersectionObserver` wrapper deferring WebGL contexts until visible
  - **Image & Font Optimization:** `next/image` (`<Image />`) and zero-CLS `next/font/google` (`Space Grotesk` & `Inter`)
  - **Server Route Handler:** `/api/github` Route Handler with 5-minute server-side revalidation cache

---

## 📁 Repository Structure

```
My_portfoilio/
├── public/
│   ├── images/                # Optimized persona assets
│   ├── landing-pages/         # Embedded book showcase iframe
│   ├── old_computers.glb      # 3D GLB model
│   ├── small_robot.glb        # 3D GLB model
│   ├── loading.glb            # 3D GLB model
│   └── favicon.svg
├── src/
│   ├── app/
│   │   ├── api/github/route.ts# Next.js Route Handler for GitHub data
│   │   ├── globals.css        # Tailwind directives + Portfolio Design System
│   │   ├── layout.tsx         # Root layout + Google Fonts + SEO Metadata
│   │   └── page.tsx           # Main page entry
│   ├── components/            # Fully typed TSX components
│   │   ├── App.tsx            # Main phase manager
│   │   ├── Hero.tsx           # Hero section with SineWaveCanvas
│   │   ├── About.tsx          # About section with persona stack & PhotoOrb
│   │   ├── Contact.tsx        # Contact section & social links
│   │   ├── ChoiceScreen.tsx   # Destination selector with 3D GLB models
│   │   ├── ShelfLandingPage.tsx # 3D book shelf interactive catalog
│   │   ├── ProfilePage.tsx    # Bestseller book showcase page
│   │   ├── ProjectsPage.tsx   # GitHub repository archive grid
│   │   ├── GLBViewer.tsx      # R3F GLB model viewer
│   │   ├── LazyCanvas.tsx     # Viewport intersection canvas wrapper
│   │   └── SkeletonLoader.tsx # Cyberpunk dark fallback loader
│   ├── data/
│   │   └── profile.ts         # Typed profile configuration
│   ├── hooks/
│   │   └── useGitHubRepos.ts  # Typed hook with API Route Handler integration
│   └── types/
│       └── portfolio.ts       # TypeScript interfaces
├── next.config.mjs
├── tsconfig.json
├── tailwind.config.js
└── package.json
```

---

## 🛠️ Local Development Setup

1. **Clone the repository**:
   ```bash
   git clone https://github.com/masterharry9889/My_portfoilio.git
   cd My_portfoilio
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the Next.js development server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` in your browser.

---

## 📦 Production Build & Deployment

To generate an optimized Next.js production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run start
```

### Deployment on Vercel

This repository is optimized for zero-config deployment on [Vercel](https://vercel.com/):

1. Import the repository into Vercel.
2. Vercel automatically detects **Next.js**.
3. Click **Deploy**.

---

*Designed & Built by **Aniket Verma** · AI Engineer & Developer* ✦
