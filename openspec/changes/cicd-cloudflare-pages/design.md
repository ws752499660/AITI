# Design: CI/CD Pipeline and Cloudflare Pages Deployment

## Architecture
The deployment architecture leverages GitHub Actions as the CI/CD runner and Cloudflare Pages as the hosting edge.

1. **Vite Builder**: Generates the static artifacts in `dist/`.
2. **Cloudflare Wrangler**: Used within GitHub Actions to deploy the pre-built `dist/` directory to Cloudflare Pages.

## Component Design

### 1. `.gitignore` Configuration
- Exclude dependencies: `node_modules/`
- Exclude builds: `dist/`
- Exclude environment variables: `.env`, `.env.local`
- Exclude editor configs: `.vscode/`, `.idea/`
- Exclude AI tools folders: `.*` (e.g., `.gemini/`, `.cursor/`, `.copilot/`)
- Ensure CI workflows are kept: `!.github/`

### 2. GitHub Actions (`.github/workflows/deploy.yml`)
- **Trigger**: `push` on `branches: [main]`
- **Environment**: Setup `actions/setup-node` (Node.js 20).
- **Quality Gate**: Execute `npm install`, then run `npm test`. If this fails, the pipeline halts.
- **Build Phase**: Execute `npm run build`.
- **Deploy Phase**: Execute `cloudflare/wrangler-action` running `pages deploy dist --project-name=aiti-personality-test`.

### 3. Git Author Setup
- We will provide scripts in the task execution to ensure the user's `git config user.email` is set to `ws752499660@foxmail.com`.

## Data Flow
1. **Trigger**: Code is pushed to the `main` branch.
2. **Checkout & Install**: Action runner checks out the repository and installs NPM dependencies.
3. **Verify**: Tests (Unit + Smoke + E2E) run. Pipeline enforces quality before anything builds.
4. **Build**: Vite compiles the `.js` and `.html` source into the optimized browser-ready `dist` output.
5. **Publish**: Wrangler Action uploads the output folder to Cloudflare's Edge nodes via the injected Secrets.
