# 7x14 Enclosed Utility Trailer Studio

An interactive visualizer, technical cargo load planner, and AI photorealistic rendering studio for a **7' × 14' Tandem Axle Enclosed Utility Trailer with Spring-Assisted Ramp Door and 6000K Interior LED Lighting**.

---

## 🚀 Key Features

### 1. 🛠️ Interactive 3D / Isometric Trailer Visualizer
- **Ramp Door & Loading Dynamics**: Toggle between Lowered (Open) and Latched (Closed) ramp door states with 16" aluminum diamond-plate transition flaps and dual spring-assist hardware.
- **6000K Pure Daylight LED Lighting**: Realistic interior glow simulation featuring ceiling strip arrays, floor runway lights, and high-intensity rear ramp floodlights.
- **Multiple Camera Angles**: Exterior 3/4 front view, rear ramp loading view, side profile, top-down blueprint layout, and transparent cutaway interior perspective.
- **Component Inspection Hotspots**: Interactive markers highlighting axles, coupler, E-track tie-down rails, and electrical distribution boxes.

### 2. 🎨 Full-Featured Trailer Configurator
- **Exterior Finishes & Trims**: Semi-screwless .030 aluminum in Charcoal Metallic, Jet Black, Arctic White, Silver Frost, Slate Gray, Indigo Blue, and Race Red.
- **Trim Packages**: Stealth Blackout, Polished Chrome / Billet Aluminum, and Rugged Diamond Plate ATP.
- **Interior Clearances**: 6' 6" Standard (78 in) and 7' 0" Extended (84 in) interior height.
- **Interior Lining & Tie-Downs**: White vinyl walls, birch plywood, diamond-plate ATP, coin rubber flooring, wall & floor E-track rails, and V-nose workbenches.
- **Pre-Configured Mission Builds**: Moto & ATV Track Hauler, Mobile Contractor Workshop, Stealth Overlander / Toy Hauler, and Minimalist Cargo Spec.

### 3. ⚖️ 2D Blueprint Cargo & Weight Distribution Planner
- **Real-Time GVWR Calculations**: 7,000 lb tandem axle rating with live payload tracking and overweight warnings.
- **Tongue Weight & Sway Safety Analyzer**: Dynamic tongue weight estimation targeting the optimal 10%–15% range to prevent trailer sway.
- **Interactive Deck Drag & Drop**: Place motorcycles, ATVs, tool cabinets, palettes, and gear on the 7' × 14' deck (+ 2' V-nose wedge).
- **LED Illumination Overlay**: Visual overlay of ceiling lighting cones across cargo items.

### 4. 📸 Gemini 3 Pro AI Image Generation Studio
- **Photorealistic Renders**: Generate high-fidelity renders of the configured 7x14 trailer with glowing interior LEDs and open ramp.
- **Resolution Affordance (1K, 2K, 4K)**: Choose between 1024px Standard HD, 2048px High Definition, and 4096px Ultra-Resolution master outputs.
- **Aspect Ratio Control**: 16:9 widescreen, 4:3 presentation, 1:1 square, 9:16 mobile story, and 21:9 cinematic panoramic.
- **AI Prompt Enhancer**: Server-side expansion of prompt directives for optimal lighting, realistic reflections, and scene atmosphere.
- **Render Gallery & Inspector**: Fullscreen modal with up to 300% zoom inspection, prompt copying, and one-click image downloads.

### 5. 📋 Certified Factory Technical Build Sheet
- Detailed engineering specifications covering frame tubing (4" × 2" steel box tube), 16" on-center wall/floor studs, dual 3,500 lb Dexter E-Z Lube axles, 4-wheel electric brakes, and 7-way RV Bargman wiring.
- Printable technical specification sticker layout.

---

## 🛠️ Technology Stack

- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS v4, Lucide React, Motion
- **Backend / API**: Node.js, Express, `tsx`, `esbuild`
- **AI Integration**: `@google/genai` (Gemini API with server-side proxying)
- **Styling Archetype**: Industrial High-Density Slate & High-Visibility Orange

---

## 📁 Project Structure

```
├── .env.example              # Environment variables template
├── package.json              # Dependencies and build scripts
├── metadata.json             # App metadata & capabilities
├── server.ts                 # Full-stack Express server + Gemini AI endpoints
├── tsconfig.json             # TypeScript configuration
├── vite.config.ts            # Vite configuration with Tailwind CSS v4
├── src/
│   ├── main.tsx              # Application client entry point
│   ├── App.tsx               # Main dashboard & active tab state
│   ├── index.css             # Tailwind CSS entry point
│   ├── types.ts              # Global TypeScript interfaces & configurations
│   ├── data/
│   │   └── trailerPresets.ts # Color palettes, trim specs, and mission builds
│   └── components/
│       ├── Header.tsx                 # Industrial title bar & quick stats
│       ├── InteractiveTrailerViewer.tsx# 3D isometric SVG canvas with LEDs & ramp
│       ├── TrailerConfigurator.tsx     # Exterior, interior, and lighting options
│       ├── CargoPlanner.tsx           # 2D cargo deck, weight & sway calculator
│       ├── ImageGenStudio.tsx         # Gemini 3 Pro 1K/2K/4K AI image generator
│       ├── TechSpecsSheet.tsx         # Technical build sheet & printable specs
│       └── ImageModal.tsx             # Fullscreen render inspection modal
```

---

## ⚙️ Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or bun

### 1. Installation
Clone the repository and install dependencies:
```bash
git clone <repository-url>
cd <repository-directory>
npm install
```

### 2. Environment Variables
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```
Configure your Gemini API key:
```env
GEMINI_API_KEY=your_gemini_api_key_here
```

### 3. Development Server
Start the development server with live reload:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Production Build
Build client and server bundles:
```bash
npm run build
```
Start the production server:
```bash
npm start
```

---

## 📜 Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Runs the server in development mode using `tsx` on port 3000 |
| `npm run build` | Compiles client assets (`vite build`) and bundles `server.ts` to `dist/server.cjs` |
| `npm run start` | Runs the production CommonJS server |
| `npm run lint` | Runs TypeScript type checking (`tsc --noEmit`) |
| `npm run clean` | Cleans up the `dist/` build folder |

---

## 🔒 Security & Architecture
All third-party AI requests and secret API keys (`GEMINI_API_KEY`) are kept strictly server-side inside `/api/*` Express endpoints to ensure credentials are never exposed to the client browser.

---

## 📄 License
MIT License.
