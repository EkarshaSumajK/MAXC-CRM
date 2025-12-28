MaxC CRM
========

A modern, modular internal CRM and business operations suite built with React, TypeScript, and Vite.
Structured using Next.js-inspired file routing conventions while running as a high-performance client-side SPA.

1. Overview
-----------

MaxC CRM centralizes internal organizational workflows into one platform, replacing fragmented tools for:
- HR and Employee records
- Recruitment and hiring pipelines
- Project ownership and progress tracking
- Billing and invoice workflows
- Payroll processing
- Leave and attendance approvals
- Calendar scheduling
- Notifications and help documentation
- System and user configuration

The system is modular by design. Each domain operates as an isolated module while sharing a global CRM layout shell.

2. Architecture
---------------

2.1 Principles
~~~~~~~~~~~~~~
- Component-driven UI (React 18.3.1)
- Domain-isolated feature modules
- Shared global layout shell (header, sidebar, module router)
- Full type safety via TypeScript
- Dark mode enforced at root level using `color-scheme: dark`
- Tailwind CSS utility styling only (no inline CSS)
- Fast ESM bundling and dev server (Vite)

2.2 System Tree
~~~~~~~~~~~~~~~
maxc-crm/
├── app/            -> routing structure and root layout
├── components/     -> feature modules and shared UI shell
├── hooks/          -> responsive utilities
├── lib/            -> constants and shared logic helpers
├── index.html      -> HTML bootstrap entry
├── index.tsx       -> React application entry
├── vite.config.ts  -> bundler configuration
└── tsconfig.json   -> TypeScript rules and path aliases

2.3 Module Layout
~~~~~~~~~~~~~~~~
Client UI (React + Vite SPA)
└── CRM Layout Shell
    ├── Feature Domains
    │   ├── HR            -> Employees, Leave, Performance
    │   ├── Operations    -> Projects, Calendar
    │   ├── Hiring        -> Recruitment
    │   ├── Finance       -> Invoices, Billing
    │   └── Compensation  -> Payroll
    └── System Utilities  -> Notifications, Help, Settings

3. Routing Clarification
------------------------

Routing structure uses Next.js-like folders for organization, but runtime execution is purely:
- React client SPA via Vite
- No Next.js server runtime (no SSR overhead)
- Navigation handled client-side

4. Modules
----------

Dashboard          -> Business intelligence, KPIs, charts
Employees         -> Employee records, teams, roles, profiles
Projects          -> Project owners, milestones, status tracking
Calendar           -> Meetings, reminders, scheduling
Recruitment       -> Job posts, candidate pipeline, screening
Invoices          -> Billing, tracking, audit logs
Payroll           -> Salary cycles, payslips, compensation history
Leave Mgmt        -> Leave requests, approvals, balances
Performance       -> Performance tracking, ratings, reviews
Notifications     -> Real-time in-app alerts
Help Center       -> Documentation and support
Settings          -> CRM configuration and preferences

5. Setup
--------

Clone repository and install:

git clone <repository-url>
cd maxc-crm
npm install
npm run dev

App will be available at:

http://localhost:5173

6. Build and Deployment
----------------------

6.1 Production Build
~~~~~~~~~~~~~~~~~~~
npm run build
npm run preview

6.2 Deployment Targets
~~~~~~~~~~~~~~~~~~~~~
Vercel               -> static SPA hosting
Netlify / CF Pages   -> static hosting
Docker + Nginx       -> containerized static server

6.3 Dockerfile (Nginx static serve)
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
FROM nginx:alpine
COPY dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]

6.4 nginx.conf (SPA fallback routing)
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
events {}
http {
  server {
    listen 80;
    root /usr/share/nginx/html;
    index index.html;
    location / {
      try_files $uri /index.html;
    }
  }
}

7. Troubleshooting
------------------

If dependency conflicts or resolution errors occur:

rm -rf node_modules package-lock.json
npm install --legacy-peer-deps

Common issues:

Port unavailable     -> Kill process or update port
Build errors        -> Ensure Node >= 16
UI issues           -> App is dark-mode-only, avoid light overrides
Module not loading  -> Validate imports and routing paths

8. Appendix
----------

8.1 Core Dependencies
~~~~~~~~~~~~~~~~~~~~
- React 18.3.1
- TypeScript 5.8.2
- Vite 6.2.0 (ESM)
- Tailwind CSS utilities (clsx, tailwind-merge)
- Recharts 2.12.0
- Lucide React icons

8.2 Contribution Checklist
~~~~~~~~~~~~~~~~~~~~~~~~~
Pull Requests should include:
- Feature summary
- UI screenshots if applicable
- Tests for logic changes
- Tailwind utilities only, no inline CSS
- Documentation updates where relevant

8.3 Permissions Quick Reference
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
Permission:  rw-r--r--  -> Owner read/write, others read
Command:     chmod 644 file

End of Document
--------------

Engineered for teams. Structured for developers. Built for scale.
