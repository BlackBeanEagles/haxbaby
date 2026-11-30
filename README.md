# The Department of Lost Pages

**Every lost page deserves a way home.**

A small, interactive world built for the **Cute** track of haX.baby’s 404 Hackathon. Created by [Hridya Jain · BlackBeanEagles](https://github.com/BlackBeanEagles), starting after kickoff on 29 November 2026.

[Enter the office](https://haxbaby-five.vercel.app/) · [Take a wrong turn](https://haxbaby-five.vercel.app/this-page-does-not-exist) · [Explore the source](https://github.com/BlackBeanEagles/haxbaby)

## You were looking for a page

Maybe the link was old. Maybe a letter wandered out of the address. Whatever happened, the page you wanted is gone.

But someone has left a light on.

At the end of this particular wrong turn is a tiny filing office. There is a cabinet full of misplaced things, some unfinished business, and a ghost who looks very pleased to have company.

> “Oh! A person. I mostly get socks.”
>
> — Pip, archivist of the internet’s misplaced things

Welcome to **The Department of Lost Pages**. Your page might be missing. Your visit still counts.

## Three drawers. A very small adventure

Pip has a few files that need attention. Nothing urgent. The internet can wait.

### 01 · A very important sock

One striped sock has arrived without its other half. Find its match and give a small, ordinary thing a happy ending. Your first stamp goes on the record: **a pair reunited**.

### 02 · A perfectly good someday

Someone left a “someday” behind while waiting for the right moment. It needs sunlight, water, and a little encouragement. Help it grow into a beginning. Another stamp: **a someday grown**.

### 03 · Your missing page

Pip has checked the drawers. The page really isn’t here.

There is a letter for you, though.

> “You are here. That counts.”

Collect all three stamps and the department issues an illustrated visitor receipt for **one (1) found human**. Download it as an SVG, keep it, or start another detour.

<details>
<summary>And the fourth drawer? A small spoiler lives here.</summary>

After all three stamps, a hidden drawer opens. It holds Pip’s own story: before becoming the keeper of lost things, Pip was lost too. Someone left a light on and a note that said “you belong here.” Now Pip keeps that welcome going for whoever arrives next. There is a light you can interact with, too.

</details>

## The office grew around the story

Once there was a place for lost things, it needed a few ways to make each visit feel personal:

- **A case file for your wrong turn.** The URL detective turns a broken address into a repeatable case number, recovered words, and clues. Moon, garden, and music paths have their own little discoveries.
- **A postcard to take away.** Pick Pip’s hat, choose an office, garden, or night scene, and write a message. The browser makes a downloadable SVG postcard; the message stays on your device.
- **A kind word for the next visitor.** Leave a note in the shared guestbook. The keeper reviews each submission before it appears publicly.
- **A welcome in three languages.** English, Hindi, and Spanish cover navigation, stories, and activity instructions. The office remembers your choice; receipt artwork keeps its original English lettering.
- **A light that stays on offline.** Choose to save the office on your device, then return to the activities without a connection. The shared guestbook needs the internet.

Pip also follows your pointer with curious eyes, reacts to a click, and has a few things to say about the filing system. Optional synthesized chimes start switched off.

## Why build a whole world inside a 404?

A broken link interrupts someone who was trying to get somewhere. This project gives that moment a little care: a clear way home, a search box, and a few minutes of curiosity if they want to stay.

The **Home** link and local search are always available. Nobody has to solve a puzzle to leave. Underneath the story, a missing route returns a real **HTTP 404**.

The illustrations are original SVGs, the type uses system fonts, and the sound is generated in the browser. Labelled controls, keyboard navigation, modal focus handling, visible focus indicators, a skip link, reduced-motion support, and a layout tested at 360px make the office easier to explore.

## Open the workshop

Requires **Node.js 22.13 or later**.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. For a production preview, run `npm run build`, then `npm start`.

Built with **React, Vinext, Vite, Cloudflare Workers, and D1**, using the supplied OpenAI Sites starter.

<details>
<summary>Find your way around the codebase</summary>

- `app/` — front desk, archive, about, and the framework 404 entry point.
- `components/office/` — page sections, dialogs, receipt, original SVG art, and activities.
- `hooks/` — optional audio and browser-local progress and personal notes.
- `lib/office/` — stories, translations, routes, progress validation, case files, postcards, and guestbook logic.
- `styles/` — office layout, discovery controls, and motion preferences.
- `tests/` — route, storage, interaction-helper, and moderation regression tests.
- `public/` — favicon, receipt, and offline assets.
- `scripts/`, `worker/`, and connector utilities — build, verification, and Sites hosting integration.

Edit stories and destination links in `lib/office/content.ts`. Each mini activity has its own component in `components/office/activities/`.

</details>

<details>
<summary>Run the checks and verify real 404 responses</summary>

```sh
npm run typecheck
npm test
npm run format:check
npm run build
```

With the production preview running:

```sh
npm run verify:routes -- http://127.0.0.1:8787
```

The route check verifies GET and HEAD document responses. `/`, `/archive`, and `/about` return 200. Unknown routes such as `/ghost` and `/deep/lost/page` render `app/not-found.tsx` with status 404.

Tests cover URL typos, malformed storage, deterministic cases, SVG message escaping, moderation authorization, translated instructions, and offline 404/cache exclusions. Use `npm run format` before committing.

</details>

<details>
<summary>Set up the guestbook and understand stored data</summary>

The hosting manifest binds D1 as `DB`. Sites applies the schema migration in `drizzle/0000_guestbook.sql` during publication. Set the server-side `GUESTBOOK_MODERATOR_ID` runtime secret to the keeper’s platform-authenticated account ID; keep it out of browser code. The local test identity is the literal value `local-reviewer`.

After building, apply the local migration once and start the preview:

```sh
node --import ./scripts/sites-env.mjs ./node_modules/wrangler/bin/wrangler.js d1 execute DB --local --config dist/server/wrangler.json --persist-to .wrangler/state --file drizzle/0000_guestbook.sql
npm start -- --var GUESTBOOK_MODERATOR_ID:local-reviewer
```

In a second terminal:

```sh
node scripts/verify-guestbook.mjs
```

The verification script refuses remote hosts and creates sample notes only in the local database. Review pending submissions at `/guestbook-review` using the keeper’s authenticated account. Anonymous visitors cannot review the queue.

Only approved notes appear publicly. Submissions are limited to three per sender per day using a daily hash; raw IP addresses and account IDs are not stored in guestbook records. Link/contact validation supplements manual review. Guestbook messages stay in their original language.

Personal notes and collection progress stay in the current browser. Postcard messages are limited to 120 characters and XML escaped before SVG export. Storage failures leave the activities usable and show a notice.

Offline saving is explicit. The cache contains the office shell, three known pages, and build assets. Unknown offline navigation returns the cached lost page with status 404. APIs, authentication routes, and the review queue are excluded from caching.

</details>

<details>
<summary>Publish a Vercel address while keeping the existing application backend</summary>

The public entry point is [haxbaby-five.vercel.app](https://haxbaby-five.vercel.app/). Its configuration lives in `deployment/vercel`. The gateway uses Vercel's external routing to serve the existing application, preserving paths, query strings, document status codes, and assets. It retains the Sites backend and its D1 data; this is not a standalone Vercel port.

Set the same random `OFFICE_PROXY_SECRET` in the Vercel project and the Sites backend's server environment. It authenticates the gateway's visitor-address header so guestbook rate limits remain per visitor. Keep the secret out of source control. Guestbook requests retain JSON validation and pending review. The keeper review route opens the original host for platform sign-in.

Vercel uses the checked-in `vercel.json` without a framework build. To deploy this gateway from the CLI, sign in to Vercel and run `vercel deploy deployment/vercel --prod --project haxbaby --scope blackbeaneagles-projects` from the repository root. For a Git integration, import the repository with `deployment/vercel` as the project root. After publishing, run `npm run verify:routes -- https://haxbaby-five.vercel.app` to check the home route and shallow and nested missing routes.

</details>

## The people and tools behind the desk

**Project author:** [Hridya Jain · BlackBeanEagles](https://github.com/BlackBeanEagles).

The story text, SVG artwork, and application styling were created for this project. There are no stock images, third-party font downloads, or recorded audio assets. Frameworks and the supplied Sites starter retain their upstream licences.

**AI disclosure:** OpenAI Codex assisted with concept development, writing, SVG illustration, code, documentation, and verification. This disclosure also belongs in the hackathon submission.

---

_Pip is still looking for the stapler. If you find it, please return it to the front desk._
