// 教学示意：反模式，勿模仿。
const TRANSITIONS: Record<string, string[]> = {
  receiving: ["task_assignment"],
  task_assignment: ["data_entry", "receiving"],
  // ……前端把后端的转移规则整表抄了一份
};

function canSubmit(status: string, role: string): boolean {
  if (status === "receiving" && role === "检测员") return true;
  if (status === "task_assignment" && role === "调度员") return true;
  // 每加一个阶段、每改一条规则，前端都要跟着发版
  return false;
}