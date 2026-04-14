# Tasks: CI/CD Pipeline and Cloudflare Pages Deployment

## 1. Local Repository Configuration
- [x] 1.1 Set local git author email: `git config user.email "ws752499660@foxmail.com"`
- [x] 1.2 Create/Update `.gitignore` to definitively block `node_modules/`, `dist/`, `.env`, and all AI `.xyz` tool folders.
- [x] 1.3 Ensure `!.github/` is present in `.gitignore` to track CI/CD files.

## 2. GitHub Actions Setup
- [x] 2.1 Create directory `.github/workflows/`.
- [x] 2.2 Create `deploy.yml` configured to trigger on push to `main`.
- [x] 2.3 Implement pipeline steps: Node 20 setup, `npm ci`, `npm test` block.
- [x] 2.4 Implement build step: `npm run build`.
- [x] 2.5 Implement deployment step `cloudflare/wrangler-action` pointing to `dist` dir, configured with Secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`.

## 3. Documentation & Finalization
- [x] 3.1 Create `README.md` containing project intro, local run guidelines, testing commands, and GitHub Actions Status Badge.
