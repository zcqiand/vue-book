# 前提：已取得后端仓 lab-management-system-aspnetcore 并进入其目录，
#       且后端仓与共享工程仓 lab-management-system-shared 并列放在同一父目录下（下列 cd ../ 才成立）
# 1. 按 .env.example 准备环境变量（SERVER_PORT、数据库连接、JWT 签名等，
#    各项含义以仓内注释为准）
# 2. 数据准备：在配套共享工程仓 lab-management-system-shared 目录执行
#    （连接串用 postgresql:// URL 形态；详细参数以该仓 README 与脚本注释为准）
cd ../lab-management-system-shared
DATABASE_URL=<postgresql://连接串> npm run db:migrate
node scripts/seed-db.mjs
cd ../lab-management-system-aspnetcore
# 3. 还原依赖并启动服务，监听 :5204
dotnet restore && dotnet run --project src
# 4. 健康检查：另开一个终端
curl http://localhost:5204/health