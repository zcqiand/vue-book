import { computed, ref, shallowRef } from "vue";

// 大列表只渲染可见区间：数据按页整体替换，DOM 只画滚到的位置
const members = shallowRef<MemberUserRow[]>([]);
const scrollTop = ref(0);
const ITEM_HEIGHT = 48; // 每行固定高度（px）
const VIEWPORT = 480;   // 视口高度（px）
const OVERSCAN = 4;     // 上下各多渲染 4 行缓冲，避免滚动边缘空白

const totalHeight = computed(() => members.value.length * ITEM_HEIGHT);
const startIndex = computed(() =>
  Math.max(0, Math.floor(scrollTop.value / ITEM_HEIGHT) - OVERSCAN),
);
const visibleCount = computed(
  () => Math.ceil(VIEWPORT / ITEM_HEIGHT) + 2 * OVERSCAN,
);
const visibleItems = computed(() =>
  members.value.slice(startIndex.value, startIndex.value + visibleCount.value),
);
const offsetY = computed(() => startIndex.value * ITEM_HEIGHT);