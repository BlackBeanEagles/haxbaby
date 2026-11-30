# The Department of Lost Pages

A Cute-world entry for haX.baby's 404 Hackathon, built on 29 November 2026 after kickoff.

The internet's misplaced things are filed by Pip, a ghost archivist with a soft spot for lost humans. A missing page becomes a warm filing office: reunite a striped sock, grow a someday, and open a letter from Pip. Stamp all three discoveries to earn an illustrated SVG visitor receipt. Progress and personal notes stay in the current browser. Home and search are always available without playing.

## Run

Requires Node 22.13 or later. Run `npm ci`, then `npm run dev`. Open the local URL printed by Vite. For production: `npm run build`, then `npm start`.

## Routes and HTTP status

- `/` — front desk, HTTP 200.
- `/archive` — lost property stories, HTTP 200.
- `/about` — project and AI disclosure, HTTP 200.
- Any unknown route, including `/ghost` and `/deep/lost/page`, renders `app/not-found.tsx` with HTTP 404. There is no wildcard route or redirect to a fake 404 page.
- `/favicon.svg` — original vector icon, HTTP 200.

Verify the deployed host with both `curl -I https://YOUR_HOST/ghost` and `curl -I https://YOUR_HOST/deep/lost/page`. Both must report 404. Also test GET document responses. An authenticated private preview is not a public submission URL.

## Interaction and accessibility

All three illustrated drawers are labelled buttons. Tab to them, press Enter or Space, and stamp a find. Native modal dialog semantics contain keyboard focus; Escape closes the file. Home does not depend on browsing history. Search covers the three real site routes. A character-distance heuristic suggests a real route from a broken URL. Textareas are capped at 180 characters, rendered as text, and notes remain in localStorage on the current browser. Session-only return greetings do not track visitors across devices.

Pip reacts when clicked, gently floats, and follows the pointer with its eyes. The sound toggle opts into short synthesized chimes; sound starts off. Press / to focus live local search. All interaction starts silent. The site uses system fonts and original inline SVG artwork, with no external image or audio downloads. Focus indicators, visible labels, a skip link, responsive 360px layout, and reduced-motion support are included.

## Stack and credits

React, Vinext, Vite, Cloudflare Workers and the supplied OpenAI Sites starter. Their upstream licences apply. All story text, original SVG art, and application styling were created for this project. No stock imagery, third-party fonts, or audio assets.

AI disclosure: OpenAI Codex assisted with concept development, writing, SVG illustration, code, documentation, and verification. Include this disclosure in the hackathon submission.

## Submission story

World: Cute. Instead of treating 404 as a failure, we built a tiny department that gives lost things a place to belong. Pip cannot recover every missing page, but can always recover the visitor. The filing cabinet hides three small stories; the final drawer issues a found-human receipt. The primary exit and local route search stay outside the discovery so nobody has to solve a puzzle to leave.

Before submitting, make the deployment publicly reachable, publish this source in your own public repository, and use a broken route on that same public host as the demonstration URL. The Sites source repository is managed storage and is not automatically a public GitHub repository.
