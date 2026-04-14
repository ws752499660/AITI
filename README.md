# AITI (AI Type Indicator)

[![Deploy to Cloudflare Pages](https://github.com/ws752499660/AITI/actions/workflows/deploy.yml/badge.svg)](https://github.com/ws752499660/AITI/actions/workflows/deploy.yml)

> 测测你内心是哪个 AI 模型？

AITI 是一个受 SBTI 启发、基于 AI 刻板印象开发的趣味人格测评系统。它完全运行于前端，采用 5 维度向量模型（处理器类型、信号强度、输出滤镜、训练数据、对齐程度）来精准匹配最符合你性格底色的 AI 大模型。

## 🚀 技术栈

- **Core**: Vanilla Javascript (ES6+)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Style**: Custom CSS (Anthropic-inspired Design System)
- **Testing**: [Vitest](https://vitest.dev/) (Unit/Smoke), [Playwright](https://playwright.dev/) (E2E)
- **Deployment**: [Cloudflare Pages](https://pages.cloudflare.com/)

## 🛠️ 本地开发

1. **安装依赖**:
   ```bash
   npm install
   ```

2. **启动开发服务器**:
   ```bash
   npm run dev
   ```

3. **构建测试版本**:
   ```bash
   npm run build
   ```

## 🧪 测试命令

- **全量测试**: `npm run test:all`
- **单元测试**: `npm test`
- **冒烟测试**: `npm run test:smoke`
- **E2E 测试**: `npm run test:e2e`

## 📦 自动化部署

本项目通过 GitHub Actions 实现了全自动 CI/CD。
每次推送到 `main` 分支时，系统会自动执行以下流程：
1. **Quality Gate**: 运行所有单元、冒烟及端到端测试。
2. **Build**: 使用 Node.js 20 环境构建生产环境产物。
3. **Deploy**: 将构建结果部署至 Cloudflare Pages。

### 部署配置说明
在 GitHub 仓库中，需要在 `Settings -> Secrets and variables -> Actions` 中配置以下环境变量：
- `CLOUDFLARE_API_TOKEN`: 具有 Pages 编辑权限的 API 令牌。
- `CLOUDFLARE_ACCOUNT_ID`: 您的 Cloudflare 账户 ID。

## 📜 许可证

MIT License
