# Infrastructure & CI/CD Spec

## Overview
This specification covers the repository configuration, Git workflows, and CI/CD automation required for the AITI project.

## Requirements

### 1. Repository Configuration
- Project must ignore typical Node.js, Vite build artifacts, and environment files.
- Project must ignore typical AI-editor artifacts (e.g. `.cursor/`, `.copilot/`) globally.
- The `.github/` folder must be explicitly configured to never be ignored.
- The local Git repository must be bound to the author email: `ws752499660@foxmail.com` to ensure clean identity tracking.

### 2. CI/CD Workflow
- Must run in GitHub Actions on push to `main`.
- Must execute `npm ci` (fast, rigorous install) and run all defined tests (`npm test`).
- Must block the build/deployment pipeline if any tests (Unit, Smoke, E2E) fail.
- Must execute `npm run build` after passing test phase.
- Must deploy the output folder (`dist`) using Cloudflare Pages Wrangler action.
- Must dynamically inject Cloudflare securely using GitHub Actions Secrets for `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`.
