type PhaseStage = "review" | "approval" | "issuance" | "archived";

// ADR-0035 act 模式：每个阶段页提交/退回走自己的 stage act 端点。
const STAGE_ACT: Record<PhaseStage, typeof receiptsActFlowReview> = {
  review: receiptsActFlowReview,
  approval: receiptsActFlowApprove,
  issuance: receiptsActFlowIssuance,
  archived: receiptsActFlowArchived,
};

const PREV_STAGE: Record<PhaseStage, FlowStage> = {
  review: "data_entry",
  approval: "review",
  issuance: "approval",
  archived: "issuance",
};

// ...（中间略：按 props.stage 过滤的列表加载与多选状态）

async function batchSubmit(): Promise<void> {
  if (selected.value.size === 0) {
    if (typeof globalThis.alert === "function") globalThis.alert("请先选择接样单");
    return;
  }
  submitting.value = true;
  try {
    const res = await STAGE_ACT[props.stage]({
      ids: Array.from(selected.value),
      action: "submit",
      operator: currentOperator(),
    });
    const results = Array.isArray(res?.data) ? res.data : [];
    const failed = results.filter((r) => !r.ok);
    if (failed.length === 0) {
      // toast 替代品：直接 alert；Batch 2A 模板表达式作用域限制
      if (typeof globalThis.alert === "function")
        globalThis.alert(`${props.submitLabel}完成（${selected.value.size} 单）`);
    } else {
      if (typeof globalThis.alert === "function")
        globalThis.alert(`${failed.length} 单处理失败：${failed[0]?.message ?? ""}`);
    }
    await load();
  } catch (e) {
    if (typeof globalThis.alert === "function") globalThis.alert((e as Error).message);
  } finally {
    submitting.value = false;
  }
}

async function handleReturn(): Promise<void> {
  const t = returnTarget.value;
  if (!t) return;
  submitting.value = true;
  try {
    await STAGE_ACT[props.stage]({
      ids: [t.id],
      action: "return",
      operator: currentOperator(),
      reason: returnReason.value.trim() || undefined,
    });
    returnTarget.value = null;
    returnReason.value = "";
    await load();
  } catch (e) {
    if (typeof globalThis.alert === "function") globalThis.alert((e as Error).message);
  } finally {
    submitting.value = false;
  }
}