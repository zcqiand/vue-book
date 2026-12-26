// 教学示意：反模式，勿模仿。真实模块一律消费 src/api/endpoints/** 的生成函数。
async function loadContracts(): Promise<any[]> {
  const res = await fetch("/api/contracts?page=1&pageSize=50"); // URL 手拼，契约漂移无感知
  const data = await res.json();
  return (data.items ?? []) as any[]; // as any 关掉类型检查，字段改名编译器沉默
}
// 调用方拿到 any[]：字段拼错、错误响应漏判，全部推迟到运行时才炸