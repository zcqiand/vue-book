const history = computed(() =>
  [...(receipt.value?.flowHistory ?? [])].sort((a, b) => b.at.localeCompare(a.at)),
);

<!-- ...（中间略） -->

      <!-- @entry M03.F09.I02 流程历史时间线（按 at 倒序） -->
      <div data-fn="M03.F09.I02" class="bg-white rounded shadow p-4">
        <h3 class="text-base font-semibold mb-3">流程历史</h3>
        <div v-if="history.length === 0" class="py-4 text-center text-sm text-muted-foreground">
          （暂无流程操作记录）
        </div>
        <ol v-else class="space-y-2">
          <li
            v-for="(h, i) in history"
            :key="i"
            class="flex items-center gap-3 border-l-2 border pl-3"
          >
            <span class="text-xs text-muted-foreground">{{ h.at }}</span>
            <span class="font-medium">
              {{ h.action === "submit" ? "提交" : h.action === "return" ? "退回" : "撤回" }}
            </span>
            <span class="text-sm text-muted-foreground">
              {{ FLOW_STAGE_LABELS[h.from] }} → {{ FLOW_STAGE_LABELS[h.to] }}
            </span>
            <span class="text-xs text-muted-foreground">操作人：{{ h.operator }}</span>
            <span v-if="h.reason" class="text-xs text-muted-foreground">备注：{{ h.reason }}</span>
          </li>
        </ol>
      </div>