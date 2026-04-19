# ReliefMap

**Humanitarian emergency coordination platform for the Democratic Republic of Congo.**

ReliefMap is a real-time web dashboard that connects community members, resource providers, and response coordinators during active displacement crises. It aggregates verified relief sites — shelters, food distribution points, medical clinics, water stations, power/charging locations, and transport corridors — onto a single operational map.

Built as a functional prototype demonstrating how digital tools can reduce friction in humanitarian response.

---

## Features

| Area | What it does |
|---|---|
| **Operational map** | Google Maps with dark theme, custom emoji markers per resource category, auto-pan on selection, `fitBounds` on filter change |
| **Resource sidebar** | Proximity-sorted list with occupancy bars, status indicators, and full detail panel (services, contact, directions) |
| **Emergency banner** | Dismissible OCHA-style alert strip with affected area tags and emergency hotlines |
| **Filter chips** | Per-category filtering (Shelter, Restaurants, Medical, Water, Power, Transport) with live resource counts |
| **Search** | Full-text search across name, city, address, and services |
| **Role-based onboarding** | Three distinct post-registration flows with dedicated map states |
| **Community Member** | Redirects to map with welcome banner and nearest verified resources |
| **Resource Provider** | Redirects to Provider Hub — set operating status, list resources, update capacity |
| **Response Coordinator** | Redirects to Operations Center — incoming needs feed, active providers, incident snapshot |
| **Responsive layout** | Desktop: map + sidebar. Mobile: full-screen map with slide-up resource drawer |

---

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | [Next.js 16](https://nextjs.org) — App Router, TypeScript |
| Styling | [Tailwind CSS v4](https://tailwindcss.com) |
| Map | [Google Maps JS API](https://developers.google.com/maps) via [`@vis.gl/react-google-maps`](https://visgl.github.io/react-google-maps/) |
| Icons | [Lucide React](https://lucide.dev) |
| Utilities | [clsx](https://github.com/lukeed/clsx) |

---

## Project Structure

```
src/
├── app/
│   ├── layout.tsx                   # Root layout — emergency banner + navbar
│   ├── page.tsx                     # Main map dashboard (role-aware via query param)
│   ├── globals.css
│   └── join/
│       ├── page.tsx                 # Role selection hub
│       ├── citizen/page.tsx         # Community Member registration
│       ├── business/page.tsx        # Resource Provider registration
│       └── organization/page.tsx    # Response Coordinator registration
│
├── components/
│   ├── dashboard/
│   │   ├── EmergencyBanner.tsx      # Dismissible alert strip
│   │   ├── Navbar.tsx               # Responsive navigation
│   │   ├── SearchBar.tsx            # Full-text search input
│   │   ├── FilterChips.tsx          # Category filter pills
│   │   ├── ResourceCard.tsx         # Sidebar list item card
│   │   ├── ResourcePanel.tsx        # Resource detail panel
│   │   └── RolePanels.tsx           # Community / Provider / Coordinator sidebar states
│   ├── map/
│   │   └── MapContainer.tsx         # Google Maps wrapper + AdvancedMarkers
│   └── ui/
│       ├── Badge.tsx
│       ├── Button.tsx
│       ├── FormField.tsx            # Label, Input, Select, Textarea, Checkbox
│       └── OnboardingShell.tsx      # Shared form page wrapper
│
└── lib/
    └── mock-data.ts                 # Resource types, mock data, category config
```

---

## Setup

### Prerequisites

- Node.js 18+
- A [Google Maps API key](https://console.cloud.google.com/) with the **Maps JavaScript API** enabled

### Installation

```bash
git clone https://github.com/<your-username>/relief-map.git
cd relief-map
npm install
```

### Environment

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_key_here
```

> `.env.local` is listed in `.gitignore` and will never be committed.

If no key is provided, the map renders a graceful fallback message and all other features remain functional.

### Run

```bash
npm run dev      # Development server → http://localhost:3000
npm run build    # Production build
npm run start    # Serve production build
npm run lint     # ESLint
```

---

## Role-Based Flows

After form submission, users are redirected to the map with a `role` query parameter that activates a context-specific sidebar:

| Role | Redirect | Sidebar state |
|---|---|---|
| Community Member | `/?role=community` | Resource list + green welcome banner with nearest shelter |
| Resource Provider | `/?role=provider` | Provider Hub — operating status toggle, first-action checklist |
| Response Coordinator | `/?role=coordinator` | Operations Center — needs feed, provider monitor, quick actions |

Dismissing any role panel calls `router.replace('/')` to return to the standard resource list.

---

## Mock Data

All data lives in `src/lib/mock-data.ts`. Eight resources across six categories are placed across Kinshasa East communes (Kimbanseke, Masina, Ndjili, Lemba, Bumbu, Matete). To connect a real backend, replace the `RESOURCES` array and `EMERGENCY_ALERT` with API calls — the component interfaces are unchanged.

---

## Extending the Prototype

- **Live data** — replace `RESOURCES` with a fetched API or Supabase real-time subscription
- **Clustering** — add `@vis.gl/react-google-maps` `MarkerClusterer` for high-density deployments
- **Auth** — add NextAuth.js; gate Provider and Coordinator routes behind role-checked sessions
- **Offline** — add a service worker for low-connectivity field use cases
- **Reporting** — add an incident reporting form that feeds the Coordinator's needs dashboard

---

## License

[MIT](./LICENSE) © 2026
