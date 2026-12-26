type Props = Pick<
  ParamModelProps,
  "parameter" | "record" | "sampleId" | "config" | "readOnly" | "onChange"
>;

const props = defineProps<Props>();
const { parameter: param, record, sampleId, config, onChange, readOnly = false } = props;

const SIEVE_COLS_SAND = ["4.75mm", "2.36mm", "1.18mm", "0.60mm", "0.30mm", "0.15mm", "筛底"];
// ...（中间略：SIEVE_COLS_GRAVEL 为碎（卵）石的 12 个筛孔列）

const cfg = computed(
  () => (config ?? {}) as { sieveCount?: number; sampleRows?: number; gravel?: boolean },
);
const sieveCols = computed(() => (cfg.value.gravel ? SIEVE_COLS_GRAVEL : SIEVE_COLS_SAND));
const sieveCount = computed(() => sieveCols.value.length);
const sampleRows = computed(() => cfg.value.sampleRows ?? 2);

const initialRows = computed(() => {
  const parsed = parseResult(record?.result, sieveCount.value);
  if (parsed.rows.length > 0) return parsed.rows;
  return Array.from({ length: sampleRows.value }, () => ({
    retainedPct: Array(sieveCount.value).fill(0),
    totalBefore: 0,
    totalAfter: 0,
  }));
});

const rows = ref<Row[]>(initialRows.value);

watch(
  () => [sampleId, record?.result, sieveCount.value, sampleRows.value],
  () => {
    rows.value = initialRows.value;
  },
);

function updatePct(ri: number, ci: number, v: string) {
  if (readOnly) return;
  const num = v === "" ? 0 : Number(v);
  const v2 = Number.isFinite(num) ? num : 0;
  rows.value = rows.value.map((r, i) => {
    if (i !== ri) return r;
    const retainedPct = [...r.retainedPct];
    retainedPct[ci] = v2;
    return { ...r, retainedPct };
  });
}

function emit() {
  const persistedRows = rows.value.map((r) => {
    const cumulativePct = computeCumulative(r.retainedPct);
    return {
      ...r,
      cumulativePct,
      finenessModulus: computeFinenessModulus(cumulativePct, sieveCount.value),
    };
  });
  const result = JSON.stringify({
    rows: persistedRows,
    sieveCount: sieveCount.value,
    average: averageByCol(rows.value),
  });
  onChange({ result });
}