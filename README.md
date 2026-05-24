# Hintro Dashboard

This is the frontend dashboard for Hintro, built with React and Vite. It connects to a local mock API that I wrote to simulate two different users — one with empty data and one with actual call history and stats.

---

## Getting it running

You'll need two terminals open.

**First, start the mock API:**
```bash
node mock-server.js
```
This starts a lightweight Node server on port 3001. No npm install needed for it, it uses only built-in Node modules.

**Then start the frontend:**
```bash
npm install
npm run dev
```
Should open at `http://localhost:5173`.

The `.env` file already points to localhost:3001 so you don't need to change anything.

---

## The two users

The whole point of the user switcher in the header is to demo both states:

- **User 1** — everything is empty. Stats are all zero, no call history, and the "How It Works" onboarding section shows up instead.
- **User 2** — has random data on every load. Stats, a list of recent calls grouped by date, usage bar filled up, etc.

Just click User 1 / User 2 in the top right to switch. The data reloads automatically.

---

## API

The mock server exposes these endpoints. Every request needs an `x-user-id` header set to either `u1` or `u2`.

| Method | Endpoint | What it returns |
|--------|----------|-----------------|
| GET | `/health` | Just a status check |
| GET | `/api/auth/profile` | Basic user info |
| GET | `/api/auth/dashboard` | User + subscription + KB usage |
| GET | `/api/call-sessions/stats` | Session count, avg duration, AI interactions, last session date |
| GET | `/api/call-sessions?limit=10` | List of call sessions |

---

## Folder structure

```
src/
├── components/
│   ├── Icons.jsx           # All the SVG icons in one place
│   ├── Sidebar.jsx         # Left nav with usage bar and feedback button
│   ├── Header.jsx          # Top bar — title, user switcher, avatar menu
│   ├── StatCard.jsx        # The four metric cards at the top
│   ├── EmptyState.jsx      # Shown when there are no calls
│   ├── HowItWorks.jsx      # 3-step onboarding, only visible for User 1
│   ├── FeedbackDrawer.jsx  # Slide-up panel — pick category, rate, write, submit
│   ├── FeedbackHistory.jsx # Shows everything saved to localStorage
│   └── LogoutModal.jsx     # "Leaving already?" confirmation
├── hooks/
│   └── useDashboard.js     # Fetches dashboard + stats + calls in parallel
├── pages/
│   └── Dashboard.jsx       # Main page
├── services/
│   └── api.js              # All fetch calls, handles the x-user-id header
├── utils/
│   ├── formatters.js       # Duration formatting, relative dates, initials
│   └── feedback.js         # Read/write feedback from localStorage
├── styles/
│   └── globals.css         # CSS variables, reset, fonts
├── App.jsx
└── main.jsx

mock-server.js              # The mock API — single file, no dependencies
```

---

## A few things worth noting

**Duration formatting** — the API returns seconds, the UI shows it as `14m 22sec` or just `2m` or `45sec` depending on the value. Zero shows as `0`.

**Last session** — comes back as an ISO string, displayed as `Today`, `1 day ago`, `3 days ago`, etc.

**Feedback flow** — it's a 3-step drawer. First you pick a category (UI/UX, Performance, Features, etc.), then you rate and optionally write something, then it saves to localStorage and closes. You can view everything you've submitted under Feedback History in the sidebar.

**No hardcoded colors** — everything goes through CSS variables defined in `globals.css`. Makes it easy to theme later.

**Responsive** — the stat grid drops to 2 columns on smaller screens, and the layout adjusts for mobile.
