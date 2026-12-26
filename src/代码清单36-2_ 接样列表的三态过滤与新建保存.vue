// flowFilter "__all__" 是 reka-ui 替代 raw <select value=""> 的 sentinel（reka-ui
// SelectItem 不允许 value=""，保留给 placeholder）；load() 只认 receiving /
// submitted，所以 "__all__" 天然翻译成「不下发 flowStatus」。
const flowFilter = ref<FlowFilter>("__all__");
const keyword = ref("");

async function load(): Promise<void> {
  loading.value = true;
  try {
    const params: ReceiptsListReceiptsParams = { page: 1, pageSize: 50 };
    if (flowFilter.value === "receiving") params.flowStatus = "receiving";
    if (flowFilter.value === "submitted") params.flowStatus = "task_assignment";
    if (keyword.value) params.keyword = keyword.value;
    const res = await receiptsListReceipts(params);
    items.value = Array.isArray(res.data?.items) ? res.data.items : [];
  } finally {
    loading.value = false;
  }
}

// ...（中间略）

async function handleCreate(): Promise<void> {
  mode.value = { kind: "idle" };
  try {
    await receiptsCreateReceipt({
      ...form,
      // GAP：表单没有合同选择器，契约 contractId 必填——占位待合同下拉补齐（见迁移报告）
      contractId: "placeholder-contract",
      receivedBy: currentOperator(),
    });
    await load();
  } catch (e) {
    alertError((e as Error).message);
  }
}
</script>

<!-- ...（中间略） -->

      <Select v-model="flowFilter" data-fn="M03.F03.I15">
        <SelectTrigger aria-label="流程状态筛选" class="w-40">
          <SelectValue placeholder="全部状态" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="__all__">全部状态</SelectItem>
          <SelectItem value="receiving">接样中</SelectItem>
          <SelectItem value="submitted">已提交</SelectItem>
        </SelectContent>
      </Select>

<!-- ...（中间略：编辑弹窗与新建同构） -->

        <div class="grid grid-cols-2 gap-3 max-h-[60vh] overflow-y-auto">
          <div>
            <Label for="receipt-create-code" class="text-xs">委托书编号 *</Label>
            <Input id="receipt-create-code" v-model="form.commissionCode" class="w-full mt-1" />
          </div>
          <div>
            <Label for="receipt-create-date" class="text-xs">委托日期 *</Label>
            <Input
              id="receipt-create-date"
              v-model="form.commissionDate"
              type="date"
              class="w-full mt-1"
            />
          </div>
          <!-- ...（中间略：检测类别 / 样品来源 Select 与报告类别编码，同样 v-model 绑 form） -->
        </div>
        <DialogFooter class="mt-4 gap-2">
          <Button variant="outline" @click="mode = { kind: 'idle' }">取消</Button>
          <Button variant="default" class="bg-info hover:bg-info/90" @click="handleCreate()">
            保存
          </Button>
        </DialogFooter>