import type { SeedProject } from "./cv-seed";

/**
 * VPS-deployed portfolio projects.
 *
 * Only projects that are fully deployed and functional on the personal VPS fleet
 * (`*.ciphercall.dev`) are listed here — their case studies are grounded in the
 * VPS-copy source code and docs. Everything else in `cv-seed.ts` is untouched and
 * keeps `demoAccess: "ON_REQUEST"` (the red request-a-demo notice).
 *
 * Credentials are public demo super-admin accounts created in the VPS demo copies
 * only. Never official/production copies.
 */

export type VpsProjectOverride = Partial<Omit<SeedProject, "slug" | "source">>;

export const VPS_PROJECT_OVERRIDES: Record<string, VpsProjectOverride> = {
  "peoples-erp": {
    cvSelected: true,
    fleetSlug: "hrm",
    liveUrl: "https://hrm.ciphercall.dev",
    demoAccess: "AVAILABLE",
    demoRole: "Super Admin",
    demoEmail: "superadmin@gmail.com",
    demoPassword: "Demo@12345",
    demoNote: "Super-admin access on the live HRM demo, seeded with a sanitised HR dataset.",
    summary:
      "A full human-resource management platform — employees, biometric attendance, leave, payroll, recruitment and reporting — delivered as a Laravel API and React SPA and deployed on the VPS as a live demo.",
    body: `## Overview

HRM ERP is an end-to-end human-resource platform for organisations that run on real operational data: headcount, attendance, leave, payroll, recruitment, KPIs and management reporting in one system. It pairs a Laravel API with a React single-page application and ships with its own Docker deployment layer, and it runs live on the VPS at hrm.ciphercall.dev.

## The challenge

People operations were spread across spreadsheets, paper registers and disconnected device exports. Headcount, presence and payroll never agreed with each other, monthly reporting was rebuilt by hand, and biometric attendance from shop-floor terminals had to be reconciled manually against leave and overtime.

## The solution

A single backend of record exposes a JWT-secured REST API consumed by a fast React SPA. Attendance punches from ZKTeco and Hikvision terminals are ingested into the same employee records, reconciled into attendance days, and turned into leave balances, payroll inputs and reports. Role-based access control keeps every department working within its own scope.

## Key features

- Employee master with departments, designations, sectors, facilities and documents
- Biometric attendance ingestion (ZKTeco ADMS and Hikvision PushSDK) with reconciliation
- Leave, payroll, recruitment, KPIs and approval workflows
- Custom RBAC catalogue with role-permission assignment and sector-scoped users
- Reporting and Excel import/export across modules
- React SPA with Redux Toolkit state and a responsive, dashboard-led UI

## Technical highlights

- **API:** Laravel with JWT authentication, spatie/laravel-permission RBAC, queue-backed jobs and REST resources
- **Frontend:** React 18 + Vite 5, Redux Toolkit and Tailwind CSS
- **Data:** MySQL with a large normalised schema and versioned migrations
- **Delivery:** Docker images, nginx gateway, fleet-ready compose files and environment templates

## Challenges & how they were solved

- **SPA and legacy Blade routes shared paths.** The React router owns the modern routes while the API keeps legacy endpoints working — resolved by cleanly mounting the SPA at the front and moving browser traffic onto API routes.
- **Heterogeneous attendance hardware.** ZKTeco and Hikvision devices speak different push protocols; both are normalised into one punch model so downstream leave and payroll logic stays device-agnostic.
- **Safe demo deployment.** Production data was scrubbed (company names, domains and personal fields neutralised) before the VPS demo was seeded, so the live demo is realistic without exposing real records.

## Results & impact

One system of record for headcount, attendance and payroll; biometric punches reconcile automatically against leave; and management reporting that used to be rebuilt by hand is generated from live data. The demo deployment proves the whole stack — API, SPA, database and device ingestion — runs as a portable containerised product.

## Stack & integrations

Laravel, React, PostgreSQL/MySQL, Docker, JWT, spatie/laravel-permission, ZKTeco ADMS, Hikvision PushSDK, Excel (maatwebsite/excel), Vite, Tailwind CSS.`,
  },

  "pphl-supply-chain": {
    cvSelected: true,
    fleetSlug: "scm",
    liveUrl: "https://scm.ciphercall.dev",
    demoAccess: "AVAILABLE",
    demoRole: "Super Admin",
    demoEmail: "admin@demo.local",
    demoPassword: "password",
    demoNote: "Super-admin access to the live procurement-to-payment demo dataset.",
    summary:
      "A procurement-to-payment supply-chain platform covering masters, requisitions, quotations, purchase orders, goods receipt, QC, stock movements, production and ledgers — live on the VPS as a full-stack Laravel and React demo.",
    body: `## Overview

Supply Chain Management (SCM) is a complete procurement-to-payment platform for manufacturing and logistics operations. It runs product and vendor masters, purchase requisitions, quotations and purchase orders through goods receipt, QC and putaway into stock movements, production and finance — and it is deployed on the VPS at scm.ciphercall.dev.

## The challenge

Procurement, stores and finance worked from separate registers. Purchase orders lived in one place, goods receipts in another, and stock balances were only trusted after manual reconciliation. Warranty, quarantine and repair flows were tracked informally, and nobody could answer "what did this order actually cost?" without stitching three spreadsheets together.

## The solution

A modular Laravel service layer models the full procure-to-pay chain as connected records: requisition to quotation to PO, PO to GRN, GRN to QC and putaway, then stock issues, transfers, returns and production consumption. A React SPA gives every role a task-focused workspace, while the print-ready reporting layer turns documents into PDFs and printable stationery on demand.

## Key features

- Product, vendor and category masters with warehouse locations, UOM groups and tax rules
- Purchase requisition, quotation comparison, purchase orders and approvals
- Goods receipt (GRN), QC inspection, putaway and stock ledger
- Transfers, issues, returns, wastage/disposal, warranty and quarantine/repair flows
- Production with bills of material, work orders and output capture
- Cycle counts, reconciliation, payments, ledgers and reporting/print surfaces

## Technical highlights

- **API:** Laravel 12 on PHP 8.3 with PostgreSQL, JWT authentication and a modular service layer
- **Frontend:** React 18 + Vite SPA with a PDF/print layer (react-pdf/renderer and browser printing)
- **Data:** a deeply relational PostgreSQL schema covering the full procurement lifecycle
- **Delivery:** container images, nginx gateway, fleet-ready compose stack and env templates

## Challenges & how they were solved

- **Cross-module consistency.** Stock and cost impact is written through the service layer so a GRN, issue or return always updates one authoritative ledger instead of scattering updates.
- **Printing without heavy dependencies.** Server-side PDF generation relies on headless Chromium, which is not in the slim API image — the app therefore prints from the browser with react-to-print while keeping the document layout identical.
- **Realistic demo data.** The VPS demo runs on a restored, sanitised dataset in its own shared PostgreSQL database, with migrations re-applied on every redeploy.

## Results & impact

Procurement, stores and finance now work from one connected record: every PO, GRN and stock movement is traceable end to end, and reports and documents are produced from live data. The live demo proves the full stack — API, SPA, print layer and database — runs as a portable deployment.

## Stack & integrations

Laravel 12, PHP 8.3, PostgreSQL, React 18, Vite, JWT, react-pdf/renderer, react-to-print, Docker, nginx.`,
  },

  "sales-accounting-erp": {
    fleetSlug: "sales",
    liveUrl: "https://sales.ciphercall.dev",
    demoAccess: "AVAILABLE",
    demoRole: "Super Admin",
    demoEmail: "superadmin@gmail.com",
    demoPassword: "Demo@12345",
    demoNote: "Super-admin access to the live Sales & Accounts demo dataset.",
    summary:
      "A sales and accounting platform — sales operations, ledger and accounts, dealers, employees, reports and an SMS tender module — deployed as a Laravel API and React SPA on the VPS.",
    body: `## Overview

Sales & Accounts is a business platform that brings day-to-day sales operations and the accounting ledgers behind them into one product. It covers sales, ledger and accounts, dealers, employees and reporting, and runs live on the VPS at sales.ciphercall.dev.

## The challenge

Sales teams recorded transactions in one system and finance re-entered them into ledgers in another. Dealer and employee activity was scattered across sheets, and reports arrived late because the underlying figures had to be reconciled by hand before anyone trusted them.

## The solution

A Laravel JSON API owns sales records, ledgers, dealers, employees and reporting, while a React SPA delivers the day-to-day workspace. Both are deployed as one stack behind nginx: the SPA bundle is served statically and /api is proxied to PHP-FPM on the same origin, so the browser never deals with cross-origin calls.

## Key features

- Sales transactions with product, dealer and employee context
- Ledger and accounts modules with account groups, classes and ledgers
- Dealer and employee management with category-scoped access
- Reporting surfaces for sales and accounts
- Egg-tender module with SMS notifications
- Super-admin and role-based access layered on top of user records

## Technical highlights

- **API:** Laravel 10 on PHP 8.3 with PostgreSQL, JWT authentication and a modular controller/service layout
- **Frontend:** React 18 + Vite with Redux Toolkit, Tailwind CSS and PrimeReact components
- **Same-origin deployment:** nginx serves the SPA and proxies /api, so there is one public origin and no CORS friction
- **Delivery:** multi-stage Docker image, fleet compose stack, health endpoint and environment templates

## Challenges & how they were solved

- **One origin, two runtimes.** Serving the SPA and the API through the same nginx gateway keeps session, cookie and CORS behaviour simple and makes the deployment a single public hostname.
- **Legacy schema, modern runtime.** The demo runs on a restored, sanitised PostgreSQL dataset; migrations are applied on deploy and the schema is never rebuilt from scratch.
- **Data scoping by category.** Shared traits scope queries by the user's category unless the account is flagged as an administrator or super administrator, so the same code serves every business unit.

## Results & impact

Sales and finance work from the same records, reports are produced from live data, and roles keep every team inside its own scope. The VPS demo runs the full stack — API, SPA, database and gateway — as a portable containerised product.

## Stack & integrations

Laravel 10, PHP 8.3, PostgreSQL, React 18, Vite, Redux Toolkit, Tailwind CSS, PrimeReact, JWT, Docker, nginx.`,
  },

  "pphl-accounts-erp": {
    fleetSlug: "sales",
    liveUrl: "https://sales.ciphercall.dev",
    demoAccess: "AVAILABLE",
    demoRole: "Super Admin",
    demoEmail: "superadmin@gmail.com",
    demoPassword: "Demo@12345",
    demoNote: "Same live Sales & Accounts demo — backend API and client SPA.",
    summary:
      "The accounts side of the Sales & Accounts platform — a Laravel backend and React client for ledgers, accounts and reporting — sharing the live deployment at sales.ciphercall.dev.",
    body: `## Overview

Accounts ERP is the finance-focused view of the Sales & Accounts product: a Laravel backend paired with a React client that together manage ledgers, accounts, dealers and reporting. It runs live on the VPS at sales.ciphercall.dev, alongside the sales workspace.

## The challenge

Finance tracked ledgers and account groups in spreadsheets while sales data lived elsewhere. Closing a period meant copying figures across files, and account-level reporting was slow because the underlying data was never in one place.

## The solution

A Laravel API models account classes, groups, sub-groups and ledger names with real transaction context, and a React client exposes the ledgers and reports finance works with every day. Both ship as one nginx-fronted stack that serves the client and proxies /api to PHP-FPM on the same origin.

## Key features

- Chart of accounts: classes, groups, sub-groups and ledger names
- Ledger balances and account-level reporting
- Dealer and employee context shared with the sales modules
- Role-based scoping with administrator and super-admin bypass
- PrimeReact-based data tables and filters for dense financial data

## Technical highlights

- **API:** Laravel on PHP 8.3 with PostgreSQL and JWT authentication
- **Frontend:** React 18 + Vite, Redux Toolkit, Tailwind CSS and PrimeReact
- **Deployment:** Docker image, nginx gateway, fleet compose stack; restored and sanitised demo database with migrations on deploy
- **Health probe:** /api/health returns a dependency-aware status for the fleet

## Challenges & how they were solved

- **Shared product surface.** The accounts modules and the sales modules live in one codebase and one deployment; role scoping keeps each team focused on the data it owns.
- **Restored legacy schema.** The demo database comes from a sanitised dump, so the migration strategy applies schema changes in place instead of rebuilding from empty.

## Results & impact

Account ledgers, groups and reports are generated from one live dataset, and finance works from the same records as sales. The deployment proves the backend and client run as a single portable stack.

## Stack & integrations

Laravel, PHP, PostgreSQL, React, Vite, Redux Toolkit, PrimeReact, Tailwind CSS, JWT, Docker, nginx.`,
  },

  "zkteco-attendance": {
    fleetSlug: "attendance",
    liveUrl: "https://attendance.ciphercall.dev",
    demoAccess: "AVAILABLE",
    demoRole: "Super Admin",
    demoEmail: "superadmin@gmail.com",
    demoPassword: "ts@87654321",
    demoNote: "Super-admin access to the live attendance console (seeded demo data).",
    summary:
      "A self-hosted attendance automation platform that ingests punches from ZKTeco ADMS and Hikvision terminals, reconciles them into attendance days and exposes a live console, reporting suite and JSON APIs — deployed on the VPS.",
    body: `## Overview

Attendance Automation is a self-hosted platform for biometric terminals and a mobile workforce. One Laravel monolith ingests punches from ZKTeco ADMS and Hikvision PushSDK devices, reconciles them into attendance days, and serves a Blade + Livewire admin console, a reporting suite and JSON APIs for an Android app and cross-domain integrators. It runs live on the VPS at attendance.ciphercall.dev.

## The challenge

Biometric terminals sat on isolated networks and exported device-specific files. Attendance officers then reconciled those exports against leave, overtime and manual registers by hand. There was no single source of truth for presence, and downstream HR and payroll systems had no reliable API to consume.

## The solution

The application speaks the terminals' native push protocols directly: ZKTeco ADMS is ingested on /iclock/* and Hikvision PushSDK on /iot/*. Punches land in a PostgreSQL model of devices, users, sync states and attendance days, where a reconciliation layer turns raw events into daily attendance and exposes reporting and API surfaces on top.

## Key features

- ZKTeco ADMS (/iclock/*) and Hikvision PushSDK (/iot/*) ingestion endpoints
- Device, user and template registries with change batches and sync state tracking
- Attendance-day reconciliation, reporting suite and manual adjustments
- Blade + Livewire admin console with role-based permissions
- JSON API for an Android app plus a cross-domain integration surface
- Queue-backed processing with Redis cache and sessions

## Technical highlights

- **Runtime:** Laravel 13 monolith on PHP 8.3, PostgreSQL 17, Redis (cache, sessions) and a database queue
- **UI:** Blade templates with Livewire for reactive console screens
- **Device protocols:** ZKTeco ADMS push protocol and Hikvision PushSDK endpoints, with device telemetry stored alongside attendance
- **Delivery:** Docker images for web, api/queue and scheduler, fleet-ready compose stack and environment templates

## Challenges & how they were solved

- **Two device ecosystems, one model.** ZKTeco and Hikvision payloads differ widely; normalising them into shared device-user and attendance records keeps reconciliation logic single-sourced.
- **Cross-domain consumers.** The integration API is intentionally public for trusted HR, SCM and accounts callers while the console and mobile-facing endpoints stay JWT-protected.
- **Durable demo data.** The VPS demo runs on a restored, sanitised PostgreSQL 17 dataset in its own shared database, with the app re-migrated on every fleet redeploy.

## Results & impact

Raw biometric punches become reliable attendance days without manual file handling, and HR and payroll consume the same authoritative records through APIs. The live demo proves the complete device-ingestion pipeline and console run as one portable stack.

## Stack & integrations

Laravel 13, PHP 8.3, PostgreSQL 17, Redis, Livewire, Blade, ZKTeco ADMS, Hikvision PushSDK, JWT, Docker.`,
  },

  "dropship-marketplace": {
    fleetSlug: "dropshipbd",
    liveUrl: "https://dropship.ciphercall.dev",
    demoAccess: "AVAILABLE",
    demoRole: "Super Admin",
    demoEmail: "admin@dropship.test",
    demoPassword: "admin12345",
    demoNote: "Admin console is at /admin/ on the same domain; storefront is the domain root.",
    summary:
      "A multi-supplier e-commerce marketplace — catalog, supplier adapter framework, COD and SSLCommerz payments, orders, offers and reviews — delivered as a Laravel API, Next.js storefront and admin console, and live on the VPS.",
    body: `## Overview

DropshipBD is a multi-supplier e-commerce marketplace for dropship and local-supplier selling. A Laravel API powers the catalog, suppliers, payments, orders and promotions; a Next.js storefront serves shoppers; and an admin console manages catalog, suppliers and orders. The full stack runs live on the VPS at dropship.ciphercall.dev.

## The challenge

Small sellers wanted to sell without holding stock. That means a marketplace where products come from multiple suppliers with different fulfilment and payment rules, where customers can pay cash on delivery or through a gateway, and where the operator can onboard suppliers and curate offers quickly.

## The solution

The backend models products, suppliers and an adapter framework so each supplier type can enforce its own rules — including payment method restrictions per supplier type. Orders flow from cart to checkout with offers and coupons, reviews and geo/shipping data, while payment is handled through COD plus SSLCommerz.

## Key features

- Catalog with products, variants, categories and search
- Supplier onboarding with an adapter framework and per-supplier payment restrictions
- Cart, checkout, orders and order lifecycle management
- Coupons, offers and promotional pricing
- Reviews, ratings and geo/shipping zones
- Separate Next.js storefront and admin console on one hostname

## Technical highlights

- **API:** Laravel with PostgreSQL, JWT authentication and queue workers
- **Storefront and admin:** Next.js applications served by the same nginx gateway (admin at /admin/)
- **Payments:** cash on delivery and SSLCommerz (sandbox credentials in the demo environment)
- **Delivery:** multi-container Docker stack (postgres, api, queue, storefront, web) managed by the fleet

## Challenges & how they were solved

- **Many suppliers, one checkout.** An adapter layer isolates supplier-specific behaviour so checkout, payment restrictions and fulfilment stay consistent regardless of who ships the product.
- **Sandbox-safe live demo.** The deployment runs with SSLCommerz sandbox keys and seeded operator accounts, so the full purchase flow can be demonstrated without touching live payment rails.
- **One hostname, two frontends.** nginx routes shopper traffic to the storefront and admin traffic to the admin app while both share the same API.

## Results & impact

Customers browse, cart and check out across supplier groups in one flow; operators manage catalog, suppliers and orders from the admin console; and the live deployment proves the API, both frontends and the database run together as a portable stack.

## Stack & integrations

Laravel, PostgreSQL, Next.js, React, Node.js, Docker, nginx, SSLCommerz (sandbox), JWT, queue workers.`,
  },

  "ai-invoice-po": {
    cvSelected: true,
    fleetSlug: "ai-invoice",
    liveUrl: "https://invoice.ciphercall.dev",
    demoAccess: "AVAILABLE",
    demoRole: "Admin",
    demoEmail: "admin@demo.local",
    demoPassword: "password",
    demoNote: "Admin role on the live demo; the API is served at invoice-api.ciphercall.dev.",
    summary:
      "An AI-powered invoice and purchase-order matching platform: extracts structured data from supplier invoices, matches them against purchase orders, flags discrepancies and routes exceptions for human approval — live on the VPS.",
    body: `## Overview

AI Invoice & PO Matching removes manual invoice reconciliation from the accounts-payable desk. It reads supplier invoices (PDFs or images), extracts structured line items with an AI model, matches them against purchase orders, flags discrepancies and routes exceptions for human approval — with a dashboard, email digest and workflow orchestration. The stack runs live on the VPS at invoice.ciphercall.dev.

## The challenge

Accountants receive invoices as PDFs and photos in dozens of formats. Keying them into the ERP to compare against purchase orders is slow and error-prone, and genuine mismatches — wrong quantities, prices or taxes — are buried under the repetitive data entry.

## The solution

An AI extraction step turns each invoice into structured JSON. A matching engine compares the extracted lines against purchase orders and classifies discrepancies; anything that needs judgement becomes an approval task for a human, while clean invoices flow straight through. n8n orchestrates the pipeline and an email digest keeps the team informed, with Mailpit catching mail in the demo environment.

## Key features

- Invoice upload and AI-powered structured extraction (PDF and images)
- Purchase-order matching with discrepancy detection
- Exception routing and human approval workflow
- Role-based demo accounts: admin, approver and viewer
- Dashboard with invoice/PO status and an email digest
- Workflow orchestration through n8n

## Technical highlights

- **Backend:** Laravel 12 JSON API on PHP 8.3 with PostgreSQL 16
- **Frontend:** React + Vite in TypeScript
- **AI and automation:** OpenRouter-hosted models for extraction; n8n workflows for orchestration
- **Delivery:** Docker Compose stack — PostgreSQL, backend, frontend, n8n and Mailpit — managed by the VPS fleet

## Challenges & how they were solved

- **Invoices that look nothing alike.** Extraction is delegated to a vision-capable model and normalised into a strict schema before matching, so downstream logic never depends on a supplier's layout.
- **Automation with a human in the loop.** Low-confidence or mismatched lines become approval tasks instead of auto-posting, keeping accounting staff in control of every exception.
- **Local-first email.** The demo runs Mailpit so notification flows can be exercised end to end without sending real email.

## Results & impact

Invoices arrive as data instead of documents; matching runs automatically; and the finance team only reviews the exceptions that need judgement. The live demo shows the full pipeline — extraction, matching, approval and notification — on a single VPS deployment.

## Stack & integrations

Laravel 12, PostgreSQL, React, TypeScript, Vite, OpenRouter (AI extraction), n8n, Mailpit, Docker.`,
  },

  fishmeaqua: {
    fleetSlug: "fishmeaqua",
    liveUrl: "https://fishmeaqua.ciphercall.dev",
    demoAccess: "AVAILABLE",
    demoRole: "Super Admin",
    demoEmail: "superadmin",
    demoPassword: "Demo@12345",
    demoNote: "Admin sign-in is at /login/admin — use the username above (not an email).",
    summary:
      "An aquaculture e-commerce platform — product catalogue, inventory, zones and shipping, campaigns, support tickets and a full admin panel — running live on the VPS as a Laravel application.",
    body: `## Overview

FishMeAqua is an e-commerce platform for aquaculture products. It combines a customer-facing storefront with a complete admin panel for catalogue, inventory, shipping zones, campaigns, support and content management, and runs live on the VPS at fishmeaqua.ciphercall.dev.

## The challenge

Aquaculture sellers need more than a simple shop: perishable stock needs inventories and options, delivery must be priced by zone and region, and marketing campaigns, coupons, FAQs and customer care all need to live alongside the catalogue — without a separate CMS.

## The solution

A Laravel application models the storefront and the back office in one system. The admin panel manages catalogue hierarchy (categories, sub-categories, tags, attributes), product inventory and stock, shipping methods and zones, campaigns and coupons, pages and menus, and support tickets. Access is controlled by an admin guard with role and permission management.

## Key features

- Storefront with categories, attributes, tags, product search and ratings
- Product inventory, additional information and coupon/campaign pricing
- Shipping zones, regions, states and method options
- Campaign and sold-product reporting
- Support tickets with departments and threaded messages
- Content management: pages, blogs, menus, sliders, FAQs and widgets
- Admin panel with roles, permissions and per-admin role assignment

## Technical highlights

- **Application:** Laravel monolith (PHP 8) with Blade views and a compiled asset pipeline
- **Data:** MySQL with a broad commerce schema, seeded from a sanitised import
- **Admin auth:** dedicated admin guard with Spatie roles and a role-permission catalogue
- **Delivery:** container image served by the fleet behind the shared nginx gateway

## Challenges & how they were solved

- **A large legacy commerce schema.** The VPS demo boots from the application's own database import on first provision and then runs on the shared MySQL database, so the schema stays faithful to the product.
- **Admin safety on a public demo.** The demo admin is a dedicated super-admin account created for the deployment, with role links registered through the standard role tables so permission checks pass exactly as they would in production.
- **Feature gating for public use.** Demo mode disables outbound integrations while keeping the full admin panel and storefront browsable.

## Results & impact

Customers can browse, cart and check out with zone-based shipping; the admin team manages catalogue, campaigns, shipping and support from one console; and the live deployment proves the full Laravel application runs as a portable container.

## Stack & integrations

Laravel, PHP, MySQL, Blade, JavaScript, Docker, nginx.`,
  },

  "hms-hospital": {
    cvSelected: true,
    fleetSlug: "hms-hospital",
    liveUrl: "https://hms-hospital.ciphercall.dev",
    demoAccess: "AVAILABLE",
    demoRole: "Super Admin",
    demoEmail: "demo@hms.local",
    demoPassword: "895dfe69092702911db7448b",
    demoNote: "Super Admin account on the HMS demo — seeded demo data only.",
    summary:
      "A hospital management system — staff and role management, hospital groups, branches and stores, documents, attendance and clinical workflows — delivered as a Laravel 12 application and deployed on the VPS.",
    body: `## Overview

The Hospital Management System (HMS) is a Laravel 12 application that runs the administrative and clinical operations of a hospital group: staff accounts and role-based permissions, hospital groups, branches and stores, documents, attendance and linked clinical modules. It is deployed on the VPS as a demo at hms-hospital.ciphercall.dev.

## The challenge

A hospital group has many kinds of users — super admins, doctors, nurses and administrative staff — each needing a different slice of the system. Without a unified platform, staff records, branch data, schedules and patient-facing workflows live in separate tools and access control becomes inconsistent.

## The solution

HMS is a large Laravel monolith with a modular route surface covering admin, staff, clinical and reporting areas. Multi-role user records drive access to branches and stores; permissions are managed through role and permission tables; and queue workers handle background jobs while the web tier stays fast.

## Key features

- Multi-branch hospital group structure with branches, stores and staff
- Role-based users: super admin, doctors, nurses and staff with granular permissions
- Doctor, nurse and staff schedules and duty management
- Document, leave and attendance modules for staff
- Telemedicine room support and integration hooks for AI assistance
- 600+ application routes covering administrative and clinical modules

## Technical highlights

- **Application:** Laravel 12 on PHP 8.3 with a Vite 6 frontend build
- **Data:** MySQL with a legacy-scale schema; the demo database is seeded with demo-only data
- **Infrastructure:** php-fpm app container, nginx web tier, queue worker and health-gated fleet deployment
- **Integrations:** OpenAI and Agora hooks carried by the clinical modules

## Challenges & how they were solved

- **Scale of the route surface.** The application carries a very wide legacy route set; the deployment standardised the runtime (PHP 8.3-FPM behind nginx, database queue) and gates readiness on the login page so the app is only marked ready when PHP, MySQL and sessions all work.
- **Demo-only data and credentials.** The deployment seeds generic demo accounts on first provision and rotates the super-admin password; the app is pinned to demo data and external services are disabled.
- **Pooling a heavy stack.** The queue worker and scheduler are separated from the web container so request handling stays responsive under the fleet's memory caps.

## Results & impact

One system covers staff, branches, stores, permissions and documents with role-appropriate access for every kind of hospital user, and the live demo shows the application's real route surface and data model running in a containerised fleet slot.

## Stack & integrations

Laravel 12, PHP 8.3, MySQL, Vite, Tailwind CSS, Alpine.js, OpenAI, Agora, Docker, nginx, queue workers.`,
  },

  "scada-ems": {
    cvSelected: true,
    fleetSlug: "scada-ems",
    liveUrl: "https://scada-ems.ciphercall.dev",
    demoAccess: "AVAILABLE",
    demoRole: "System Super Admin",
    demoEmail: "admin@scadacontrol.local",
    demoPassword: "Admin123!",
    demoNote: "Select the Super Admin role on the sign-in screen, then enter these credentials.",
    summary:
      "A SCADA-style Energy Management System — role-aware login, topology-driven navigation, live meter pages with gauges and history, report mailing and RBAC — built with Next.js, Prisma and MySQL and deployed on the VPS.",
    body: `## Overview

The EMS Control Center is a browser-based SCADA application for monitoring and managing energy infrastructure. Built on Next.js App Router with Prisma and MySQL, it delivers an operator-grade console: role-aware login, a topology-driven sidebar, DB-backed power and flow meter pages, history charts and automated reporting. It is live on the VPS at scada-ems.ciphercall.dev.

## The challenge

Energy managers and shift engineers need a control-room view that mirrors the physical hierarchy — gateways, control-room infrastructure and groups of meters — while access must be tightly controlled: operators see their meters, engineers configure units, and super admins hold the keys.

## The solution

The application models units, gateways, sensors and readings in Prisma, and derives its navigation from the EMS topology so the sidebar follows the actual plant structure. Role-aware login requires selecting a role before credentials are accepted; a super-admin OTP challenge adds a second step when an OTP email is configured and bypasses it when none is set. Route handlers serve auth, telemetry, meter configuration, report delivery and admin workflows.

## Key features

- Role-aware EMS login with required role selection and optional super-admin OTP challenge
- RBAC for engineers, operators and super admin, including a dedicated units.configure permission
- Topology-driven sidebar built from the EMS architecture
- Power-meter and flow-meter detail pages with analog gauge rows, chart filters and historical grids
- PM5300-style meter pages with current, voltage, power, power-factor, frequency and energy measurements
- Manual report mailing with generated PDF attachments plus automailing rules
- Telemetry ingestion endpoints, gateway connections and an audit/activity log

## Technical highlights

- **Framework:** Next.js App Router with server route handlers
- **Data:** Prisma ORM on MySQL — users, roles, permissions, units, gateways, sensors, sensor readings, settings, sessions, auth challenges, activity logs
- **Auth:** custom role-aware sign-in, session management and OTP challenge flow
- **Reports:** email delivery with PDF attachments and interval automailing rules

## Challenges & how they were solved

- **RBAC that follows the plant.** Permissions are modelled per capability (for example units.configure) and checked inside route handlers, so UI and API agree on what each role can change.
- **Gauges that feel like a control room.** Meter pages render analog gauge rows and historical grids from DB-backed readings, giving operators the glanceable picture they expect from SCADA screens.
- **Realtime hygiene.** Super-admin login can require an emailed OTP; when no OTP email is configured (as on the demo), the challenge is bypassed so the demo remains testable.

## Results & impact

Operators see exactly the meters their role allows, engineers configure units through guarded routes, and reports are delivered automatically on schedule. The live demo shows a production-style EMS console running on the VPS fleet.

## Stack & integrations

Next.js, React, Prisma, MySQL, Tailwind CSS, Framer Motion, PDF generation, Nodemailer, Docker.`,
  },

  "hvac-bms": {
    fleetSlug: "hvac-bms",
    liveUrl: "https://hvac-bms.ciphercall.dev",
    demoAccess: "AVAILABLE",
    demoRole: "Super Admin",
    demoEmail: "admin@bms.local",
    demoPassword: "Admin123!",
    demoNote: "Demo users for engineer and operator roles exist too; the demo runs on seeded telemetry.",
    summary:
      "A MERN-stack HVAC Building Management System with a SCADA-style shell, animated unit schematics, simulated telemetry, reports and a fleet-deployed API — live on the VPS.",
    body: `## Overview

The HVAC BMS Control Center is a MERN building-management system for air-handling units, chillers and cooling towers. It presents a SCADA-style shell with animated unit schematics, simulated demo telemetry, reporting and email delivery, and it runs live on the VPS at hvac-bms.ciphercall.dev.

## The challenge

Building operators need a single console to watch AHUs, chillers and cooling towers, spot abnormal readings and produce reports — without standing up a full industrial historian first. The product had to look and feel like a control room while staying lightweight enough to demo reliably.

## The solution

An Express API backed by MongoDB stores units, readings, activities and settings and streams simulated telemetry so the system behaves like a live plant. A React SPA renders the SCADA shell with animated unit schematics that bounce as readings change, drawing on the API for history, reports and role-aware user management.

## Key features

- Unit registry for AHUs, chillers and cooling towers with animated schematics
- Telemetry readings and latest-readings streams over the API
- Activity log, settings and plant topology
- Reports with PDF generation and email delivery
- Role-based demo users: superadmin, engineer and operator
- JWT-protected API

## Technical highlights

- **Frontend:** React 19 + Vite + Tailwind CSS with CSS-animation-driven motion patterns
- **Backend:** Express 5 with Mongoose and MongoDB
- **Reporting:** pdf-lib for PDFs and Nodemailer for email delivery
- **Deployment:** Docker images for api and web (nginx SPA + /api proxy) behind loopback publishing, fleet-managed

## Challenges & how they were solved

- **A live feel without hardware.** A seed script creates demo users, plant topology and readings, and the API keeps simulated telemetry flowing so schematics animate exactly as they would against real devices.
- **Demo safety.** Brand strings and legacy hostnames were neutralised for the VPS copy, and roles are enforced on the JWT-protected API so each seeded user sees only what its role allows.

## Results & impact

Operators get a familiar control-room picture of the plant with live-looking telemetry and reports, and the deployment proves the MERN stack — Mongo, Express, React and nginx — runs as a single portable fleet demo.

## Stack & integrations

React 19, Vite, Tailwind CSS, Node.js, Express 5, MongoDB (Mongoose), JWT, pdf-lib, Nodemailer, Docker.`,
  },
};

export const VPS_NEW_PROJECTS: SeedProject[] = [
  {
    slug: "weighhub",
    cvSelected: true,
    title: "WeighHub — Weighbridge & Weight-Scale Platform",
    summary:
      "A weighbridge and weight-scale management web application — gross/tare/net weighments, camera-assisted weighing photos, sectors, dealers, stock adjustments and printable slips — live on the VPS.",
    body: `## Overview

WeighHub is a weighbridge and weight-scale management platform. It records vehicle weighing transactions, manages the sectors and dealers around them and produces printable weighment slips and reports. The application runs live on the VPS at weighhub.ciphercall.dev.

## The challenge

Weighbridge operators often keep weight transactions in registers and spreadsheets. Gross, tare and net weights, stock adjustments and dealer records end up in different places, and producing a trustworthy slip or a period report means re-typing numbers by hand.

## The solution

A Laravel web application captures each weighment with gross, tare and net weights — optionally with camera-assisted weighing photos — and ties it to sectors, dealers, products and stock movements. A JWT-backed session login secures the console, and dompdf turns transactions and tables into printable slips and reports.

## Key features

- Weight transaction capture and listing with gross / tare / net
- Camera-assisted weighing photos stored with transactions
- Sector, dealer, product and stock-adjustment modules
- Printable weighment slips and table reports (dompdf)
- Mobile JSON APIs (/api/v1 and /api/v2)
- JWT-backed web session login with a stable demo admin account

## Technical highlights

- **Backend:** Laravel 13 on PHP 8.5 with PostgreSQL
- **Auth:** tymon/jwt-auth for the API and a JWT-backed session login for the web console
- **Media and documents:** intervention/image for photos and dompdf for printable slips and reports
- **Deployment:** php-fpm + nginx containers (app + web), shared PostgreSQL on the fleet network

## Challenges & how they were solved

- **Single-origin console and API.** The web console authenticates through the same JWT layer as the API, so permissions and tokens behave consistently across both surfaces.
- **Demo data that tells a story.** The seed includes an admin account, sectors, dealers and sample weight transactions so the dashboard, slips and reports are meaningful on first visit.
- **Prebuilt assets for a slim image.** Blade views ship with a compiled static asset bundle, avoiding a Node build step inside the production container.

## Results & impact

Weighbridge transactions become structured records with instant printable slips, dealer and sector context lives beside every weighment, and the live deployment demonstrates the whole Laravel stack in a fleet-ready container.

## Stack & integrations

Laravel 13, PHP 8.5, PostgreSQL, tymon/jwt-auth, dompdf, intervention/image, Blade, Docker.`,
    role: "Project Manager",
    client: "People's Poultry & Hatchery Limited",
    year: 2026,
    liveUrl: "https://weighhub.ciphercall.dev",
    repoUrl: "https://github.com/ciphercall/weighhub",
    fleetSlug: "weighhub",
    demoAccess: "AVAILABLE",
    demoRole: "Demo Admin",
    demoEmail: "admin@demo.local",
    demoPassword: "Demo@12345",
    demoNote: "Seeded demo admin with sample sectors, dealers and weight transactions.",
    techStack: ["Laravel", "PHP", "PostgreSQL", "JWT", "Docker"],
    featured: false,
    source: "fiverr-cv",
  },
  {
    slug: "khamari",
    cvSelected: true,
    title: "Khamari — Farm Management Platform",
    summary:
      "A mobile-first farm management web application covering farms, sheds, batches, mortality, stock, purchases, sales, finance, payroll and bird collections — built with Laravel 13, Inertia and React, and live on the VPS.",
    body: `## Overview

Khamari is a mobile-first farm management application for poultry and livestock operations. It keeps farms, sheds, batches and day-to-day farm records — mortality, stock, purchases, sales, finance, payroll and bird collections — in one system, and it runs live on the VPS at khamari.ciphercall.dev.

## The challenge

Farm supervisors work on their feet with a phone in hand, while owners need consolidated numbers across sheds and batches. Paper registers and spreadsheets make daily entries slow, and reconciling feed, stock, mortality and sales across a farm becomes a weekly puzzle.

## The solution

A Laravel 13 backend with Inertia v2 renders React 18 pages directly, giving app-like navigation without a separate API for the web console. A Sanctum-protected mobile API exposes the same domain to phones. Each farm is organised into sheds and batches, and every operational event — mortality, collection, stock movement, purchase, sale, payroll entry — attaches to that structure.

## Key features

- Farms, sheds and batch lifecycle management
- Daily mortality, bird collections and performance records
- Stock, purchases, sales and finance modules
- Payroll and worker records
- Mobile-first Inertia + React interface with Vite-built assets
- Sanctum-protected JSON API for mobile clients

## Technical highlights

- **Backend:** Laravel 13 on PHP 8.5 with PostgreSQL and Sanctum tokens
- **Frontend:** Inertia v2 + React 18 + Vite 6
- **Deployment:** single-container fleet image (Vite build → php-fpm + nginx + supervisord), shared PostgreSQL on the fleet network
- **Demo seeding:** DatabaseSeeder runs in production when DEMO_MODE is enabled, creating the demo owner and a synthetic dataset

## Challenges & how they were solved

- **One image, two runtimes.** The Vite frontend is built at image build time and shipped beside php-fpm and nginx under supervisord, so the whole app is one container the fleet can schedule simply.
- **Sessions and cache on a lean schema.** Sessions use the database driver while the cache store is kept on file, because the schema has no cache table — fixing a login rate-limiter failure on first deployment.
- **Demo-mode seeding.** Seeding is gated behind DEMO_MODE for production, so the public demo always starts with the owner account and synthetic farm records.

## Results & impact

Supervisors enter farm events from a phone-friendly interface, owners see consolidated farm, batch, finance and payroll figures, and the live deployment proves an Inertia + React Laravel application can run as a single fleet container.

## Stack & integrations

Laravel 13, PHP 8.5, PostgreSQL, Inertia v2, React 18, Vite 6, Sanctum, Docker, nginx.`,
    role: "Full-Stack Developer",
    client: "People's Poultry & Hatchery Limited",
    year: 2026,
    liveUrl: "https://khamari.ciphercall.dev",
    repoUrl: "https://github.com/ciphercall/khamari",
    fleetSlug: "khamari",
    demoAccess: "AVAILABLE",
    demoRole: "Owner",
    demoEmail: "owner@example.test",
    demoPassword: "Demo@12345",
    demoNote: "Owner account on a seeded, synthetic farm dataset.",
    techStack: ["Laravel", "PHP", "PostgreSQL", "Inertia", "React", "Vite", "Docker"],
    featured: false,
    source: "fiverr-cv",
  },
  {
    slug: "transport",
    cvSelected: true,
    title: "Transport Management ERP",
    summary:
      "A full transport-operations ERP — fleet register, trip sheets, fuel issues, workshop maintenance, parts stock and GPS dashboards — wired into the group's HRM and supply-chain systems.",
    body: `## Overview

Transport Management ERP runs the day-to-day operations of a large poultry-logistics
fleet: vehicles, drivers, trips, fuel, workshop maintenance, parts and vehicle stores — all
in one system rather than spread across registers and spreadsheets. It pairs a Laravel 10
REST API with a React + Vite SPA and connects to the group's HRM and Supply Chain systems.

## The challenge

Fleet operations touch almost every other part of the business. Fuel is issued from
central stores, parts move between vehicles and warehouses, workshop jobs depend on
requests and approvals, and every challan is part of the audit trail. HRM holds the
employee master and SCM holds item stock, so the transport system has to stay in sync
with both while remaining fast and easy for depot staff to use.

## The solution

- **Laravel 10 REST API** behind JWT authentication, with a granular role-permission
  model (roles, permissions, user-role links) plus super-admin and admin flags for full
  access.
- **React SPA** built with Vite, Redux Toolkit and service modules per domain, served
  same-origin through an nginx edge that proxies /api to PHP-FPM.
- **Integrations** — HRM employee sync and SCM sector-stock/catalog sync run over
  guarded HTTPS endpoints with feature flags and timeouts, so the transport system can
  run standalone in demo mode.
- **Print-ready documents** — trip sheets, maintenance tables and challans render with
  letterheads and PDF export.

## Key features

- Vehicle register, trip entries and vehicle-wise trip reports
- Fuel issues tied to vehicles and stock movements
- Maintenance requests → jobs → parts consumption in a workshop workflow
- Vehicle item movements and vehicle/wearhouse stock
- Feed stock adjustments and feed transfers with printable challans
- GPS dashboard with live vehicle tracking (credentials stay on the server)
- Maintenance, issue-type and consolidated reporting suite
- Role-based menu and permissions per user

## Technical highlights

- Clean service layer between controllers and models; heavy reports live in dedicated
  services so they stay testable.
- JSONB-safe schema evolution on PostgreSQL for movement payloads and issue types.
- Consistent version.json build manifest emitted at Vite build time.
- Dockerised app/web images on the personal VPS fleet, shared PostgreSQL, with a seeded
  demo super-admin.

## Challenges & how they were solved

- **Cross-system stock consistency** — every SCM interaction is encapsulated in a single
  service with explicit endpoint configuration, so a missing integration token degrades
  gracefully instead of blocking depot work.
- **Printable audit trail** — print templates share a common header/letterhead component
  so challans and reports look identical across modules.
- **Production to generalized demo** — production domains and hard-coded origins were
  replaced with a same-origin API base and neutral branding so the system deploys cleanly
  at transport.ciphercall.dev.

## Stack & integrations

Laravel 10, PHP 8.3, PostgreSQL, JWT (tymon/jwt-auth), React 18, Vite, Redux Toolkit,
Tailwind CSS, React Hook Form + Zod, @react-pdf/renderer, ApexCharts, FullCalendar,
Docker, nginx. Integrates with HRM (employee sync) and SCM (sector stock / catalog).`,
    role: "Full-Stack Developer",
    client: "People's Poultry & Hatchery Limited",
    year: 2026,
    liveUrl: "https://transport.ciphercall.dev",
    fleetSlug: "transport",
    demoAccess: "AVAILABLE",
    demoRole: "Super Admin",
    demoEmail: "demo.admin@transport.local",
    demoPassword: "Demo@12345",
    demoNote:
      "Super-admin access on the live Transport ERP demo — vehicles, trips, workshop and stock data are pre-seeded.",
    repoUrl: null,
    techStack: [
      "Laravel 10",
      "PHP 8.3",
      "PostgreSQL",
      "JWT",
      "React",
      "Vite",
      "Redux Toolkit",
      "Tailwind CSS",
      "Docker",
    ],
    featured: false,
    source: "fiverr-cv",
  },
];
