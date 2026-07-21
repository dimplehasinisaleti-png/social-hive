# Social Hive — Community Feed (Frontend Module)

A React + Vite + Tailwind CSS frontend for a Reddit/Threads-inspired community
platform. Built as the **Frontend – Community Module** of a MERN stack
project, wired up with realistic dummy data so it can be developed, demoed,
and reviewed independently of the backend, then connected to a real API
later.

## Features

- **Community Feed** — post cards with text and/or image, sortable by Hot / New / Top, filterable to your joined communities
- **Create Post** — form with community picker, title, body, image URL, and tags
- **Comments & Replies** — nested threaded comments with a reply composer at any depth
- **Upvote / Downvote** — on posts and comments, with toggle/switch voting logic
- **Community List** — search + category filter, join/leave toggle
- **Individual Community pages** (`k/slug`) — a filtered feed scoped to one community
- **User Profile** — bio, stats, your posts, and your joined communities
- **Responsive Navbar & Sidebar** — off-canvas sidebar on mobile, persistent on desktop
- **Dark / Light mode** — persisted to `localStorage`, respects system preference on first load
- **Smooth animations** — staggered card entrances, vote pop, slide-in mobile menu, hover states
- **Fully responsive** — down to small mobile widths

## Tech stack

- React 18 + Vite
- Tailwind CSS (class-based dark mode)
- React Router v6
- Lucide React icons
- Plain React state + Context (no Redux) — all data is in-memory dummy data, reset on page reload

## Folder structure

```
src/
├── assets/          # logo/static assets
├── components/       # reusable UI building blocks
│   ├── Avatar.jsx
│   ├── CommentThread.jsx
│   ├── CommunityCard.jsx
│   ├── EmptyState.jsx
│   ├── Layout.jsx
│   ├── Navbar.jsx
│   ├── PostCard.jsx
│   ├── SearchBar.jsx
│   ├── Sidebar.jsx
│   ├── Tag.jsx
│   ├── ThemeToggle.jsx
│   └── VoteControl.jsx
├── pages/            # route-level views
│   ├── CommunityPage.jsx
│   ├── Communities.jsx
│   ├── CreatePost.jsx
│   ├── Feed.jsx
│   ├── NotFound.jsx
│   ├── PostDetail.jsx
│   └── Profile.jsx
├── data/             # dummy data (posts, communities, comments, users)
├── hooks/            # useTheme, useLocalStorage, useVotes
├── context/           # AppContext — in-memory app state + actions
├── utils/            # formatTime, cn (classnames)
├── App.jsx           # route definitions
├── main.jsx          # entry point
└── index.css         # Tailwind layers + global styles
```

## Getting started

**Requirements:** Node.js 18+ and npm.

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev

# 3. Open the printed local URL (usually http://localhost:5173)
```

Other scripts:

```bash
npm run build      # production build → dist/
npm run preview    # preview the production build locally
npm run lint        # run ESLint
```

## Connecting to the real backend later

Everything currently reads from `src/data/*.js` and is orchestrated through
`src/context/AppContext.jsx`. To wire this up to the MERN backend:

1. Replace the static imports in `AppContext.jsx` (`initialPosts`,
   `initialCommunities`, `initialComments`) with API calls (e.g. inside a
   `useEffect` that calls `fetch('/api/posts')` on mount).
2. Replace the in-memory mutators (`addPost`, `addComment`, `votePost`,
   `voteComment`, `toggleJoin`) with calls to your REST/GraphQL endpoints,
   keeping the same function signatures so components don't need to change.
3. Swap `currentUser` for the authenticated user from your auth flow (JWT,
   session, etc.) once auth is available.
4. Image URLs are currently plain strings; if you add real uploads, swap the
   "Image URL" field in `CreatePost.jsx` for a file input + upload call.

Because all data flows through `AppContext`, components like `PostCard`,
`CommentThread`, and `CommunityCard` don't need any changes when the data
source changes from dummy arrays to live API responses — they just consume
whatever `useApp()` returns.

## Design notes

- Type pairing: **Fraunces** (display/serif, used for titles) + **Inter**
  (body/UI) + **JetBrains Mono** (timestamps, counts, tags) — loaded via
  Google Fonts in `index.html`.
- Color system lives in `tailwind.config.js`: `signal` (brand/primary),
  `ember` (upvote/warm accent), `tide` (downvote/cool accent), plus `paper`
  and `ink` for light/dark surfaces.
- The vote control and the color-coded comment "thread rail" (see
  `.thread-rail` in `index.css`) are the app's signature visual details.
