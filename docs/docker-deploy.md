# Docker 部署说明

## 构建

```bash
export NVM_DIR="$HOME/.nvm" && . "$NVM_DIR/nvm.sh"
nvm use
corepack pnpm@11.5.1 build
docker build -t c-starter .
```

如果出现 `permission denied while trying to connect to the docker API at unix:///var/run/docker.sock`，先检查当前会话是否已经加载 `docker` 组：

```bash
id
getent group docker
```

如果 `getent group docker` 中已有当前用户，但 `id` 没有显示 `docker` 组，说明只是当前 shell 会话没有刷新用户组。重新登录 WSL 后普通 `docker` 命令应可用；在当前会话内也可以临时使用：

```bash
sg docker -c 'docker build -t c-starter .'
```

## 运行

```bash
docker run --rm -p 3000:3000 c-starter
```

容器使用 Next standalone output，入口是：

```bash
node server.js
```

不要在 standalone 容器里运行 `pnpm start`。

## Compose

```bash
docker compose up --build
```

## 健康检查

```bash
curl http://localhost:3000/api/health
```

预期返回：

```json
{ "ok": true }
```

## 环境变量

参考 `.env.example`。服务端变量不得暴露给浏览器，客户端可见变量必须使用 `NEXT_PUBLIC_*` 前缀。
