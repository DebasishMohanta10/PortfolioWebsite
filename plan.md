# Portfolio Website — Implementation Plan

## Overview
Single-page portfolio website for **Debasish Mohanta** (Data Analyst & Backend Developer), built with **React + Vite**. All content sourced from `Debasish_Mohanta_Final.pdf` and the Coursera profile. Uses `debasish.jpg` as the hero/profile photo.

---

## Tech Stack
| Layer | Choice | Why |
|-------|--------|-----|
| Framework | React 18 | Component-based architecture, hooks, ecosystem |
| Build Tool | Vite | Fast dev server, optimized builds, zero-config |
| Styling | CSS Modules + CSS Custom Properties | Scoped styles, theme switching via variables |
| Routing | React Router (optional — single page) | Clean section linking if needed |
| Animations | Framer Motion | Declarative, performant, rich animation API |
| Icons | React Icons (Font Awesome set) | Tree-shakeable, component-friendly |
| Fonts | Google Fonts — Inter + JetBrains Mono | Clean sans-serif + monospace for tech labels |
| Deployment | Static export | Host anywhere (Vercel, Netlify, GitHub Pages) |

---

## Color Palette (CSS Custom Properties)

| Token | Light Mode | Dark Mode |
|-------|-----------|-----------|
| `--bg-primary` | `#ffffff` | `#0f172a` |
| `--bg-secondary` | `#f1f5f9` | `#1e293b` |
| `--text-primary` | `#0f172a` | `#f8fafc` |
| `--text-secondary` | `#475569` | `#94a3b8` |
| `--accent` | `#3b82f6` | `#60a5fa` |
| `--accent-secondary` | `#8b5cf6` | `#a78bfa` |
| `--card-bg` | `#ffffff` | `#1e293b` |
| `--card-border` | `#e2e8f0` | `#334155` |
| `--glass` | `rgba(255,255,255,0.7)` | `rgba(15,23,42,0.7)` |

---

## Component Tree

```
<App>
├── <ThemeProvider>            # Context for dark/light mode
├── <Navbar />                 # Fixed nav + theme toggle + mobile drawer
├── <main>
│   ├── <Hero />               # Photo, name, rotating titles, CTAs
│   ├── <About />              # Profile text, stat counters
│   ├── <Experience />         # Timeline
│   │   └── <TimelineItem />   # Individual experience entry
│   ├── <Skills />             # Category grid
│   │   └── <SkillCard />      # Individual skill category
│   ├── <Projects />           # Project showcase
│   │   └── <ProjectCard />    # Individual project
│   ├── <Education />          # Education + Certificates + Awards
│   │   ├── <EducationItem />
│   │   ├── <CertificateItem />
│   │   ├── <CourseraCourseItem />
│   │   └── <AwardItem />
│   └── <Contact />            # Form + social links
├── <Footer />                 # Credits + back-to-top
└── <ScrollToTop />            # Floating button
```

### Custom Hooks
| Hook | Purpose |
|------|---------|
| `useTheme` | Consume ThemeContext |
| `useScrollSpy` | Track active section for navbar highlight |
| `useScrollReveal` | Trigger animations on scroll (IntersectionObserver) |
| `useCountUp` | Animate number counters |
| `useLocalStorage` | Persist theme preference |
| `useTypewriter` | Rotating text animation in hero |

### Context
| Context | State |
|---------|-------|
| `ThemeContext` | `{ theme: 'light' \| 'dark', toggleTheme: fn }` |

---

## Section Details

### 1. Navbar (`<Navbar />`)
- Fixed top, glass-morphism with `backdrop-filter: blur(12px)`
- Logo (name) on left, nav links on right
- Theme toggle button (sun/moon icon with rotate animation)
- On scroll past 80px: shrinks height, stronger shadow
- Active section link highlighted via `useScrollSpy`
- Mobile: hamburger → animated slide-out drawer from right

### 2. Hero (`<Hero />`)
- Full viewport height
- Animated gradient blob background (CSS keyframes — morphing + floating)
- **Left column:**
  - Greeting: "Hi, I'm" (fade in)
  - Name: "Debasish Mohanta" (gradient text, reveal animation)
  - Rotating titles via `useTypewriter`: "Data Analyst" → "Backend Developer" → "AI Enthusiast"
  - Short bio (1–2 lines)
  - Two CTA buttons: "Download CV" (outline) + "Get In Touch" (filled gradient)
- **Right column:**
  - `debasish.jpg` in a decorative blob/hexagon frame with animated gradient border
  - 4–5 floating tech icons orbiting the photo (Framer Motion `animate` with `rotate`)

### 3. About (`<About />`)
- Two-column layout:
  - **Left:** Profile paragraph from resume (2+ years, fintech, AI/GenAI, Django...)
  - **Right:** 4 stat cards — 2+ Years Exp, 10+ Dashboards, 5+ Projects, 12+ Technologies
- Stats animate with `useCountUp` on scroll into view
- Subtle glass-effect card wrapping the text

### 4. Experience (`<Experience />`)
- Vertical timeline with alternating left/right items
- Single entry: **Stride Fintree Private Limited** (Dec 2023 – Present)
- Animated SVG line connecting timeline dots
- Each responsibility rendered as a bullet with a relevant icon
- Current position dot pulses (Framer Motion `animate` with `scale`)

### 5. Skills (`<Skills />`)
- 6 category cards in a responsive grid (3×2 desktop, 2×3 tablet, 1×6 mobile):
  1. **Data & Analytics** — SQL, Metabase, Polars, Pandas, Excel, Data Visualisation
  2. **Back-end Development** — Python, Django, DRF, REST APIs, Celery, Redis
  3. **AI / Gen AI** — Google Gemini API, Google ADK, LlamaIndex, OpenAI SDK, LiteLLM, Prompt Engineering
  4. **Frontend** — HTML, CSS, JavaScript, Bootstrap, React, Vue 3
  5. **Databases** — MySQL, PostgreSQL, SQLite
  6. **DevOps & Tools** — Git, GitHub, Linux, Insomnia, Postman, Docker
- Plus a networking row: OSI Model, TCP/IP, REST Architecture
- Each card: icon + title + skill pills (staggered entrance animation)
- Cards have hover lift effect (Framer Motion `whileHover`)

### 6. Projects (`<Projects />`)
- 3 project cards in a row (stacks on mobile):
  1. **Financial Statement Reader** — Python, Django, Google GenAI SDK, LlamaIndex, Celery
  2. **Stock Statement Reader** — Python, DRF, Celery, Pandas, Google Gemini API
  3. **GST, Financials & Web Summary** — Python, DRF, Async Python, Celery, GenAI SDK
- Each card: project name, tech stack pills, 2–3 bullet points
- Hover: subtle lift + gradient border glow (Framer Motion)
- Click/expand for details (optional — can be static)

### 7. Education, Certificates & Awards (3 sub-sections)
**Education (`<Education />`):**
- 3 entries with year range, degree, institution
- **B.Tech CSE** — Lovely Professional University (2020–2024)
- **Senior Secondary** — Lord Buddha Public School (2018–2020)
- **Higher Secondary** — Rtapalli Vidyapitha (2013–2018)

**Certificates (`<Certificates />`):**
- Cards in a grid showing all certificates from resume AND Coursera:
  - Meta Back-End Developer Professional Certification (Meta/Coursera)
  - Programming with Google Go Specialization (UC Irvine)
  - Python 3 Programming Specialization (University of Michigan)
  - Getting Started with Google Gemini API (Google DeepMind)
  - Mastering Advanced SQL Queries (Coursera)
  - Understanding Open AI Workspaces (Coursera)
  - Foundations of Open Generative AI Engineering (Coursera)
  - AI Agents and Agentic AI with Python & Generative AI (Vanderbilt University)
  - Data for Analysis with Microsoft Excel (Microsoft)
  - Modern Frontend Web Development: HTML & CSS Foundations (Skillshare)
  - Introduction to Generative AI (Duke University)
  - Auto Machine Learning (AutoML) Using AutoGluon (Coursera)
  - React Basics (Meta/Coursera)
  - Developing Applications with SQL, Databases, and Django (IBM)
  - Microsoft Future Ready: Developing Applications Using JavaScript (CloudSwyft)

**Awards (`<Awards />`):**
- **Meta Back-End Developer Badge** — Meta
- **Kavach Hackathon (University Level)** — AICTE

### 8. Contact (`<Contact />`)
- Two-column: form + contact info
- Form fields: Name, Email, Message (with validation)
- Contact info: email, phone, location
- Social links as animated icon buttons: GitHub, LinkedIn, Email, Coursera
- Subtle background dot pattern
- Form submit shows success toast (could use `mailto:` or a service later)

### 9. Footer (`<Footer />`)
- "Designed & Built by Debasish Mohanta" + current year
- Floating back-to-top button (visible after scrolling past hero)

---

## Animations (Framer Motion)

| Element | Animation | Trigger |
|---------|-----------|---------|
| Hero blobs | Float + morph (CSS keyframes) | On mount |
| Hero text | Staggered fade-up | On mount (staggerChildren) |
| Rotating titles | Typewriter cycle | Continuous 3s interval |
| Hero photo | Scale + fade with border glow | On mount |
| Floating icons | Orbit rotation | Continuous |
| Section headings | Slide up + fade | Scroll into view (whileInView) |
| Timeline items | Slide from left/right alternating | Scroll into view |
| Skill tags | Staggered scale-in | Scroll into view |
| Stat numbers | Count-up 0→target | Scroll into view |
| Project cards | Lift + glow on hover | whileHover |
| Theme toggle | Icon rotate 360° | On click |
| Navbar | Height transition + shadow | Scroll position |
| Mobile menu | Slide in from right | On toggle |
| Back to top | Fade in/out | Scroll position |

---

## Project Structure

```
portfolio/
├── index.html
├── package.json
├── vite.config.js
├── public/
│   └── assets/
│       ├── debasish.jpg          # Profile photo
│       ├── debasish-cv.png       # CV image
│       └── Debasish_Mohanta_Final.pdf  # Resume PDF
├── src/
│   ├── main.jsx                  # Entry point
│   ├── App.jsx                   # Root component — assembles all sections
│   ├── App.module.css
│   ├── index.css                 # Global styles, CSS variables, resets
│   ├── context/
│   │   └── ThemeContext.jsx       # Theme state + localStorage persistence
│   ├── hooks/
│   │   ├── useTheme.js
│   │   ├── useScrollSpy.js
│   │   ├── useScrollReveal.js
│   │   ├── useCountUp.js
│   │   └── useTypewriter.js
│   ├── components/
│   │   ├── Navbar/
│   │   │   ├── Navbar.jsx
│   │   │   └── Navbar.module.css
│   │   ├── Hero/
│   │   │   ├── Hero.jsx
│   │   │   └── Hero.module.css
│   │   ├── About/
│   │   │   ├── About.jsx
│   │   │   └── About.module.css
│   │   ├── Experience/
│   │   │   ├── Experience.jsx
│   │   │   ├── Experience.module.css
│   │   │   └── TimelineItem.jsx
│   │   ├── Skills/
│   │   │   ├── Skills.jsx
│   │   │   ├── Skills.module.css
│   │   │   └── SkillCard.jsx
│   │   ├── Projects/
│   │   │   ├── Projects.jsx
│   │   │   ├── Projects.module.css
│   │   │   └── ProjectCard.jsx
│   │   ├── Education/
│   │   │   ├── Education.jsx
│   │   │   ├── Education.module.css
│   │   │   ├── Certificates.jsx
│   │   │   ├── Certificates.module.css
│   │   │   └── Awards.jsx
│   │   ├── Contact/
│   │   │   ├── Contact.jsx
│   │   │   └── Contact.module.css
│   │   ├── Footer/
│   │   │   ├── Footer.jsx
│   │   │   └── Footer.module.css
│   │   └── common/
│   │       ├── ScrollToTop.jsx
│   │       ├── SectionHeading.jsx
│   │       └── GlassCard.jsx
│   └── data/
│       ├── resume.js             # All resume-derived content
│       └── coursera.js           # Coursera courses & certificates
└── plan.md                       # This file
```

---

## Data Files

### `src/data/resume.js`
Exports structured objects for: personal info, profile, experience, education, skills, projects, awards.

### `src/data/coursera.js`
Exports arrays for: specializations, individual courses, all with name/platform/date/issuer.

---

## Responsive Breakpoints

| Breakpoint | Layout |
|------------|--------|
| ≥ 1200px | Full desktop — 2-column layouts, full navbar |
| 768 – 1199px | Tablet — stacked columns, reduced font sizes |
| < 768px | Mobile — single column, hamburger nav, stacked cards, smaller type |

---

## Implementation Order

1. **Project scaffold** — `npm create vite@latest`, install dependencies (framer-motion, react-icons)
2. **CSS variables & theme system** — `index.css` global tokens + `ThemeContext`
3. **Layout shell** — `App.jsx` with section slots
4. **Navbar** — fixed nav, scroll behavior, mobile drawer, theme toggle
5. **Hero** — photo, gradient blobs, rotating titles, CTAs
6. **About** — profile text, stat counters
7. **Experience** — vertical timeline
8. **Skills** — category cards + skill pills
9. **Projects** — project cards
10. **Education + Certificates + Awards** — Coursera data integrated
11. **Contact** — form + social links
12. **Footer** — back-to-top button
13. **Polish** — scroll animations, responsive QA, final theme tuning

---

## Notes
- Theme persisted to `localStorage` via `useLocalStorage` hook in `ThemeContext`
- Framer Motion `whileInView` handles all scroll-triggered animations
- All content data lives in `src/data/` — components are purely presentational
- The CV PNG and PDF remain downloadable from the hero CTA
