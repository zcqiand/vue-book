# lab-management-system-vue/.env.local（修改后需重启 dev server）
VITE_DEV_PORT=5203
VITE_API_BASE_URL=http://localhost:5204
VITE_API_MODE=aspnetcore
# SSO 跳转地址由案例一后端的 /api/auth/sso/authorize 端点下发（第 35 章链路），前端无需额外配置
# env 里另有 VITE_SAAS_BASE_URL（.env.example 默认 :5101），仅用于登录页脚展示 saas 平台地址，
# 如需对准案例二后端可手动改为 :5104，不改也不影响登录链路