<script setup lang="ts">
// 教学示意：本片段非仓库源码摘录，展示 orval 以 client: "vue-query"
// 模式生成 hooks 的标准用法；真实仓库亦可直接用具名函数 + onMounted。
// 注意：生成的具名函数基于 axios，返回 AxiosResponse 包裹层，
// queryFn 里先取 .data 解包，data.value 拿到的才是业务数据。
import { computed } from "vue";
import { useQuery } from "@tanstack/vue-query";
import {
  contractsListContracts,
  type ContractsListContractsParams,
} from "@/api/endpoints/contracts/contracts";

const props = defineProps<{ params: ContractsListContractsParams }>();

// queryKey 带上筛选参数：参数变化自动重新拉取，相同 key 命中缓存。
// data / isLoading / error 都是 ref，模板里自动解包，脚本中要 .value。
const { data, isLoading, error } = useQuery({
  queryKey: ["contracts", props.params],
  queryFn: async () => (await contractsListContracts(props.params)).data,
});

const items = computed(() => data.value?.items ?? []);
</script>

<template>
  <p v-if="isLoading">加载中…</p>
  <p v-else-if="error">加载失败：{{ error.message }}</p>
  <ul v-else>
    <li v-for="c in items" :key="c.id">{{ c.contractCode }}</li>
  </ul>
</template>