import { computed, onMounted, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { receiptsGetReceipt } from "@/api/endpoints/receipts/receipts";
import type { FlowStatus, SampleReceipt } from "@/api/endpoints/model";
// ...（中间略）
const route = useRoute();
const router = useRouter();
const receipt = ref<SampleReceipt | null>(null);
// B6 加载态：首屏即视为加载中（首帧不渲染详情壳；refetch 时详情保持旧数据）
const loading = ref(true);
const error = ref<string | null>(null);
const previewOpen = ref(false);

const id = computed(() => String(route.params.id ?? ""));

async function fetchReceipt(): Promise<void> {
  if (!id.value) {
    // B6 修复 R1：loading 初值 true，id 缺失早退也必须落定，否则整页永久 PageLoading
    loading.value = false;
    return;
  }
  loading.value = true;
  error.value = null;
  try {
    const res = await receiptsGetReceipt(id.value);
    receipt.value = res.data;
  } catch (e) {
    error.value = e instanceof Error ? e.message : "加载失败";
  } finally {
    loading.value = false;
  }
}

onMounted(() => {
  void fetchReceipt();
});
watch(id, () => void fetchReceipt());