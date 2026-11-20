# Pankaj Kumar Sutradhar — Award-Winning Portfolio Website

A world-class, premium, highly animated personal portfolio built for **Pankaj Kumar Sutradhar**, AI Automation Expert & Web Developer. Designed with creative agency aesthetics (Awwwards / FWA / CSS Design Awards caliber), futuristic glassmorphism, 3D interactive elements, and buttery smooth Lenis scrolling.

---

## ⚡ Quick Start

```bash
# 1. Install dependencies (already pre-installed)
npm install --legacy-peer-deps

# 2. Start local development server
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build
npm run preview
```

---

## 📁 Key File Structure & Content Customization

Everything is centralized for zero-friction editing:

```
├── public/
│   └── photo.jpg               # Your profile photo (replace anytime!)
├── src/
│   ├── data.ts                 # 🌟 ALL PORTFOLIO CONTENT LIVES HERE
│   ├── App.tsx                 # Master page coordinator
│   ├── index.css               # Styling, custom scrollbar, glassmorphism, noise grain
│   ├── components/
│   │   ├── Preloader.tsx       # Cinematic 0 → 100% counter + letter reveal + wipe curtain
│   │   ├── CustomCursor.tsx    # Magnetic trailing cursor with mix-blend-mode & "VIEW" state
│   │   ├── ScrollProgress.tsx  # Top neon gradient scroll progress bar
│   │   ├── BackgroundMesh.tsx  # GPU-friendly fine particles & ambient aurora blobs
│   │   ├── Navbar.tsx          # Floating glass pill, scroll direction auto-hide, theme toggle
│   │   ├── Hero.tsx            # Full-screen hero with split-text, rotating roles & magnetic buttons
│   │   ├── Hero3D.tsx          # Three.js / React Three Fiber glowing 3D distorted mesh
│   │   ├── Marquee.tsx         # Infinite scrolling technology strip
│   │   ├── About.tsx           # Bento grid: bio, 3D photo tilt, counters, live BST clock
│   │   ├── Skills.tsx          # Categorized skills with animated progress bars & dual marquee
│   │   ├── Services.tsx        # Hover-expanding cards with mouse-following spotlight glow
│   │   ├── Projects.tsx        # Filterable category tabs, 3D tilt, showcase rail & modal
│   │   ├── Experience.tsx      # Vertical self-drawing timeline & education tabs
│   │   ├── Process.tsx         # "How I Work" 4-step sticky stacking cards
│   │   ├── Testimonials.tsx    # Auto-sliding carousel with star rating & pause on hover
│   │   ├── CtaBanner.tsx       # Giant magnetic CTA banner
│   │   ├── Contact.tsx         # Direct contact links + glass form with confetti celebration
│   │   └── Footer.tsx          # Oversized brand typography & back-to-top circular progress
│   ├── hooks/
│   │   ├── useLenis.ts         # Smooth scrolling with Lenis & GSAP ScrollTrigger
│   │   └── useMagnetic.ts      # Physics-based cursor magnetism
│   └── utils/
│       └── icons.tsx           # Lucide React icons + official brand SVGs
```

---

## 🛠️ How to Edit Content & Profile Photo

### 1. Update Any Text, Projects, Services, or Social Links
Open [src/data.ts](file:///d:/n8n/CodeVerse/Portfolio%20Website%20Creation%20by%20Antigravity/src/data.ts).
All sections read from this single file:
- `personalInfo`: Name, tagline, roles, bio, location, email, phone, WhatsApp, social links.
- `stats`: Numbers for years of experience, projects, clients, and followers.
- `services`: Service descriptions, features, and technologies.
- `skillCategories`: Categorized skills and proficiency percentages.
- `projects`: 15 production projects derived from `15_n8n_ai_automation_projects.json`.
- `experiences` & `education`: Career milestones and credentials.
- `testimonials`: Client praise, avatars, and companies.

### 2. Replace Your Profile Photo
1. Drop your new image file into `public/photo.jpg` (or any image format).
2. If you use a different filename (e.g. `pankaj.png`), update `photo: "/pankaj.png"` in `src/data.ts`.

---

## 🎨 Design System

- **Dark Mode Background**: `#050510`
- **Primary Accent**: Electric Purple `#7C3AED` / `#8B5CF6`
- **Secondary Accent**: Cyan `#22D3EE` / `#06B6D4`
- **Neon Gradient**: `linear-gradient(135deg, #7C3AED, #3B82F6, #22D3EE)`
- **Typography**: Space Grotesk (Headings) + Inter (Body) + JetBrains Mono (Badges & Code)
- **Glassmorphism**: Backdrop blur with 1px border (`rgba(255, 255, 255, 0.08)`) and radial spotlight tracking.
