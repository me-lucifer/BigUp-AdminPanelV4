# BigUp Admin Panel V4

Web admin panel for the **BigUp** platform — a psychometric testing + two-sided job marketplace targeting West African francophone markets.

This is the **third user surface** of BigUp (the other two being the Talent and Recruiter mobile apps, built in Flutter). Admins use this panel to moderate users, manage the question bank, oversee the marketplace, and monitor platform health.

> **Status:** UI-only prototype. All data is mocked locally — no real backend yet. The codebase is intentionally structured so a developer can swap mock data for real API calls in a single folder (`src/hooks/`).

---

## Tech Stack

| Layer | Tech |
|---|---|
| Framework | React 19 |
| Build tool | Vite |
| Styling | Tailwind CSS v3 (with theme-aware CSS variables) |
| Routing | React Router v7 |
| State | Zustand (auth + locale + theme) |
| Charts | Recharts |
| i18n | react-i18next (FR default, EN toggle) |
| Icons | Lucide React |

---

## Getting Started

```bash
git clone https://github.com/me-lucifer/BigUp-AdminPanelV4.git
cd BigUp-AdminPanelV4
npm install
npm run dev
```

Open http://localhost:5173. On the login screen, click any of the three demo role tiles — **Super Admin**, **Admin**, or **Moderator** — to enter the panel.

There is **no real authentication**; the role tiles set a mock user in the Zustand auth store and route to `/admin/dashboard`.

---

## Folder Structure

```
src/
├── components/
│   ├── ui/             Design system primitives (Button, Card, Badge, KpiCard, …)
│   ├── layout/         Sidebar, TopBar, Shell, PriorityStrip
│   └── charts/         Recharts wrappers (RadarSkillChart)
├── pages/              One file per route (Dashboard, Users, Mcq, …)
├── data/               Seeded mock data — the only place that contains "fake" rows
├── hooks/              The handoff seam — useUsers(), useMcqs(), etc.
├── store/              Zustand stores (auth, locale, theme)
├── i18n/               FR + EN translation JSON files
├── lib/                Helpers (cn, format, roles)
├── App.jsx             Theme application + RouterProvider
├── main.jsx            React entry
└── router.jsx          Route definitions
```

---

## Theme & Locale

- **Theme switcher** in the top bar (sun/moon icon): **Dark Admin** (default, crypto-dashboard aesthetic) ↔ **Mobile Light** (mirrors the Flutter app palette). Choice persists in localStorage.
- **Locale toggle** (Globe + EN/FR): switches all UI labels between French and English. FR is default. Choice persists in localStorage.

Both themes share the brand purple `#6C3CE0`, gold `#F59E0B` accent, and status colors. The sidebar always uses brand-dark `#1A0A3E` to keep brand identity consistent across themes.

---

## Roles

Three roles are simulated via the demo login tiles:

| Role | What they see |
|---|---|
| `super_admin` | Full sidebar + delete actions + Settings + Admin Users |
| `admin` | Operations focus — no system config, no delete on users/jobs |
| `moderator` | Content review focus — sidebar pruned to moderation tasks |

The role-permission matrix lives in `src/lib/roles.js` (single function, hardcoded matrix).

---

## Handoff to a Real Backend

The most important file in the repo: **`src/hooks/useData.js`**.

Every page reads its data through hooks like `useUsers()`, `useMcqs()`, `useTransactions()`. Today they return mock data synchronously from `src/data/`. To wire a real API, replace each hook with a `useQuery` call (TanStack Query, SWR, or plain fetch). The shape returned (`{ data, loading, error }`) stays identical, so **no page component needs to change**.

```js
// hooks/useUsers.js — current (mock)
import { users } from '../data/users.js';
export const useUsers = () => ({ data: users, loading: false, error: null });

// hooks/useUsers.js — after backend handoff
import { useQuery } from '@tanstack/react-query';
import { api } from '../lib/api';
export const useUsers = () =>
  useQuery({ queryKey: ['users'], queryFn: () => api.get('/users') });
```

That's the entire handoff. One file per domain, same interface.

---

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start Vite dev server with HMR |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | ESLint over `src/` |

---

## Related Repositories

- [me-lucifer/BigUp](https://github.com/me-lucifer/BigUp) — the BigUp V3 Flutter monorepo (Talent + Recruiter mobile apps + shared design system)

---

## License

Private prototype. All rights reserved.
