---
status: published
sortOrder: 6
caseStudy: true
homepageFeature: false
title: "PeopleOps Kit v0.1.0"
category: "HR & People Operations"
summary: "An independently developed, browser-local HR operations starter kit for employee records, onboarding checklists, and document readiness. Evidence covers the implemented v0.1.0 pre-release candidate; it is not deployed, and no adoption or business impact is claimed."
portfolioStatus: "Personal project - v0.1.0 pre-release candidate - not deployed"
evidenceStatus: "artifact-backed"
disclosure: "owner-review"
visuals: []
context: "PeopleOps Kit is an independent personal HR technology project: a lightweight, browser-local People Operations toolkit that brings employee master data, onboarding checklists, and document readiness into one application. It is not affiliated with or commissioned by any employer, and its built-in sample workspace uses synthetic records only."
problem: "The project starts from a workflow-design premise: employee details, onboarding steps, and document readiness may be managed across separate spreadsheets and checklists. This can make it harder to maintain a clear view of outstanding follow-ups. The design question was whether a focused, no-signup workspace could address that without attempting to replace a full HRIS. The intended audience (HR practitioners, small business owners, and HR students or beginners) reflects the product's stated design target, not validated user research; no research with these groups was conducted."
objectives:
  - "Make the most important People Operations follow-ups visible on one dashboard: active people, open onboarding tasks, missing documents, and expired documents."
  - "Support essential employee, onboarding, and document checklist workflows with minimal setup."
  - "Keep the product usable without accounts, servers, or external services."
  - "Treat data validation and backup integrity as first-class product concerns through a schema-versioned JSON format."
  - "Keep the codebase small, static, and easy to reason about."
solution: "v0.1.0 implements a static Astro application with five routes: Dashboard, Employees, Onboarding, Documents, and Data and privacy. A single browser-side data layer holds the workspace, and a dashboard attention view summarizes active people, open onboarding tasks, missing documents, and expired documents alongside upcoming and overdue follow-ups."
systemArchitecture: "A static Astro 7 build using TypeScript strict mode, vanilla TypeScript, HTML, and CSS. The data store module holds the data types, storage keys, synthetic sample data, workspace load/save/switch/reset logic, and schema validation; the application script handles rendering, forms, filters, dialogs, dashboard calculations, and backup/restore. Persistence is browser LocalStorage with separate storage keys for the fictional Sample Workspace and My Workspace. There is no backend, database, user authentication, cloud synchronization, network call, or external transmission."
workflow: "A user opens the app and works in either the fictional Sample Workspace or a separate, initially empty My Workspace. Employee records are added or edited; onboarding tasks are created, edited, completed, and reopened; document checklist status and expiry dates are maintained. The dashboard recalculates active people, open onboarding tasks, missing and expired documents. Backup downloads the selected workspace as schemaVersion 1 JSON containing employees, onboardingTasks, and documents. Restore enforces a 5 MB limit, validates the schema and every record, asks for confirmation, and then replaces the selected workspace. Invalid or unsupported files are rejected without overwriting existing records."
flowSteps:
  - label: "Browser workspace"
    detail: "Records are stored in LocalStorage under separate keys for Sample Workspace and My Workspace; no network calls are made."
    state: artifact
  - label: "Employee records"
    detail: "Add, edit, profile view, search, status filter, archive, and restore are implemented in the v0.1.0 source."
    state: artifact
  - label: "Onboarding tasks"
    detail: "Task creation, editing, due dates, completion, progress, and overdue indicators are implemented."
    state: artifact
  - label: "Document readiness"
    detail: "Checklist status (Missing, Received, Verified, Expired) and expiry dates are implemented; document files are not uploaded or stored."
    state: artifact
  - label: "Backup and restore"
    detail: "Schema-versioned JSON export and validated restore with confirmation are implemented; a round-trip was verified in Chrome 159 for the Sample Workspace only."
    state: artifact
  - label: "Hosted deployment"
    detail: "Not deployed as a public hosted demo; no deployment, hosting configuration, or production usage exists to review."
    state: unverified
contribution: "Independent Project Owner and Builder. I defined the product direction, HR workflows, requirements, and acceptance criteria; directed AI-assisted implementation; reviewed generated code; and performed documented QA validation. AI coding assistance was used to generate and edit code, write and run verification scripts, and draft documentation under my direction. This is not a claim to have hand-written every line of code. The project is not affiliated with or commissioned by any employer and uses no employer systems, data, or branding."
tools:
  - "Astro"
  - "TypeScript"
  - "HTML/CSS"
  - "Browser LocalStorage"
implementation: "Implemented in v0.1.0: dashboard summaries and attention overview; employee management (add, edit, view, search, filter, archive, restore); onboarding task management with progress tracking; employee document checklist with expiry tracking and effective Expired status; separate Sample and My Workspace storage with reset; schema-versioned JSON backup and restore with validation, size limit, and confirmation; responsive desktop and mobile navigation. The project's recorded checks show static checks and the production build passing for its five routes, a route smoke test, and an export-to-restore round-trip verified in Chrome 159 against the clean Sample Workspace. Not implemented: document file upload or storage, payroll, applicant tracking, or employee self-service."
designDecisions:
  - "Browser-local by design: records stay in the current browser profile's LocalStorage with separate storage keys for Sample Workspace and My Workspace, so the app works with no account, server, or external service."
  - "No signup or authentication is a product design choice, not a security guarantee: the app opens ready to use, and data is tied to one browser profile."
  - "Validate before replacing data: restore checks schema version, record types, employee references, dates, and duplicate IDs before workspace assignment, so invalid files never overwrite existing records."
  - "Archive and restore employees instead of permanent deletion, keeping records recoverable."
  - "Fictional sample data only: the built-in workspace is synthetic and uses example.com email addresses."
  - "Show, do not overstate: the interface and documentation distinguish verified behavior from untested or limited areas."
challenges: "The main constraints come from the local-only static design. No-signup access is a product design choice, not a security guarantee. In its current state the app is not recommended for real employee personal data; it is built around synthetic sample data. LocalStorage is not encrypted by the app, JSON backups are not encrypted and carry no cryptographic integrity guarantee, and clearing browser site data can erase records. There is no user authentication, cloud synchronization, or multi-device sharing. Document handling tracks checklist status and expiry date only and does not upload or store files. The QA record also notes no automated test suite, export and restore verified in Chrome 159 only, an automated accessibility scan not yet run, and unresolved build-time dependency advisories. The project is therefore not presented as security-clean or enterprise production ready."
outcomes:
  - "A publicly accessible source repository at github.com/Vraz13/peopleops-kit containing the implemented v0.1.0 pre-release candidate with the five static routes and the capabilities described above. Source availability is not deployment: the application has not been deployed or hosted publicly."
  - "A recorded Chrome 159 export-to-restore round-trip against the clean Sample Workspace, with schemaVersion 1 backups and rejection of an unsupported schema version."
  - "No users, adoption, revenue, customer feedback, time savings, or measured business impact are established or claimed for this project."
evidenceNotes:
  - "Source repository: https://github.com/Vraz13/peopleops-kit (v0.1.0 pre-release candidate), licensed Proprietary / All Rights Reserved and available for portfolio review only."
  - "The repository's README, CHANGELOG, and portfolio case study record the implemented capabilities, validation rules, verification results, and limitations summarized here."
  - "Capability claims are limited to the implemented functions listed above; the hosted demo and the roadmap items are explicitly not delivered."
  - "The project is an independent personal project with no employer affiliation or commissioning, using synthetic sample data only."
  - "No user research, pilot programme, adoption study, or external verification has been conducted; the repository's own recorded checks are the only verification referenced here."
  - "This profile does not embed screenshots; the source repository is the evidence basis for the interface and workflows described."
lessons: "A focused scope and an explicit data schema make a People Operations workflow understandable with a small static codebase. The project also shows where a local-only design reaches its limits: without authentication, encryption, or synchronization, and without automated tests or cross-browser verification, it remains a personal pre-release tool rather than a shared system of record."
futureOpportunities: "Potential next steps, not implemented: automated unit tests for the validation and storage layer plus browser end-to-end tests for critical workflows; an automated accessibility scan and manual keyboard review; cross-browser verification of dialogs, export, and restore, including My Workspace; maintenance of the build-time dependency chain when compatible advisory fixes exist; and, before any public release, a decision on hosting. Any hosted demo, authentication, encryption, or cloud sync would need to be implemented and verified before being presented as delivered."
sourceUrl: "https://github.com/Vraz13/peopleops-kit"
related: []
---

## Source

PeopleOps Kit v0.1.0 is an independent personal project. Source, changelog, and the project's own portfolio case study are in [the repository](https://github.com/Vraz13/peopleops-kit). It is licensed Proprietary / All Rights Reserved. It is not affiliated with or commissioned by any employer.
