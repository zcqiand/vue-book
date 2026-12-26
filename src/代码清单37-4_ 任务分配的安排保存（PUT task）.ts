function openAssign(r: SampleReceipt): void {
  assignTarget.value = r;
  assigneeName.value = r.assigneeName ?? "";
  plannedTestDate.value = r.plannedTestDate ?? new Date().toISOString().slice(0, 10);
}

async function handleSave(): Promise<void> {
  const t = assignTarget.value;
  if (!t) return;
  saving.value = true;
  try {
    await receiptsAssignTask(t.id, {
      assigneeName: assigneeName.value.trim(),
      assigneeId: assigneeName.value.trim() ? `u-${assigneeName.value.trim()}` : undefined,
      plannedTestDate: plannedTestDate.value,
    });
    assignTarget.value = null;
    await load();
  } catch (e) {
    if (typeof globalThis.alert === "function") globalThis.alert((e as Error).message);
  } finally {
    saving.value = false;
  }
}