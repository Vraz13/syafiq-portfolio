---
status: published
name: "HR Data Quality Toolkit"
category: "HR & People Operations"
summary: "A browser-local MVP for checking the quality of HR employee extracts: CSV/XLSX import, column mapping, documented validation, a data quality dashboard, and exception report export. Runs locally with synthetic sample data; no hosted demo."
problem: "The toolkit was built around a workflow premise: employee records kept in spreadsheets or core HR systems can contain missing values, duplicates, inconsistent dates, and formatting variants that complicate reporting. It provides a structured way to review those issues before relying on HR data, without assuming any organisation's specific records, systems, or volumes."
targetUsers:
  - "Intended for HR operations and HRIS teams reviewing employee master data before reporting or clean-up work."
  - "Intended for HR analysts who depend on consistent employee extract data."
features:
  - "Import CSV and XLSX extracts (first row as header, worksheet selector for multi-sheet workbooks, files up to 20 MB)."
  - "Column mapping to a fixed eight-field employee schema with header-alias suggestions, manual override, and an ignore option."
  - "Validation of file structure and mapping: header row, blank or duplicate headers, required mappings, duplicate mappings, extra row cells, and ignored columns."
  - "Required-field validation and duplicate detection: Employee ID duplicates (error) and work email duplicates (warning), compared case-insensitively."
  - "Date checks: accepted formats, calendar validity, mixed formats per column, future hire dates, termination before hire, and status/date consistency."
  - "Format checks: email pattern, employment status value and casing, leading/trailing whitespace, and department/job-title value variance."
  - "Missing-value analysis per field and a data quality dashboard with severity, category, affected-row, completeness, and duplicate-group metrics."
  - "Data preview of the first mapped rows with row-level issue markers."
  - "Exception report export as CSV (with spreadsheet formula-injection protection) and a summary JSON export."
  - "Synthetic sample dataset of 18 fictional rows using example.com addresses for demonstration and QA."
productStatus: "In Development"
demoAvailable: false
---

HR Data Quality Toolkit is a personal HR technology project: a browser-local MVP for reviewing the quality of employee extracts. It is independently developed as a personal project and is not affiliated with or commissioned by any employer.

[View Source on GitHub](https://github.com/Vraz13/hr-data-quality-toolkit)

This link opens the public source repository. It is source code for review only, not a live demo: the application is not hosted or deployed.

## What it does

The v0.1.0 MVP works with one fixed employee extract schema. Import a CSV or XLSX file, map its columns to the canonical fields, run documented validation rules, review a data quality dashboard and a short data preview, then export the findings as an exception report.

## Technology

- Astro 7 static site with TypeScript strict mode
- Vanilla TypeScript, HTML, and CSS
- read-excel-file for local XLSX parsing
- Browser File API and in-memory state; no backend, database, sign-in, or external services

## Implemented capabilities (v0.1.0 MVP)

- **CSV and XLSX import:** first row as header, worksheet selector for multi-sheet workbooks, files up to 20 MB. Legacy .xls files are not supported.
- **Column mapping:** eight canonical employee fields with header-alias suggestions, manual mapping, and an ignore option for unused columns.
- **Validation:** structure and mapping checks, required-field validation, email pattern and employment status checks, leading/trailing whitespace, and department or job-title value variance.
- **Duplicate detection:** Employee ID duplicates (error) and work email duplicates (warning), compared case-insensitively.
- **Date checks:** accepted date formats, calendar validity, mixed formats per column, future hire dates, termination before hire, and status/date consistency warnings.
- **Missing-value analysis and data quality dashboard:** rows analysed, errors, warnings, affected rows, completeness, duplicate ID groups, category counts, and per-field missing values.
- **Data preview:** the first 12 mapped rows with row-level issue markers.
- **Exception report:** CSV export (UTF-8 BOM, CRLF, spreadsheet formula-injection protection) and a summary JSON export that contains no source row values.
- **Synthetic sample dataset:** 18 fictional rows using example.com addresses, with a downloadable sample CSV.

## Browser-local architecture and limitations

The toolkit is a static application. Files are read and parsed locally in the browser; there is no backend, database, user authentication, cloud synchronization, analytics, or external service. Data stays in memory in the current tab only: nothing is written to LocalStorage, session storage, or cookies, and reloading or closing the tab clears it. The scripted browser QA run recorded only same-origin GET requests. Exports are ordinary unencrypted files.

- The eight-field employee schema and the rule set are fixed and not configurable in v0.1.0.
- One worksheet is analysed at a time; CSV text is expected to be UTF-8 or ASCII.
- The checks are illustrative for a lightweight review. There are no cross-file or referential checks, no payroll, time, leave, or compliance validation, and the email check is a basic shape check only.
- This is not a secure data platform and makes no compliance guarantee. Use synthetic or approved non-sensitive test data only; do not load real employee personal data.

## Demo and availability

There is no hosted demo and no purchase option. HR Data Quality Toolkit v0.1.0 is an MVP marked In Development and has not been deployed or hosted publicly. It has been validated with automated unit tests and a scripted browser QA run in Chrome 159 on Windows only; cross-browser verification (Firefox, Safari, Edge), drag-and-drop upload, multi-sheet worksheet switching in the browser, and automated accessibility checks have not been completed. No user research, pilot, adoption, customer feedback, or business impact is claimed, and it is not presented as production-ready or enterprise-ready.

This entry is a catalogue listing for discovery and inquiries only. No checkout, payment, or subscription is available on this site.

## Repository and license

- Source code: [View Source on GitHub](https://github.com/Vraz13/hr-data-quality-toolkit)
- License: Proprietary / All Rights Reserved. The repository is available for portfolio review; no reuse, modification, or commercial permissions are granted.

## Status

Version 0.1.0 is an early MVP marked In Development. A hosted demo, user accounts, persistence, configurable schemas, cross-file validation, and broader browser verification are not part of this release. Build-time dependency advisories remain in the Astro toolchain and are documented in the repository's QA report.
