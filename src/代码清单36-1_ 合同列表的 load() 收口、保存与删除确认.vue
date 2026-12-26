// 类型走 orval 生成物（src/api/endpoints/model）——SSOT 是 shared TypeSpec。
const items = ref<Contract[]>([]);
const status = ref<ContractStatus | "__all__">("__all__");
const keyword = ref("");
const mode = ref<Mode>({ kind: "idle" });
const loading = ref(true);
const deleteTarget = ref<Contract | null>(null);
// B6 加载态：首载未到齐前整页 PageLoading（列表为空且仍在加载才门控）
const showPageLoading = computed(() => loading.value && items.value.length === 0);

async function load(): Promise<void> {
  loading.value = true;
  try {
    // status.value === "__all__" 是 reka-ui 替代 raw <select value=""> 的 sentinel；
    // 空字符串 SelectItem 在 reka-ui 是禁用值（保留给 placeholder），所以走 __all__。
    const apiStatus = status.value === "__all__" ? "" : status.value;
    const params: ContractsListContractsParams = {
      ...(apiStatus ? { status: apiStatus } : {}),
      ...(keyword.value ? { keyword: keyword.value } : {}),
      page: 1,
      pageSize: 50,
    };
    const res = await contractsListContracts(params);
    items.value = Array.isArray(res.data?.items) ? res.data.items : [];
  } finally {
    loading.value = false;
  }
}

// ...（中间略）

async function submitForm(): Promise<void> {
  try {
    if (mode.value.kind === "create") {
      await contractsCreateContract({ ...form });
    } else if (mode.value.kind === "edit") {
      const id = (mode.value as { kind: "edit"; id: string }).id;
      await contractsUpdateContract(id, { ...form });
    }
    closeDialog();
    await load();
  } catch (e) {
    alertError((e as Error).message);
  }
}
</script>

<!-- ...（中间略） -->

<ConfirmDialog
  :open="deleteTarget !== null"
  title="删除合同"
  :message="deleteTarget ? `确认删除合同 ${deleteTarget.contractCode}？此操作不可撤销。` : ''"
  @confirm="
    async () => {
      if (!deleteTarget) return;
      const t = deleteTarget;
      deleteTarget = null;
      try {
        await contractsDeleteContract(t.id);
        await load();
      } catch (e) {
        alertError((e as Error).message);
      }
    }
  "
  @cancel="deleteTarget = null"
/>