# Project Plan

**Status**: Approved
**Created**: 2026-12-15
**Mode**: NEW

---

## 1. Project Overview

**Goal**: Build a premium, highly polished, responsive creative portfolio as a frontend-only React application. The site presents a memorable hero, curated project selection, personal introduction, skills/services, testimonials, and contact information without a backend, authentication, database, or unnecessary functionality.

**App Type**: SPA

**API Login**: No

**Mode**: NEW

**Deployment Plan**: Static frontend hosting

---

## 2. Backend - Express

No backend is required. The application is entirely client-side and does not expose API routes or server-side services.

---

## 3. Frontend — Web App

| Component | Technology |
|-----------|-----------|
| **Language** | TypeScript |
| **Framework** | React + Vite |
| **Package Manager** | npm |
| **Component Library** | Fluent UI v9 |
| **Test Runner** | Vitest |
| **Test Command** | npm test |
| **Build Command** | npm run build |

---

## 4. Services Required

| Azure Service | Role in App | Environment Variable | Default Value (Local) | Classification |
|---------------|------------|---------------------|----------------------|----------------|
| None | No Azure service is required | — | — | Not required |

**Data Stores**: No datastore required

---

## 5. Prerequisites

### Run

| Tool | Service(s) | Installed | Version |
|------|------------|-----------|---------|
| Node.js | frontend | ✅ | v24.22.0 |
| npm | frontend | ✅ | 11.19.1 |

### Debug

| Tool | Service(s) | Installed | Version |
|------|------------|-----------|---------|
| Chrome or Edge | frontend | ✅ | Chrome 142 / Edge 142 |
| `ms-vscode.vscode-typescript-next` | frontend | ✅ | 6.0.20260416 |

---

## 6. Design System & UI

**Component Library**: Fluent UI v9

**Style Direction**: Editorial contemporary. Use oversized expressive typography, asymmetrical compositions, generous spacing, refined motion, tactile color accents, and carefully art-directed project imagery. The experience should feel distinctive and premium without decorative effects that compromise readability or performance.

**Typography**: A modern geometric sans-serif for display and a highly readable sans-serif for body text, both loaded efficiently and with suitable system fallbacks.

### Color Palette

| Token | Hex | Usage |
|-------|-----|-------|
| `ink` | `#111111` | Headings, primary text, navigation |
| `paper` | `#F4F1EA` | Main canvas and light surfaces |
| `accent` | `#FF4D2E` | Key highlights, hover states, selected details |
| `lime` | `#C9FF5A` | Secondary accent and small visual markers |
| `muted` | `#67645E` | Supporting copy and metadata |
| `line` | `#CBC6BA` | Dividers and understated borders |

### Pages

| Page | Route | Purpose | Layout |
|------|-------|---------|--------|
| Portfolio Home | `/` | Present the creative identity, selected work, about, services, testimonials, and contact in one polished scrolling experience | fixed header + hero + project grid + editorial sections + footer |
| Project Detail | `/projects/:slug` | Open a focused case-study view for a selected project | header + hero media + overview + process + outcomes + related projects |

### Sample Content

```
Hero — “Je crée des expériences numériques qui restent en mémoire.”
Intro — Designer créatif & développeur frontend
Selected Work — Atelier Noma, Serein Studio, Forme Collective
About — Une pratique centrée sur la narration, la précision visuelle et les détails utiles.
Services — Direction artistique, Design produit, Développement frontend
Testimonials — “Une collaboration exigeante, claire et profondément créative.”
Contact — Parlons de votre prochain projet.
```

---

## 7. Project Structure

```text
.
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── layout/
│   │   │   ├── sections/
│   │   │   └── ui/
│   │   ├── data/
│   │   ├── pages/
│   │   ├── styles/
│   │   └── types/
│   ├── public/
│   └── package.json
├── .azure/
│   ├── requirements.json
│   └── project-plan.md
└── README.md
```

---

## 8. Route Definitions

| # | Method | Path | Description | Request Body | Response Body | Status Codes |
|---|--------|------|-------------|-------------|--------------|-------------|
| 1 | GET | `/` | Render the portfolio landing page | — | Static SPA content | 200 |
| 2 | GET | `/projects/:slug` | Render a project case study | — | Static SPA content | 200, 404 |

No API endpoints are required.

---

## 9. Next Steps

1. Run **azure-project-scaffold** to scaffold the approved frontend-only portfolio.
2. Validate the responsive layouts and accessibility at mobile, tablet, and desktop widths.
3. Run `npm test` and `npm run build`.
4. Review the final portfolio content and replace demonstration copy and images with the owner's real assets when available.
