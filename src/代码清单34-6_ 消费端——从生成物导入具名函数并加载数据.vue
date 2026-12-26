import { computed, onMounted, reactive, ref } from "vue";
import {
  contractsCreateContract,
  contractsDeleteContract,
  contractsListContracts,
  contractsUpdateContract,
} from "@/api/endpoints/contracts/contracts";
import type { Contract, ContractStatus, ContractsListContractsParams } from "@/api/endpoints/model";
// ...（中间略）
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