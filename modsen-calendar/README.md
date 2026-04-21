# Modsen Calendar

## Quick Start

1. Install Node.js 20+.
2. Install dependencies:
   - `npm install`
3. Create `.env` in project root (same level as `package.json`).
4. Fill Firebase variables (see section below).
5. Start dev server:
   - `npm run dev`
6. Open:
   - [http://localhost:3000](http://localhost:3000)

## Environment Variables

Create `.env` and set:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_APP_ID=your_app_id
```

Important:
- `.env` is not committed (`.gitignore`).
- After changing `.env`, restart `npm run dev`.

## Firebase Setup Checklist

1. Go to Firebase Console.
2. Create project (or use existing).
3. Add Web App to project and copy config values into `.env`.
4. In `Authentication -> Sign-in method`:
   - Enable `Email/Password`.
5. In `Authentication -> Settings`:
   - Add allowed domain for local dev if needed (`localhost`).

If auth shows `Firebase is not configured`, check:
- `.env` exists in root.
- Variable names start with `VITE_`.
- Dev server restarted after env update.

## KudaGo API

Search is implemented via public KudaGo endpoint in:
- `src/api/kudago.ts`

No API key is required for current setup.

## Useful Commands

- `npm run dev` — start app
- `npm run test` — run Jest tests
- `npm run lint` — run ESLint
- `npm run build` — production build

## What To Verify After Launch

1. Register page:
   - Live validation works.
   - Register button enables only when form is valid.
2. Login page:
   - Login works with created user.
   - Incorrect credentials show toast.
3. Calendar:
   - Day/Week switch works.
   - Create/Edit/Delete event works.
   - Drag-and-drop moves event time/date.
   - Favorites section updates.
4. Persistence:
   - Refresh page and confirm events/favorites/user session restore.
5. Search:
   - Type in event title, dropdown shows up to 5 KudaGo results.

## Tech Stack

- React + TypeScript + Vite
- Redux Toolkit
- SCSS modules
- Axios + KudaGo API
- Firebase Auth
- Jest + RTL
- ESLint + Prettier + Husky + Commitlint + Commitizen

## Deploy

Netlify config is ready in `netlify.toml`.
