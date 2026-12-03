# Outliers Zone Caribbean™ — The 7 F's Digital Legacy & Readiness Platform

Interactive institutional demonstration platform built for **Athalyah Yisrael (Outliers Zone Caribbean™)**, turning *The 7 F's to a Financially Fulfilling Legacy™* book, implementation playbook, and 12-month institutional licensing curriculum into a unified digital asset.

## Key Features

- **Program Overview**: Institutional Pathway (`Assess GYD $5M` → `Equip GYD $15M` → `Embed & Measure GYD $10M`) and 7 F's Framework.
- **Participant Portal (Private Beneficiary Space)**:
  - Interactive **7 F's Balance Radar** & live scoring (`/35`).
  - **Section 1 Playbook**: Design vs. Default diagnostic, Q.T.R. (Quality Time Remaining) calculator, Rapid 90-Day Focus Plan, and Elevator Legacy Statement.
  - **12-Month Curriculum**: Modules 1–12 with quarterly reviews (`M3, M6, M9, M12`), Cloud OIDANEOS video placeholders, interactive worksheets, Live Zoom schedules, and integrated **F.I.R.E. Roadmap Calculator** (Module 5).
  - **Weekly Check-In** & printable **Private Monthly Progress Report / PDF Blueprint**.
- **Leadership Dashboard (Anonymised Institutional View)**:
  - Cohort participation, readiness score progression, financial stress drivers, privacy-suppressed rank comparisons, Quarterly Action Tracker, and 90/60/30-day renewal workflow.

## Cloud OIDANEOS Media Setup (`cloud.oidaneos.com`)

All media files live flat inside `/outliers-zone-caribbean/` on `cloud.oidaneos.com` and are mapped in `src/config/media.js`.  
Set `VITE_CLOUD_BASE_URL` in Coolify environment variables when ready.

## Local Development

```bash
npm install
npm run dev
```

## Coolify Deployment

Deploy directly from `Oidaneos/outliers-zone-7fs-demo` using the included `Dockerfile` (Nginx serving `dist/` on port `80`).
