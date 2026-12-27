# Portfolio Case-Study Playbook — deploying a new VPS demo into the career portfolio

**How to invoke this playbook:** tell the agent *"apply `gazi-portfolio/docs/PORTFOLIO_CASE_STUDY_PLAYBOOK.md` to `<project>`"*.
This file is the complete, self-contained instruction set for the task. Nothing else needs to be explained.

---

## 0. Binding rules — read these first

1. **Personal VPS + career portfolio only.** Everything in this playbook targets the personal VPS copies of
   projects (published on `*.ciphercall.dev` through the fleet) and the portfolio apps
   (`gazi-portfolio`, `gazi-portfolio-app`).
2. **Never touch the official / production copies.** They are read-only context. Known official copies:
   - HRM: `pphl_erp-official`, `PeoplesHRM_FontEnd-official`, `hrm_deployment-official`,
     `hrm_frontend_deployment-official`, `hrm-pg-official`
   - SCM: `Backend_Supply_Chain_Management`, `FontEnd_PeoplesSupplyChain`, `scm_deployment`
   - Sales / Accounts: `pphl_account-laravel`, `pphl-accounts-client`, `sales-deploy`
   - Attendance / ZKTeco: `zkteco-Automation-management-PPHL`, `zkteco-adms-api`, `zkteco_deployment`,
     `zkteco-local`
   - Transport: `PeoplesTransportLaravel`, `pphlTransportReact`
   - Production domains (`*.pphl.online`, `peoplesitsolution.com`, `peoplespoultry.com`) must never appear
     in a VPS copy, and `ciphercall.dev` must never appear in an official copy.
   - Guard: `powershell -ExecutionPolicy Bypass -File scripts\check-copy-domains.ps1`.
   - Rule source: `docs/PROJECT_COPIES.md`. Copy-type suffixes: `-official` (office/production) vs `-vps`
     (personal VPS demo). VPS raw copies: `hrm-vps/`, `scm/`, `sales/`, `attendance/` (+ `deploy/` in each).
3. **A personal VPS copy must exist first.** The paired products `scm`, `sales`, `hrm`, `transport`,
   `attendance / zkteco automation` each need an official copy **and** a personal VPS copy. If a VPS copy is
   missing, create it first (§8) — do not improve an official copy as a shortcut.
4. **Only VPS-deployed projects are touched.** If the project is not deployed on the fleet (disabled demo,
   showcase page, anything without a fleet registry entry), do **not** touch its source, credentials or
   case study. The portfolio renders the red *Request a demo* notice for it automatically
   (`demoAccess = ON_REQUEST`, the default).
5. **Factual discipline.** Case-study claims must come from the project's own source code, README, docs, or
   the existing seed. No invented metrics, clients, or dates.
6. **Public credentials are demo-only.** Create/reset dedicated demo accounts (never a real owner/admin
   account). Only `demo`-tier apps and the two approved live demos (`dropshipbd`, `ai-invoice`) publish
   credentials. Never publish credentials for `studio-web`, `gazi-portfolio`, or `gazi-portfolio-app`.
7. **Never lower versions.** `gazi-portfolio-app/pubspec.yaml` version/build numbers are append-only
   (OTA build numbers must strictly increase). Never commit `.env`, secrets, or tokens.

---

## 1. Where everything lives

| Thing | Path / value |
| --- | --- |
| Portfolio web (Next.js 16 + Prisma 7 → Postgres) | `gazi-portfolio/` · live: `https://gazi.ciphercall.dev` |
| Portfolio mobile (Flutter, offline-first) | `gazi-portfolio-app/` |
| Fleet engine + registry | `on-demand-gatekeeper/` · `config/projects/<fleet-slug>.json` |
| Fleet runbook | `docs/FLEET_HOSTING.md`, `on-demand-gatekeeper/docs/FLEET.md`, `VPS_DEPLOYMENT.md` |
| VPS | `root@169.58.90.13`, fleet gateway `http://127.0.0.1:8010`, admin token `/opt/fleet/secrets/admin-token` |
| VPS shared DBs | `fleet-mysql` (3306), `fleet-postgres` (5432), `fleet-postgres17` (5432), `fleet-mongo` (27017) |
| Portfolio schema / seed / admin | `gazi-portfolio/prisma/schema.prisma`, `prisma/seed.ts`, `src/data/cv-seed.ts` |
| Admin panel | `/admin/projects/<id>` → `src/components/admin/forms/project-form.tsx` |
| Public detail page + demo UI | `src/app/(public)/projects/[slug]/page.tsx`, `src/components/site/ProjectDemoAccess.tsx` |
| API contract (mobile reads this) | `src/lib/queries.ts` `ProjectDto` → `/api/v1/projects`, `/api/v1/projects/[slug]` |
| Footer APK links (web) | `src/data/app-links-seed.ts` + `AppLink` rows in the DB |
| OTA publisher | `rocket launcher/` (`apps/gazi-portfolio/publish-prod.cmd`, `ota/gazi-portfolio/manifest.json`) |
| Local portfolio stack | `portfolio-deploy.ps1 -Action up -Build / migrate / seed / verify` |

Fleet API cheat-sheet (all need header `X-Admin-Token: $(cat /opt/fleet/secrets/admin-token)`):
`POST /_fleet/projects/<slug>/deploy | redeploy | teardown | reset-db`, `GET /_fleet/status`,
`GET /_fleet/registry`, `POST /_fleet/reload`, `GET /_fleet/projects/<slug>/logs?tail=200`.
A wake/teardown cycle: `deploy` → poll `/_fleet/status` until `state: ready` → verify → `teardown`.
If a project is missing from `/_fleet/registry` although its JSON exists, check the gatekeeper log for
`cannot parse <slug>.json` (a UTF-8 BOM breaks `JSON.parse` — strip the BOM and `POST /_fleet/reload`).

---

## 2. Step 1 — Confirm the project is deployed & functional on the VPS

1. **Registry entry** exists: `on-demand-gatekeeper/config/projects/<fleet-slug>.json` (tier `demo` or `live`,
   `enabled: true`, hostname `https://<fleet-slug>.ciphercall.dev`). No BOM at the start of the file.
2. **Fleet says so**: reload the registry if you edited config (`POST /_fleet/reload`), then deploy/wake the
   project and wait for `state: ready`. Check `database.migrate` / `seed` / `seedMode` in the registry entry.
3. **App answers**: public URL (or the upstream port from `routes[].upstreamPort`) returns 200, and the app's
   login/health endpoint works.
4. **If any of the above fails** → the project counts as *not deployed* for the portfolio: set
   `demoAccess: "ON_REQUEST"`, no credentials, no source/case-study work. Report what failed.
5. Finish verification with `teardown` so the demo slot is released (on-demand fleet is 2 h idle by default).

---

## 3. Step 2 — Demo super-admin credentials (VPS demo copies only)

The portfolio publishes this for each deployed demo: `demoRole` (e.g. `Super Admin`), `demoEmail`,
`demoPassword`, optional `demoNote`. `demoEmail` is shown as "Email"; if the app signs in with a username
(e.g. FishMeAqua), put the username there and explain in `demoNote`.

**A. Use a working super-admin account when the VPS copy already has one.** Find it in the repo docs/seeder
or the DB. Known accounts (as of 2026-12-26):

| Fleet slug | Public URL | demoEmail (login) | demoPassword | Role | Notes |
| --- | --- | --- | --- | --- | --- |
| `hrm` | https://hrm.ciphercall.dev | `superadmin@gmail.com` | `Demo@12345` | Super Admin | `isSuperAdmin=1`; login API `POST /api/v1/a/login` |
| `scm` | https://scm.ciphercall.dev | `admin@demo.local` | `password` | Super Admin | login `POST /api/v2/a/login` |
| `sales` | https://sales.ciphercall.dev | `superadmin@gmail.com` | `Demo@12345` | Super Admin | `isSuperAdmin=1`; password reset 2026-12-26; login `POST /api/v2/a/login` |
| `attendance` | https://attendance.ciphercall.dev | `superadmin@gmail.com` | `ts@87654321` | Super Admin | login `POST /api/v1/login` |
| `hms-hospital` | https://hms-hospital.ciphercall.dev | `demo@hms.local` | (secret `/opt/fleet/secrets/hms-hospital_admin`) | Super Admin (role 1) | registry JSON had a UTF-8 BOM — fixed 2026-12-26 |
| `fishmeaqua` | https://fishmeaqua.ciphercall.dev | `superadmin` (username) | `Demo@12345` | Super Admin | admin login `/login/admin`; created 2026-12-26; Spatie role `Super Admin` (id 3, guard `admin`) linked in `model_has_roles` with `model_type='App\Admin'` |
| `scada-ems` | https://scada-ems.ciphercall.dev | `admin@scadacontrol.local` | `Admin123!` | System Super Admin | role select on login (no OTP email set) |
| `hvac-bms` | https://hvac-bms.ciphercall.dev | `admin@bms.local` | `Admin123!` | superadmin | Mongo users collection |
| `weighhub` | https://weighhub.ciphercall.dev | `admin@demo.local` | `Demo@12345` | Demo Admin | seeded by `DemoDataSeeder` |
| `khamari` | https://khamari.ciphercall.dev | `owner@example.test` | `Demo@12345` | Owner | `DEMO_OWNER_PASSWORD` |
| `transport` | https://transport.ciphercall.dev | `demo.admin@transport.local` | `Demo@12345` | Super Admin | VPS copy created 2026-12-26 (`ciphercall/transport`); seeded by `DemoAdminSeeder`; login `POST /api/v2/a/login` |
| `dropshipbd` | https://dropship.ciphercall.dev | `admin@dropship.test` | `admin12345` | Super Admin | admin at `/admin/` |
| `ai-invoice` | https://invoice.ciphercall.dev | `admin@demo.local` | `password` | Admin | API + frontend |
| `dxg-agency` | https://dxg-agency.ciphercall.dev | — | — | — | static marketing site, no login: deploy + case study, but no credential card (see below) |
| `swop` | https://swop.ciphercall.dev | — | — | — | Privy-gated login, third-party keys blank → no usable demo login → `ON_REQUEST` |

**B. Reset an unknown password (Laravel-style bcrypt).** Generate a hash inside the app container and write
it with SQL (no tinker needed):

```bash
cid=$(docker ps -q --filter "label=com.docker.compose.project=<proj>" --filter "label=com.docker.compose.service=<svc>")
hash=$(docker exec $cid php -r 'echo password_hash("Demo@12345", PASSWORD_BCRYPT);')
# MySQL:
MYSQL_PWD=$(cat /opt/fleet/secrets/mysql_root) docker exec -e MYSQL_PWD fleet-mysql mysql -uroot -e "UPDATE <db>.users SET password='$hash' WHERE email='<email>';"
# Postgres:
docker exec fleet-postgres psql -U postgres -d <db> -c "UPDATE users SET password='$hash' WHERE email='<email>';"
```

Remember Postgres camelCase columns need double quotes (`"isSuperAdmin"`). A Laravel JWT login validates the
password (some apps require `min:8`).

**C. Create an account when none exists (Laravel admin guards).** E.g. FishMeAqua: insert into `admins`
(`name,username,email,email_verified,role,password,created_at,updated_at`, password = bcrypt), then link the
Spatie role: `INSERT IGNORE INTO model_has_roles (role_id,model_type,model_id) VALUES (3,'App\\Admin',<id>)`
(`model_type` stores `App\Admin`). Reuse the app's existing seeders where they exist (extend them so
`reset-db` / re-deploy restores the demo admin).

**D. Verify** the credential over the real login path (HTTP login call or a browser check) and confirm the
account has full / super-admin rights. Never publish an unverified credential.

**E. No login surface at all** (static marketing site, key-gated web3 login, e.g. `dxg-agency`, `swop`): the
credential card only renders when both email and password are present, so keep `demoAccess: "ON_REQUEST"`
and let the red request-a-demo notice show. The app is still live on the VPS and its `liveUrl` works. Note
the reason in the final report.

---

## 4. Step 3 — Portfolio data (`gazi-portfolio`)

`Project` schema fields (already migrated — migration `20261226120000_project_demo_access`):

```
fleetSlug     String?     // gatekeeper registry slug
demoAccess    DemoAccess  // AVAILABLE | ON_REQUEST  (default ON_REQUEST)
demoRole      String?     // label shown in the card, e.g. "Super Admin"
demoEmail     String?
demoPassword  String?
demoNote      String?     // small print under the credentials
liveUrl       String?     // https://<fleet-slug>.ciphercall.dev
repoUrl       String?
```

Where to update:

1. `src/data/cv-seed.ts` → the `SeedProject` entry for the portfolio slug (add the fields above + `liveUrl`).
   If the portfolio has **no entry** for this project yet, add one with: unique `slug` (kebab-case),
   `title`, `summary` (1–2 sentences), `body` (markdown, §5), `role`, `client` (or `null`),
   `year`, `liveUrl`, `repoUrl`, `techStack[]`, `featured`, `source: "fiverr-cv"`, plus the demo fields.
   **Portfolio slug may differ from fleet slug** (legacy seed slugs) — use `fleetSlug` for the mapping;
   never rename an existing portfolio slug (it would break its URL).
2. `prisma/seed.ts` already copies `fleetSlug/demoAccess/demoRole/demoEmail/demoPassword/demoNote` from the
   seed (defaults: `ON_REQUEST` / `null`). Run the seed:
   - local: `powershell -ExecutionPolicy Bypass -File .\portfolio-deploy.ps1 -Action migrate` then `-Action seed`
   - VPS: the fleet runs `npx prisma migrate deploy` during redeploy; run the seed inside the app container
     (`docker compose … exec -T app npx tsx prisma/seed.ts`) because the registry's `seedMode` is `never`.
3. Admin panel: `/admin/projects/<id>` → section **Demo access** exposes the same fields. Editing in the
   panel is fine for one-off fixes; keeping `cv-seed.ts` in sync is what makes it survive a re-seed.
4. The public detail page renders `ProjectDemoAccess` automatically:
   - `AVAILABLE` + email + password → “Live demo access” card with Copy buttons and an Open-live-demo link
     (uses `liveUrl`).
   - anything else → red **Demo on request** notice linking to `/contact` (where every contact channel —
     WhatsApp, Messenger, email, phone, LinkedIn, GitHub, Facebook — is listed).
5. API: `/api/v1/projects` (list) and `/api/v1/projects/[slug]` (detail) include the new fields via
   `ProjectDto` in `src/lib/queries.ts`. The mobile app reads them without a server change.
6. Never put credentials inside the markdown `body` — the UI card owns them.
7. CV curation & attribution: set `cvSelected: true` on the new project when it belongs in the CV's
   Selected Projects section; its `liveUrl` and `demoAccess` feed the CV/ATS portfolio highlight
   and project live links (demo credentials stay on the case-study page, never printed). Add its row
   to `docs/PROJECT_ATTRIBUTION_MATRIX.md` and use the canonical client string. After seeding on the
   VPS, regenerate the PDFs by requesting `/api/cv/designed` and `/api/cv/ats`.
7. CV curation + attribution: set `cvSelected: true` when the project belongs in the Selected Projects
   section both CV PDFs print (up to 8); use the canonical client string
   (`People's Poultry & Hatchery Limited`); add its row to `docs/PROJECT_ATTRIBUTION_MATRIX.md`; and
   after seeding on the VPS regenerate the PDFs by requesting `/api/cv/designed` and `/api/cv/ats`.

---

## 5. Step 4 — Case study content (VPS-deployed projects only)

Read the **VPS copy** source (README, docs, migrations/models, routes, services, tests) and the matching
GitHub repo docs first; use official copies only as read-only reference when the VPS copy derives from them.
Then rewrite `summary` and `body` in `src/data/cv-seed.ts` using this section template (rendered by
`Markdown.tsx`, react-markdown + GFM; h2/h3, lists, tables, blockquotes, inline code all fine):

```
## Overview            — what it is and who it serves
## The challenge       — the real problem it solves
## The solution        — architecture and workflow, grounded in the repo
## Key features        — concrete capability bullets
## Technical highlights — stack, data model, integrations, security/RBAC, performance
## Challenges & how they were solved — engineering decisions worth telling
## Results & impact    — verified outcomes only
## Stack & integrations — matches techStack[]
```

- Length ~400–900 words for a major project; confident, natural wording; consistent voice.
- Only claims backed by source/docs/existing seed. No invented numbers.
- Only projects that are **fully deployed & functional on the VPS** get this rewrite. Anything else stays
  byte-identical.
- Update `docs/PROJECT_PROFILES.md` only if the wording there contradicts the new page.

---

## 6. Step 5 — Mobile propagation + APK/OTA + footer links

Repo `gazi-portfolio-app/` (Flutter). `lib/data/models.dart` `Project` already parses
`fleetSlug/demoAccess/demoRole/demoEmail/demoPassword/demoNote` (defaults `ON_REQUEST` / null);
`lib/screens/project_detail_screen.dart` renders the same demo card / red notice (notice CTA → in-app
`/contact`); `lib/screens/projects_screen.dart` shows a “Live demo” chip for `AVAILABLE`.

1. **Refresh the bundled offline snapshot** after the web (API) is deployed with the new content:
   `node tool/generate_seed.mjs https://gazi.ciphercall.dev` → updates `assets/seed.json`.
2. **Bump the version** in `pubspec.yaml` (e.g. `0.3.7+110` → `0.3.8+111`; both numbers, never lower).
3. **Build APKs**: `flutter build apk --release --split-per-abi` (Flutter SDK: `C:\flutter\bin`), then copy
   `app-arm64-v8a-release.apk` and `app-armeabi-v7a-release.apk` (and x86_64 if produced) into
   `rocket launcher/inbox/gazi-portfolio/`.
4. **Publish OTA** (prod channel): `rocket launcher/apps/gazi-portfolio/publish-prod.cmd`
   (PowerShell wrapper around `scripts/publish-update.ps1 -Channel prod -ConfigFile config/gazi-portfolio.env
   -InboxDir inbox/gazi-portfolio`; uses the GitHub PAT in `config/gazi-portfolio.env`). It uploads the APKs
   to a GitHub Release and writes `ota/gazi-portfolio/manifest.json` (version, code, release notes, sha256,
   per-ABI URLs) — commit/push `rocket launcher` so the raw manifest is public.
   Check: `https://raw.githubusercontent.com/ciphercall/rocket-launcher/main/ota/gazi-portfolio/manifest.json`.
5. **Footer APK links** (both portfolio apps):
   - Web: `gazi-portfolio/src/data/app-links-seed.ts` → `portfolio-android.href` =
     `https://github.com/ciphercall/rocket-launcher/releases/download/v<ver>-build<code>/app-arm64-v8a-release.apk`;
     also update the `AppLink` row in the DB (admin `/admin/app-links` or re-seed). `SiteFooter.tsx` renders
     `getAppLinks()`.
   - Mobile: `lib/screens/settings_screen.dart` → `_latestApkUrl` (settings → Updates → “Download latest APK
     for a new device”).
6. If only content changed (no code), the snapshot refresh + OTA publish still needs a version bump —
   installed apps compare `versionCode` from the manifest.

---

## 7. Step 6 — Verification checklist

1. **Scope guards**: `scripts\check-copy-domains.ps1` passes; `git status` clean in every official-copy repo;
   diffs touch only VPS copies, the portfolio apps, and the playbook; non-deployed project repos untouched.
2. **Portfolio web**: `npm run typecheck`, `npm run lint`, `npm run test`; `portfolio-deploy.ps1 -Action up -Build`,
   `-Action migrate`, `-Action seed`, `-Action verify`; Playwright on `http://localhost:8023`:
   AVAILABLE page shows the credential card (copy works, Open live demo links to `liveUrl`), ON_REQUEST page
   shows the red notice → `/contact`, the detail-page gallery never scrolls the window during autoplay
   (`window.scrollY` stable over ≥3 ticks), `/api/v1/projects/<slug>` includes the new fields.
3. **VPS**: push `gazi-portfolio` → VPS pull / `deploy/vps/deploy-gazi-portfolio.sh` → gatekeeper
   `POST /_fleet/projects/gazi-portfolio/redeploy`; migrations + seed on the VPS DB; verify
   `https://gazi.ciphercall.dev/projects/<slug>` and the API. Log in with the published credentials on the
   live demo URL (wake → login → teardown). Confirm `/_fleet/registry` and `/_fleet/status` healthy.
4. **Mobile**: `flutter analyze`, `flutter test`, `assets/seed.json` contains demo fields, build + publish,
   manifest shows the new version/code with reachable APK URLs, settings link matches the footer link.
5. **Close-out**: run the `docker-stack-finish` skill for `gazi-portfolio`; commit per repo in small batches
   (max 4 files per commit), push after approval; report the credential table + deployed/functional status +
   proof that no official copy changed.

---

## 8. Creating a missing personal VPS copy (e.g. Transport)

When a paired product has no VPS copy yet (`scm`, `sales`, `hrm`, `attendance` exist; `transport` was missing
as of 2026-12-26):

1. **Read-only** source of truth: the official copy (`PeoplesTransportLaravel` + `pphlTransportReact` for
   Transport). Never edit it.
2. Build a generalized personal VPS monorepo (folder suffix `-vps`, e.g. `transport-vps/`; GitHub repo
   `ciphercall/transport`): backend + frontend + deploy/, `*.ciphercall.dev` hostnames only, brand neutral,
   demo env (`DEMO_MODE=true`, outbound integrations off), seeded demo data, a demo super-admin account.
3. Deploy artifacts, same layout as `hrm-vps/` / `scm/` / `sales/` / `attendance/`:
   `deploy/docker-compose.yml`, `deploy/docker-compose.fleet.yml`, `deploy/.env.example`, health endpoint(s),
   migrate + seed commands, `compose.projectName` / `service` / `cwd` in the registry entry.
4. Registry: `on-demand-gatekeeper/config/projects/transport.json` — tier `demo`, `enabled: true`, hostname
   `transport.ciphercall.dev`, a free upstream port (next free in 8100–8199, e.g. 8115), shared DB
   (`database.mode: shared` + engine/name/user), `idleTimeoutMs` 7200000, resources cap, `health.url` +
   `health.readyUrls`.
5. `npm run validate:registry` in `on-demand-gatekeeper`, push the repo, place the checkout on the VPS at
   `/opt/github/transport`, `POST /_fleet/reload`, deploy, verify health + login, teardown.
6. Only then do Steps 1–6 for the portfolio: add the portfolio `SeedProject` entry, demo credentials, case
   study, snapshot, OTA, footer link.
7. Update `docs/PROJECT_COPIES.md` (Transport row) and run the copy-domain guard.

---

## 9. Anti-patterns (do not do these)

- Editing/committing in an `-official` copy, or putting `ciphercall.dev` in one; putting production domains
  in a `-vps` copy.
- Improving a project that is not deployed on the fleet.
- Publishing unverified credentials, reusing a real owner account, or publishing credentials for
  `studio-web` / `gazi-portfolio` / `gazi-portfolio-app`.
- Lowering `pubspec.yaml` version, skipping a migration, or seeding the VPS DB with a different mechanism
  than the seed + container commands above.
- Inventing case-study numbers or features the source does not support.
- Putting credentials in the markdown body (the UI card owns them).
