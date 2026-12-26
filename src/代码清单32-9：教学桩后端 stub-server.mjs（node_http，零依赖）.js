// 教学桩后端：node stub-server.mjs 启动，仅作练习教具
// 真实项目开发期直连真后端，不在应用内维护这类固定响应
import { createServer } from 'node:http'

// 与练习一真实接口同形的用户数据：字段名、类型保持一致
const users = [
  { id: 1, username: 'demo' },
  { id: 2, username: 'alice' }
]

createServer((req, res) => {
  // 解析查询参数：?status=500 时返回失败分支，其余一律按成功处理
  const url = new URL(req.url, 'http://localhost:3001')
  const status = Number(url.searchParams.get('status') ?? 200)

  res.setHeader('Content-Type', 'application/json')

  if (status === 500) {
    res.statusCode = 500
    res.end(JSON.stringify({ code: 500, data: null, message: '服务器内部错误' }))
    return
  }

  res.statusCode = 200
  res.end(JSON.stringify({ code: 200, data: users, message: 'success' }))
}).listen(3001, () => {
  console.log('stub backend listening on http://localhost:3001')
})