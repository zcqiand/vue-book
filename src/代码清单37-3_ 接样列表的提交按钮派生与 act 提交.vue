// 类型走 orval 生成物（src/api/endpoints/model）——SSOT 是 shared TypeSpec。
type FlowStage = SampleReceipt["flowStatus"];

const FLOW_STAGE_LABELS: Record<FlowStage, string> = {
  receiving: "接样中",
  task_assignment: "分配中",
  data_entry: "录入中",
  review: "审核中",
  approval: "批准中",
  issuance: "发放中",
  archived: "归档中",
  completed: "已归档",
};

// ...（中间略：列表加载与新建/编辑弹窗，同第 36 章）

async function handleSubmitReceipt(id: string): Promise<void> {
  submitting.value = id;
  try {
    // ADR-0035 act 模式：receiving 行的提交走 POST /api/receipts/receiving/act
    const res = await receiptsActFlowReceiving({
      ids: [id],
      action: "submit",
      operator: currentOperator(),
    });
    const results = Array.isArray(res?.data) ? res.data : [];
    const r = results[0];
    if (r?.ok) {
      await load();
    } else {
      alertError(r?.message ?? "提交失败");
    }
  } catch (e) {
    alertError((e as Error).message);
  } finally {
    submitting.value = null;
  }
}

<!-- ...（中间略） -->

            <TableCell class="space-x-1 px-4 py-2 text-right whitespace-nowrap">
              <Button
                v-if="r.flowStatus === 'receiving'"
                size="sm"
                variant="outline"
                :disabled="submitting === r.id"
                data-fn="M03.F01.I04"
                @click="handleSubmitReceipt(r.id)"
              >
                提交
              </Button>
              <Button size="sm" variant="outline" @click="openEdit(r)"> 编辑 </Button>
              <Button
                v-if="r.flowStatus === 'receiving'"
                variant="link"
                class="text-destructive hover:underline"
                data-fn="M03.F01.I03"
                @click="deleteTarget = r"
              >
                删除
              </Button>
            </TableCell>