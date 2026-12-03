# 生产部署说明

**以下是给用户手动执行的生产操作。** 修改 Nginx、上传文件、部署后端和执行 SQL 前，请确认目标 ECS、站点及数据库。

1. **配置 Nginx 反代。** 在实现库的站点 `server` 块中增加下列配置；若已有 `/api/`，合并而不是重复声明。确认现有 `/uploads/` 等规则不受影响。用 `nginx -t` 检查通过后再重载 Nginx。

   ```nginx
   location /api/ {
       proxy_pass         http://127.0.0.1:8080;
       proxy_http_version 1.1;
       proxy_set_header   Host              $host;
       proxy_set_header   X-Real-IP         $remote_addr;
       proxy_set_header   X-Forwarded-For   $proxy_add_x_forwarded_for;
       proxy_set_header   X-Forwarded-Proto $scheme;
   }
   ```

2. **启用后端代理信任。** 确认请求经 Nginx 转发且 nu-server 收到 `X-Forwarded-For` 后，在 nu-server 的生产环境配置中设置 `PATTERN_TRUST_PROXY=true`。是否同步调整 `DIVINATION_TRUST_PROXY` 由用户决定。

3. **限制 8080 的访问。** 建议让 nu-server 的 8080 端口只监听 `127.0.0.1`，并检查 ECS 安全组与主机防火墙，不对公网放行 8080。

4. **构建并上传前端。** 在 Mac 上安装锁文件中的依赖。实际上传前确认 SSH 可用、远端目录存在且有写权限。默认目标为 `root@114.55.67.239:/var/www/tech-portfolio/`；`--dry-run` 只构建并打印 `dist` 体积，不连接服务器。

   ```bash
   npm ci
   ./deploy.sh --dry-run
   ./deploy.sh
   SERVER=deploy@example.com REMOTE_DIR=/var/www/tech-portfolio/ ./deploy.sh
   ```

   后两条命令都会上传，按实际目标择一执行。

5. **部署后端并注册计数应用。** 在 nu-server 仓库中运行其现有的 `./deploy.sh`，随后在目标生产数据库执行一次该仓库的 `sql/pattern_app.sql`。
