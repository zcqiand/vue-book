const isCement = computed(() => entryTarget.value?.categoryCode === "cement");

function onParamChange(patch: Partial<TestRecord>): void {
  if (!selectedSampleId.value || !activeParamCode.value) return;
  const key = `${selectedSampleId.value}#${activeParamCode.value}`;
  records[key] = {
    ...(records[key] ?? ({} as TestRecord)),
    id: records[key]?.id ?? "",
    sampleId: selectedSampleId.value,
    parameterCode: activeParamCode.value,
    ...patch,
  } as TestRecord;
}
</script>

<!-- ...（中间略） -->

        <div class="mt-3">
          <template v-if="activeParam && isCement">
            <CementCompressCard
              :parameter="activeParam"
              :record="activeRec"
              :sample-id="selectedSampleId"
              :standards="[]"
              :std-params="[]"
              :tech-reqs="[]"
              :config="undefined"
              :on-change="onParamChange"
            />
          </template>
          <template v-else-if="activeParam">
            <DefaultParamCard
              :parameter="activeParam"
              :record="activeRec"
              :sample-id="selectedSampleId"
              :standards="[]"
              :std-params="[]"
              :tech-reqs="[]"
              :config="undefined"
              :on-change="onParamChange"
            />
          </template>
          <div v-else class="border rounded p-4 text-sm text-muted-foreground">
            暂无可用检测参数
          </div>
        </div>