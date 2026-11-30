# The Department of Lost Pages

A Cute-world entry for haX.baby's 404 Hackathon, built on 29 November 2026 after kickoff.

The internet's misplaced things are filed by Pip, a ghost archivist with a soft spot for lost humans. A missing page becomes a warm filing office: reunite a striped sock, grow a someday, and open a letter from Pip. Stamp all three discoveries to earn an illustrated SVG visitor receipt. Progress and personal notes stay in the current browser. Home and search are always available without playing.

## The full detour

- **URL detective:** broken paths create deterministic case numbers, recovered words, and themed clues.
- **Postcard booth:** choose Pip’s hat and scene, write up to 120 characters, and download an SVG generated entirely in the browser. Messages are XML escaped.
- **Fourth drawer:** three collected stamps unlock Pip’s hidden room and an interactive light.
- **Shared guestbook:** D1 stores notes as pending. Only approved notes are returned publicly. The office keeper reviews at /guestbook-review. New submissions are capped at three per sender per day; raw IP addresses and account IDs are not stored. Guestbook messages remain in their original language.
- **Languages:** the selector switches English, Hindi, and Spanish navigation, stories, and activity instructions and remembers the preference on the device. The receipt artwork retains its original English lettering.
- **Offline office:** visitors explicitly save the office, three known pages, and build assets on their device. Network failures at unknown routes return the cached lost page with status 404. APIs, authentication routes, and the review queue are never cached. Guestbook submission needs connectivity.

### Guestbook setup

The hosting manifest binds D1 as DB. The bounded schema-only migration is in drizzle/0000_guestbook.sql; Sites applies it during publication. The GUESTBOOK_MODERATOR_ID runtime secret must match the keeper’s platform-authenticated account ID. Never put that value in browser code. A local test uses the literal value local-reviewer.

Build, then apply the local migration once:

```sh
node --import ./scripts/sites-env.mjs ./node_modules/wrangler/bin/wrangler.js d1 execute DB --local --config dist/server/wrangler.json --persist-to .wrangler/state --file drizzle/0000_guestbook.sql
npm start -- --var GUESTBOOK_MODERATOR_ID:local-reviewer
node scripts/verify-guestbook.mjs
```

The verification script refuses remote hosts and creates sample notes only in the local database. Anonymous visitors cannot review the queue. Pending notes require manual approval; link/contact validation is an additional filter, not a claim of automatic content moderation.

## Development

The project separates the visitor journey from the reusable UI, browser state, and route logic.

- `app/` — home, archive, about, and the framework 404 entry point.
- `components/office/` — page sections, dialog, receipt, original SVG illustrations, and three activities.
- `hooks/` — optional audio and browser-local progress/notes.
- `lib/office/` — shared content, route matching, and saved-progress validation.
- `styles/` — office layout, discovery controls, and motion preferences.
- `tests/` — route matching and malformed-storage regression tests.
- `public/` — original favicon and downloadable visitor receipt.
- `scripts/`, `worker/`, and the remaining connector utilities — the supplied Sites build and hosting integration.

Change stories and destination links in `lib/office/content.ts`. Each mini activity has its own component in `components/office/activities/`.

## Run

Requires Node 22.13 or later. Run `npm ci`, then `npm run dev`. Open the local URL printed by Vite. For production: `npm run build`, then `npm start`.

## Checks

```sh
npm run typecheck
npm test
npm run format:check
npm run build
```

With the production preview running, use `npm run verify:routes -- http://127.0.0.1:8787` to check GET and HEAD document responses. Use `npm run format` before committing. The tests cover URL typos, malformed storage, deterministic cases, XML escaping, moderation authorization, translated instructions, and offline 404/cache exclusions.

## Routes and HTTP status

- `/` — front desk, HTTP 200.
- `/archive` — lost property stories, HTTP 200.
- `/about` — project and AI disclosure, HTTP 200.
- Any unknown route, including `/ghost` and `/deep/lost/page`, renders `app/not-found.tsx` with HTTP 404. There is no wildcard route or redirect to a fake 404 page.
- `/favicon.svg` — original vector icon, HTTP 200.

Verify the deployed host with both `curl -I https://YOUR_HOST/ghost` and `curl -I https://YOUR_HOST/deep/lost/page`. Both must report 404. Also test GET document responses. An authenticated private preview is not a public submission URL.

## Interaction and accessibility

All three illustrated drawers are labelled buttons. Tab to them, press Enter or Space, and stamp a find. Native modal dialog semantics contain keyboard focus; Escape closes the file. Home does not depend on browsing history. Search covers the three real site routes. A character-distance heuristic suggests a real route from a broken URL. Textareas are capped at 180 characters, rendered as text, and notes remain in localStorage on the current browser. Session-only return greetings do not track visitors across devices. The visitor receipt offers “Start another detour” to replay the collection without deleting a personal note. Storage failures leave the activities usable and display a clear notice.

Pip reacts when clicked, gently floats, and follows the pointer with its eyes. The sound toggle opts into short synthesized chimes; sound starts off. Press / to focus live local search. All interaction starts silent. The site uses system fonts and original inline SVG artwork, with no external image or audio downloads. Focus indicators, visible labels, a skip link, responsive 360px layout, and reduced-motion support are included.

## Stack and credits

React, Vinext, Vite, Cloudflare Workers and the supplied OpenAI Sites starter. Their upstream licences apply. All story text, original SVG art, and application styling were created for this project. No stock imagery, third-party fonts, or audio assets.

AI disclosure: OpenAI Codex assisted with concept development, writing, SVG illustration, code, documentation, and verification. Include this disclosure in the hackathon submission.

## Submission story

World: Cute. Instead of treating 404 as a failure, we built a tiny department that gives lost things a place to belong. Pip cannot recover every missing page, but can always recover the visitor. The filing cabinet hides three small stories; the final drawer issues a found-human receipt. The primary exit and local route search stay outside the discovery so nobody has to solve a puzzle to leave.

Before submitting, make the deployment publicly reachable, publish this source in your own public repository, and use a broken route on that same public host as the demonstration URL. The Sites source repository is managed storage and is not automatically a public GitHub repository.
