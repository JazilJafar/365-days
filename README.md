# 365 days

A minimal wall of 2027 notes, redesigned after inspecting Hack Club Scraps, Swirl and High Seas. White background, black outlines, a community-made Orpheus drawing, a handwritten title, and pastel sticky notes. No external fonts, user images or rich HTML.

## Design and content

The entire visual layout was redesigned after visually inspecting Hack Club Scraps, Swirl and High Seas and their public repositories. See `docs/DESIGN.md` for the source-to-content mapping. The preview uses original example plans, labelled as examples with zero stars; it does not impersonate real members.

## What is implemented

- Hack Club OAuth, requesting only `name slack_id`; state cookie and PKCE; server-side token exchange. No email, birthday, address, verification or YSWS scopes. Tokens are used once to fetch identity and are not persisted.
- Current members, alumni and banned/former members can participate if HCA permits them to sign in. There is deliberately no current Slack membership, age or verification gate. A missing Slack ID does not prevent sign-in. These scopes do not reveal alumni or ban status; the site does not claim to detect them or bypass HCA account restrictions.
- One public text note per HCA identity, 80-character title and 1,600-character body, edit/delete, five paper colours and a completed mark.
- Persistent stars, one per identity per note. Click a note to read its full text, copy its URL or report it.
- Bounded loading (48 notes per request), local search/sorting of loaded notes, and saved stars on the current part of the wall. Load more to search or sort more notes. Deep links fetch an older note directly.
- Owner-only reports view; hide/restore notes. Hidden notes cannot be edited/reposted to evade moderation. Reports never auto-hide notes.
- Signed 7-day HTTP-only sessions, same-origin write checks, parameterized SQL, authenticated write limit of 30/minute/person in Postgres, strict text input validation and database constraints.
- Clearly labelled, read-only synthetic example wall before configuration. No pretend successful sign-in, publishing or stars.

## Run locally

Requires Node 22 or later.

```sh
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. Without credentials the example wall works. `preview.html` is a dependency-free visual companion with sample-note reading, search and sort; it does not publish or authenticate. Its layout uses the application's stylesheet, while interactions are a separate demonstration.

## Connect live data and HCA

1. Create a Neon Postgres project (free plan to start), or add Neon through Vercel's Marketplace. Copy its connection string into `DATABASE_URL` in `.env.local`. All database access stays on the server; never expose this URL with a `NEXT_PUBLIC_` prefix.
2. At https://auth.hackclub.com/developer/apps create an OAuth app called **365 days**. Allow exactly `name` and `slack_id`. Add `http://localhost:3000/api/auth/callback` and the production callback `https://YOUR-DOMAIN/api/auth/callback`.
3. Set `HCA_CLIENT_ID`, `HCA_CLIENT_SECRET`, `APP_URL` (canonical origin, no trailing slash), and `SESSION_SECRET` (at least 32 random characters). Generate the secret with `node -e "console.log(require('node:crypto').randomBytes(48).toString('base64url'))"`. Keep it in the environment only.
4. Run `npm run db:migrate`. The migration is additive and rerunnable, using `db/schema.sql`. It does not seed example notes into your real database.
5. Sign in. For moderation, put your exact HCA identity ID in `ADMIN_IDS`; query `SELECT id,name FROM people` privately in the Neon console to find it. Never use a Slack ID here. The footer then shows **Review reports**.

## Deploy on Vercel Hobby

1. Put this directory in a Git repository and import it into Vercel. Select the Next.js framework and Node 22 or later. If importing the whole surrounding workspace, set Root Directory to `work/365-days`.
2. Set the five required environment variables from `.env.example` for Production. Set `APP_URL` to your stable production URL. Add `ADMIN_IDS` for moderation. HCA must allow the identical callback URL.
3. Run the schema migration against the production database before launch. Deploy with `npm run build` and Vercel's default Next.js output settings.
4. Use separate database/auth configuration for preview deployments, or leave credentials unset to get the example wall. Do not share a live production database with untrusted preview branches. Cookies use Secure in production, so use local development on HTTP.
5. Before inviting people, complete the live checks below. If the domain changes, update both `APP_URL` and the registered HCA callback, then redeploy.

The app uses normal short-lived serverless requests: no WebSockets, uploads, paid storage, cron jobs, email service, or writable local filesystem. A database is still required; Vercel deployments do not provide durable application files. Free hosting is quota-dependent, not unlimited. Keep it a personal, non-commercial community project to fit Vercel Hobby's terms. Monitor Vercel and Neon usage. Public notes are currently loaded per visitor rather than globally cached because star/ownership state is personalized; add shared public-query caching if real traffic warrants it.

The redesign uses system handwriting and interface fonts. There are no external font requests, analytics or marketing pixels. The credited Orpheus illustration loads from the original hackclub/dinosaurs repository; the Hack Club flag loads from assets.hackclub.com. These hosts receive normal image requests.

## Verify

Dependency-free preview checks:

```sh
node scripts/preview.mjs
node scripts/check-source.mjs
node scripts/check-preview.mjs
```

These checks passed for the redesign: eight labelled example notes, zero example stars, search and empty states, note reading, star/sign-in explanation, tab filters, source links, shared hero, community artwork/credits and reference links. The interaction checks use a minimal DOM harness; they do not verify real-browser rendering. Source and configuration checks also passed. Full app checks below remain blocked until dependencies can be installed.

```sh
npm run typecheck
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

The E2E suite assumes an unconfigured local environment so it can test the read-only sample wall. Do not run it against production.

Live acceptance checks (need real HCA credentials and Neon): sign in with two test identities; publish/edit one note per person; verify one cannot delete the other's note; star/unstar and reload; check concurrent duplicate stars still count once; report a note; inspect reports as an admin; hide/restore it; verify direct hidden-note links return 404; delete a note and confirm its stars/reports cascade. Test an alumni account and, with the owner's authorization, an HCA-accessible former/banned Slack member. HCA behavior for restricted accounts cannot be inferred from OAuth scopes.

## Privacy and operations

Public: names and submitted notes, dates, completed state and star totals. Private: identity IDs, optional Slack IDs, individual star relations, reports. Keep public promises free of sensitive information. No age/verification data is fetched. React renders submitted content as plain text, with no HTML/Markdown execution and no automatic linkification.

The browser session clears at sign-out or expires in seven days. Deleting a note removes its stars/reports but retains the identity record and stars that person placed on other notes. If someone requests full account deletion, the database owner can remove their `people` row by exact HCA ID; foreign-key cascades remove associated data. Do not claim self-service account deletion exists. Set a project retention policy and publish a real owner contact before public launch. Add it to the About dialog; no contact has been invented.

The per-user write limit does not replace Vercel's edge protection against unauthenticated traffic. OAuth endpoints use timeouts and generic public errors. No secrets or submitted report text are logged. Use a least-privilege database role restricted to these tables. Monitor reports, restrict `ADMIN_IDS`, and use the hosting providers' account security controls. No automatic year-end locking or future reminders are promised.

## Verification in this build environment

Source files and SQL were reviewed, and a standalone preview was prepared. `node scripts/check-source.mjs` passed: preview JavaScript syntax, JSON configuration, and all local alias imports across 18 app source files. Both build-helper scripts also passed Node's syntax check. These checks do not compile TSX. Dependency installation was attempted but blocked by an OS/network `EACCES` error to registry.npmjs.org. No cached dependencies were available. Consequently, TypeScript, Next.js build, unit tests and browser tests could not run here. The browser's local-file security policy also blocked visual inspection of the standalone preview; its rendering has not been verified. Live OAuth, database operations and deployment have not been tested or performed. Test commands and cases are included for a connected environment. `next`, React and Playwright use `latest` so installation resolves current releases; after successful installation, commit the generated lockfile and verify that resolved combination before deployment.

## References

- https://auth.hackclub.com/docs/oauth-guide
- https://auth.hackclub.com/docs/api
- https://neon.com/docs/serverless/serverless-driver
- https://neon.com/pricing
- https://vercel.com/docs/plans/hobby

