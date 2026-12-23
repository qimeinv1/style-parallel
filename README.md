# Parallel Ink · 英文风格平行改写器

面向英语专业学生的个人课程项目。中文界面与教学解释，英文生成结果。React + TypeScript + Vite + Express，服务端调用 DeepSeek。

## 在线体验

部署入口：http://47.122.112.117:18082/

使用作者提供的本项目内置账号登录，无注册功能。账号密码不放在公开仓库。当前独立端口使用 HTTP，登录传输未加密，仅用于课程演示。

## 功能

- 四种风格：莎士比亚十四行诗、海明威极简、狄更斯繁复、现代新闻体。
- 多选平行对比、逐项进度与失败重试、复制单篇和全部结果。
- 修辞、句法、词汇语域三类标注；点击标注定位改写中的真实片段。
- 14 行诗行数校验；格律、押韵与文学语域由模型作定性解释，不作为权威认证。
- 教学示例明确标为预置内容；“生成”操作才调用真实模型。
- 不保存输入和结果历史，不设数据库。

![工作区](docs/workspace.jpg)

![结果与讲解](docs/results.jpg)

## 本地运行

需要 Node.js 22 或更新版本、pnpm 11.25.0。

1. 复制 .env.example 为 .env。
2. 填写 APP_USERNAME、APP_PASSWORD_HASH、SESSION_SECRET 和三项 DEEPSEEK 配置。
3. 执行以下命令：

```sh
pnpm install --frozen-lockfile
pnpm build
pnpm start
```

默认访问 http://localhost:3000/。开发时分别运行 pnpm dev 和 pnpm dev:ui，访问 Vite 输出的地址；开发 API 默认代理到 3000 端口。

密码哈希通过 pnpm password:hash 读取标准输入生成，至少 6 字符、UTF-8 不超过 72 字节；正式长期使用建议采用更长的独立密码。SESSION_SECRET 可用 Node 的 crypto.randomBytes(48).toString('hex') 生成，每站独立配置。不要把真实密码或 Key 写进命令历史。

.env 中 bcrypt 哈希和会话密钥应使用单引号包裹，保证 Docker Compose 不展开美元符号。密钥及 .env 已被 Git 和 Docker 构建上下文忽略。

### 配置

| 变量 | 含义 |
| --- | --- |
| APP_USERNAME / APP_PASSWORD_HASH | 内置账号及 bcrypt 密码哈希 |
| SESSION_SECRET | 至少 32 字符、每站独立的会话签名密钥 |
| DEEPSEEK_BASE_URL | 接口基址，默认 https://api.deepseek.com，可包含 /v1，勿包含 /chat/completions |
| DEEPSEEK_MODEL / DEEPSEEK_API_KEY | 可用模型名称及 Key；本次验收使用 deepseek-flash |
| PORT | 本地服务端口，默认 3000 |
| HOST_PORT | Docker 对外端口，本项目 18082 |
| COOKIE_SECURE | HTTP 为 false，接入 HTTPS 后设为 true |
| TRUST_PROXY | 默认 0；仅在确有可信代理时设置对应跳数 |
| MAX_CONCURRENT / MODEL_TIMEOUT_MS | 默认全站并发 4、单次上游请求超时 90000 毫秒 |

## 部署与维护

使用独立目录，在目标服务器填写 .env 并设置 chmod 600 .env。不要覆盖其他项目或占用中的端口。

```sh
docker compose build
docker compose up -d --wait
docker compose ps
docker compose logs --tail 100 app
curl -f http://127.0.0.1:18082/api/health
```

需要镜像代理时可用 docker compose build --build-arg NODE_IMAGE=docker.m.daocloud.io/library/node:22-bookworm-slim。对外访问还需云安全组允许所选 TCP 端口。保留原有 80/443 服务。

每次更新使用新的 APP_VERSION 标签构建，例如 APP_VERSION=20261223-v1 docker compose build；启动时使用相同标签。回退：APP_VERSION=旧标签 docker compose up -d --no-build。保留旧镜像与对应 .env；不要把配置纳入 Git。停止本项目用 docker compose stop。

容器以非 root 用户运行，文件系统只读，日志轮换并设健康检查。会话有效期 4 小时；生成每 IP 每分钟 12 次、全站并发 4；登录失败每 IP 每 15 分钟最多 10 次。限流计数存内存，重启清空；多实例需要外部共享限流存储。本版本用于单实例课程演示。

## 接口与可靠性

- GET /api/health：公开存活检查，不暴露密钥。
- GET /api/auth/session：登录状态与模型是否配置。
- POST /api/auth/login：账号密码 JSON；POST /api/auth/logout：退出。
- POST /api/rewrite：{text, style}；style 为 shakespeare / hemingway / dickens / news。
- GET /api/examples：已登录用户可读取明确标识的固定教学示例。

生成接口要求登录；输入去首尾空白后为 5–6000 字符。JSON 请求体上限 48 KB。模型输出经 Zod 校验与原文引用比对；不合格结果最多额外请求一次，不对上游鉴权或限流错误自动重试。所有模型内容以 React 文本渲染，不执行 HTML。

错误状态：400 输入无效；401 未登录；403 来源不匹配；413 内容过大；429 限流或并发已满；502 上游异常或结果校验失败；503 未配置模型；504 上游连接或超时。

## 验证

```sh
pnpm test
pnpm build
```

2026-12-23：14 项自动化接口测试全部通过，覆盖认证、跨项目会话、输入限制、引用、赛制、错误重试、限流、并发与客户端断连。真实模型验收四种风格全部成功，十四行诗为 14 行，三类标注引用均通过核对。这些是固定样例的验收结果，不保证任意输入均能获得正确语言学判断。

## 局限

AI 对文体、逻辑和赛制的判断仍需人工复核；不联网检索或验证事实来源，不生成可信度伪精确分数，不保证严格诗歌格律。输入不会写入本站历史库，但会发送给所配置的模型服务商处理。

## GitHub 提交

本项目已准备为独立仓库。作者尚未完成 GitHub 注册，远程仓库地址待补充。注册后建立同名空仓库，通过 Git Credential Manager 登录，添加 origin 并执行 git push -u origin main。不要将 .env、.local 或 node_modules 加入提交。
