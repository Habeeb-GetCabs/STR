# STR — Business Manager

An offline-first Android business management app for a single user.

## Planned modules
- Product and category management
- Supplier purchases and stock-in
- Customer billing and automatic stock-out
- Quotations (quotations do not change stock)
- Customer and supplier ledgers
- Sales, purchase, stock and payment reports
- PDF invoices and quotations
- Local data backup and restore

## Architecture
- React + TypeScript + Vite
- Capacitor Android wrapper
- SQLite as the source of truth for business records
- GitHub Actions builds a downloadable Android APK

## Development status
Project foundation is being established. Business modules and database migrations will be added incrementally.

## Build
Push to `main` or manually run the **Android APK Build** workflow under GitHub Actions. The APK is uploaded as a workflow artifact.
