---
status: published
name: "PeopleOps Kit v0.1.0"
category: "HR & People Operations"
summary: "A lightweight, browser-local HR operations starter kit for employee records, onboarding checklists, and document readiness. Data stays in your browser. No hosted demo, accounts, or pricing."
problem: "HR operations work often tracks employee details, onboarding steps, and document readiness across separate spreadsheets and checklists. PeopleOps Kit explores a focused, no-signup workspace that shows who needs attention today and what is missing for each person, without becoming a full HRIS."
targetUsers:
  - "Intended for HR practitioners and small business owners who want a simple, local-first way to organise employee records, onboarding follow-ups, and document readiness."
  - "Intended for HR students and beginners exploring what an HR operations workflow looks like in a small, readable application."
features:
  - "Dashboard attention overview of active people, open onboarding tasks, missing documents, and expired documents."
  - "Employee management: add, edit, view, search, filter, archive, and restore."
  - "Onboarding task management with due dates, completion, and progress tracking."
  - "Employee document checklist with statuses (Missing, Received, Verified, Expired) and expiry tracking."
  - "Schema-versioned JSON backup and restore with validation and confirmation before replacing data."
  - "Fictional sample workspace, stored separately from an initially empty personal workspace."
productStatus: "In Development"
demoAvailable: false
---

PeopleOps Kit is a personal HR technology product: a lightweight HR operations starter kit, independently developed as a personal project. It is not affiliated with or commissioned by any employer.

It focuses on one operational question: who needs attention today, and what is missing for each person?

[View Source on GitHub](https://github.com/Vraz13/peopleops-kit)

This link opens the public source repository. It is source code for review only, not a live demo: the application is not hosted or deployed.

## Technology

- Astro
- TypeScript
- HTML/CSS
- Browser LocalStorage

## Implemented capabilities

- **Employee management:** add, edit, view, search, filter, archive, and restore.
- **Onboarding task management:** create and edit tasks with due dates, completion, progress tracking, and overdue indicators.
- **Employee document checklist:** status (Missing, Received, Verified, Expired), expiry dates, and effective Expired status for past expiry dates. Document files are not uploaded or stored.
- **Dashboard attention overview:** active people, open onboarding tasks, missing documents, expired documents, and upcoming follow-ups.
- **Schema-versioned JSON backup and restore:** export the selected workspace as `schemaVersion: 1` JSON; restore validates the schema and records, enforces a 5 MB limit, and asks for confirmation before replacing data. Invalid or unsupported files are rejected.
- **Fictional sample workspace:** synthetic records using example.com email addresses, stored separately from an initially empty personal workspace.

## Architecture and limitations

PeopleOps Kit v0.1.0 is a static application. It has no backend or database, no user authentication, and no cloud synchronization. All data is stored locally in the browser using LocalStorage, and it stays in the browser profile where it was entered.

- LocalStorage is not encrypted by the app.
- JSON backup files are not encrypted.
- Clearing browser site data can erase records unless a backup has been exported.
- Data is not synchronized across browsers or devices.

Keep backups in a secure location, and avoid entering sensitive personal, financial, health, or other restricted information.

## Demo and availability

There is no hosted demo and no purchase option. PeopleOps Kit v0.1.0 has not yet been deployed as a public hosted demo; it is a pre-release candidate under active development. The source repository is the way to review the current implementation.

This entry is a catalogue listing for discovery and inquiries only. No checkout, payment, or subscription is available on this site.

## Repository and license

- Source code: [View Source on GitHub](https://github.com/Vraz13/peopleops-kit)
- License: Proprietary / All Rights Reserved. The repository is available for portfolio review; no reuse, modification, or commercial permissions are granted.

## Status

Version 0.1.0 is marked In Development. The implemented capabilities above are the current scope. A hosted demo, user authentication, encryption, cloud synchronization, document file storage, payroll, applicant tracking, and employee self-service are not part of this release.

The target audience described above is a design intention. No user research, pilot programme, external verification, adoption, or customer feedback has been conducted.
