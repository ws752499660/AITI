# Proposal: CI/CD Pipeline and Cloudflare Pages Deployment

## Problem Statement

The AITI project currently runs purely in local development. For public release and proper agile workflow, we need a robust automated deployment process. Furthermore, deploying a Vite application directly to Cloudflare Pages via GitHub Actions is required. We also need to configure `.gitignore` effectively to prevent AI tools' artifacts (`.gemini`, `.cursor`, etc.) from congesting the repo, and configure local Git identity (`ws752499660@foxmail.com`).

## Proposed Solution

1. **Git Protection & Identity**:
   - Establish a robust `.gitignore` for a Vite project, specifically excluding AI tool directories and typical node artifacts (`node_modules/`, `dist/`), while explicitly tracking `.github/`.
   - Update local Git author settings to use the desired email address (`ws752499660@foxmail.com`).

2. **GitHub Actions Workflow (`deploy.yml`)**:
   - Introduce an automated CI/CD pipeline triggered on pushes to the `main` branch.
   - The workflow will run Vitest/Playwright tests as a Quality Gate.
   - Build the static assets via `npm run build` using the Node.js 20 environment.
   - Deploy to Cloudflare Pages natively using the `cloudflare/wrangler-action`.

3. **Cloudflare Security Recommendations**:
   - Instead of storing variables locally, manage Cloudflare `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` entirely via GitHub Repository Secrets.

## Impact

- **CI/CD Reliability**: Every push to main will be strictly tested and fully deployed automatically to the edge, maintaining a high level of code reliability and delivery speed.
- **Repository Cleanliness**: No AI helper files, build output, or sensitive variables will be present in the commit history.
- **Project Governance**: Project identity and deployment credentials will be appropriately locked down and managed.
