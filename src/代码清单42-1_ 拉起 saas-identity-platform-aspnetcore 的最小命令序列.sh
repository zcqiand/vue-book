# 前提：已取得后端仓 saas-identity-platform-aspnetcore 并进入其目录，
#       且与共享工程仓 saas-identity-platform-shared 并列放在同一父目录下（下列 cd ../ 才成立）
# 1. 按 .env.example 备好数据库连接、JWT 签名等环境变量并在终端会话中设置好（规矩与第 38 章相同）
# 2. 数据准备：在配套共享工程仓 saas-identity-platform-shared 目录执行（以该仓 README 为准）
cd ../saas-identity-platform-shared
DATABASE_URL=<postgresql://连接串> npm run db:migrate
node scripts/seed-db.mjs
cd ../saas-identity-platform-aspnetcore
# 3. 还原依赖并启动服务，监听 :5104
dotnet restore && dotnet run --project src
# 4. 健康检查：另开一个终端
curl http://localhost:5104/health