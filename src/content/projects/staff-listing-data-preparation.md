---
status: draft
sortOrder: 3
caseStudy: true
homepageFeature: true
title: "Staff Listing Data Preparation & Dashboard Mapping"
category: "HR & People Operations"
summary: "Staff-listing workbooks and mapping materials support a data-preparation story—not a verified live dashboard integration or employee-movement automation."
portfolioStatus: "Workbook preparation evidenced · destination use unverified"
evidenceStatus: "mixed"
visuals:
  - src: "/images/projects/sales-onboarding-analysis-original.png"
    alt: "Original sales onboarding analysis dashboard approved for portfolio display."
    label: "Sales onboarding reporting"
    type: interface
    isConcept: false
  - src: "/images/projects/sales-onboarding-dashboard-original.png"
    alt: "Original sales onboarding dashboard approved for portfolio display."
    label: "Sales onboarding dashboard"
    type: interface
    isConcept: false
  - src: "/images/projects/sales-roster-dashboard-original.png"
    alt: "Original sales roster dashboard approved for portfolio display."
    label: "Sales roster reporting"
    type: interface
    isConcept: false
context: "Successive staff-listing workbook copies contain roster, staging, and mapping material for a Lark dashboard context. They contain employee data, which is not reproduced here."
problem: "The workbooks show data preparation and mappings, but the available evidence does not establish that the mappings were loaded into or accepted by a live dashboard."
objectives:
  - "Prepare staff-listing material and field mappings for a dashboard-oriented data layer."
  - "Keep roster preparation distinct from employee-movement case management."
solution: "Workbook copies include staff-listing and mapping sheets. Formula structures appear in mapping material; the new-joiner staging sheet itself contains no formulas. The destination configuration and successful import remain unverified."
systemArchitecture: "Directly evidenced: local Excel workbook structures. Lark dashboard preparation is indicated by filenames and a self-authored report; no configuration export, import log, or acceptance record was reviewed."
workflow: "A source roster is prepared in workbooks and mapped toward a dashboard-oriented data layer. The visual below describes the artifact boundary, not an automated or confirmed production data flow."
flowSteps:
  - label: "Roster source"
    detail: "Employee roster workbooks are present; their contents remain private."
    state: artifact
  - label: "Staging & mapping"
    detail: "Successive workbook copies include mapping structures."
    state: artifact
  - label: "Dashboard destination"
    detail: "A Lark dashboard context is reported; configuration and acceptance were not found."
    state: reported
  - label: "Movement case workflow"
    detail: "No transfer/promotion request and approval workflow is evidenced."
    state: unverified
contribution: "Workbook metadata supports file-level preparation/editing. Formula-level authorship is unknown. The self-authored progress report attributes roster discrepancy decisions to me, but that attribution is not independently corroborated."
tools:
  - "Microsoft Excel — roster preparation and mapping artifacts"
  - "Lark dashboard context — destination use is not verified"
implementation: "Workbook preparation is supported at file level. Live dashboard configuration, successful import, user acceptance, and ongoing maintenance are not established."
designDecisions:
  - "Describe mapping and preparation separately from destination-system integration."
  - "Do not treat roster status fields as movement case histories."
  - "Do not expose employee data or row counts."
challenges: "The available workbooks contain sensitive personal data and do not provide a safe public example. Their metadata cannot establish who authored each formula or whether the target system used the output."
outcomes:
  - "Successive staff-listing workbook copies and mapping structures are present."
  - "No movement-specific status log, verified dashboard deployment, or measured business outcome was found."
lessons: "Data preparation can support a future dashboard without proving integration, adoption, or movement-process automation."
futureOpportunities: "Confirm the user's exact field-mapping contribution and obtain owner-approved destination acceptance evidence before making integration claims."
evidenceNotes:
  - "Phase 4B attribution report: successive workbook copies and mapping structures; formula authorship and live deployment remain unknown."
  - "20 November 2026 progress report: self-authored description of a distinct onboarding-agreement Base; this is not an employee-movement case workflow."
  - "Employee row-level data, identifiers, and private system artifacts are excluded."
related: ["hr-operations-digitalization"]
---
