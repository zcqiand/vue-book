import { computed, onMounted, reactive, ref } from "vue";
import {
  receiptsActFlowReceiving,
  receiptsCreateReceipt,
  receiptsDeleteReceipt,
  receiptsListReceipts,
  receiptsUpdateReceipt,
} from "@/api/endpoints/receipts/receipts";
import type { ReceiptsListReceiptsParams, SampleReceipt } from "@/api/endpoints/model";
import { currentOperator } from "@/lib/flow-operator";
// ...（中间略）
// 两个弹窗（新建 / 编辑）共用的下拉选项，避免 6 处字面量各自漂移。
const TEST_CATEGORIES = ["委托检验", "监督检验", "仲裁检验"] as const;
const SAMPLE_SOURCES = ["施工送检", "监督抽检", "委托送样"] as const;