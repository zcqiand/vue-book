// AuthContext — Sprint 1 前端绑定契约的 Vue 实现（pinia defineStore，不是 provide/inject）。
//
// 契约（shared tsp/contracts/frontend-bind.tsp，TS 签名见 .state/decision-log.md §2.2）：
//   AuthState 4 态 FSM: idle → anonymous → awaiting_tenant → authenticated
//   行为: login / logout / refresh / switchTenant / hasPermission / onChange
//
// 实现要点（与 react 仓 auth-context.tsx 镜像）：
//   - pinia store 是状态真相；FSM 动作写成 store 外的模块级函数（$patch 推进状态），
//     与 react 版「模块级 store + Context 视图层」同构 — node 测试环境无需组件树即可驱动。
//   - FSM 转移（decision-log open_questions 留白，react 仓已落成显式表，此处镜像）：
//       idle        --hydrate()-->            anonymous | authenticated
//       anonymous   --login() 成功-->          authenticated（单租户/多租户无记忆自动选第一个，2026-09-23）| awaiting_tenant（空租户列表）
//       awaiting_tenant --switchTenant()-->    authenticated
//       authenticated --switchTenant()-->      awaiting_tenant（换租户走契约同路径）
//       *           --logout()-->              anonymous
//       authenticated --refresh() 401-->       anonymous
//   - 持久化 key 全部来自 TOKEN_STORAGE_KEYS 契约常量（lab.*）。
//   - permissions 缓存 TTL 5 分钟（decision-log §4 风险表约定），
//     switchTenant / logout 主动失效。

import { defineStore } from "pinia";
import {
  authGetCurrentUser,
  authGetPermissions,
  authLogin,
  authLogout,
  authRefresh,
  authSwitchTenant,
} from "@/api/endpoints/auth/auth";
import type {
  ErrorResponse,
  LoginRequest,
  LoginResponse,
  MyTenant,
  SwitchTenantRequest,
} from "@/api/endpoints/model";
import { TOKEN_STORAGE_KEYS, type AuthState, type UnsubscribeFn } from "@/api/contracts";
import { toApiError } from "@/api/http-client";

// ---------------------------------------------------------------------------
// pinia store — 状态真相
// ---------------------------------------------------------------------------

const IDLE: AuthState = { kind: "idle", value: { kind: "idle" } };
const ANON: AuthState = { kind: "anonymous", value: { kind: "anonymous" } };

const PERMISSIONS_TTL_MS = 5 * 60 * 1000;

export const useAuthStore = defineStore("auth", {
  state: () => ({
    authState: IDLE as AuthState,
  }),
  getters: {
    /** AuthContext 契约的 state 字段（避免消费方写 store.authState） */
    state(state): AuthState {
      return state.authState;
    },
  },
});

// ...（中间略）

// -- localStorage 读写（key 名锁在 TOKEN_STORAGE_KEYS）-----------------------

// 存储介质探测：优先 window.localStorage（浏览器），node 测试环境退裸 localStorage 全局。
// 与其判 window 不如直接探测介质本身 — SSR / vitest node env 都能走对。
function storageOf(): Storage | null {
  try {
    if (typeof window !== "undefined" && window.localStorage) return window.localStorage;
    if (typeof localStorage !== "undefined") return localStorage;
  } catch {
    // 访问 localStorage 本身抛异常（隐私模式）— 视为不可用
  }
  return null;
}

function readKey(key: string): string | null {
  const s = storageOf();
  if (!s) return null;
  try {
    return s.getItem(key);
  } catch {
    return null;
  }
}
function writeKey(key: string, value: string | null): void {
  const s = storageOf();
  if (!s) return;
  try {
    if (value === null) s.removeItem(key);
    else s.setItem(key, value);
  } catch {
    // 隐私模式等场景 localStorage 不可用 — 静默降级为会话内状态
  }
}

function persistTokens(resp: LoginResponse): void {
  writeKey(TOKEN_STORAGE_KEYS.accessToken, resp.token);
  if (resp.refreshToken) writeKey(TOKEN_STORAGE_KEYS.refreshToken, resp.refreshToken);
  else writeKey(TOKEN_STORAGE_KEYS.refreshToken, null);
}

function clearPersisted(): void {
  for (const key of Object.values(TOKEN_STORAGE_KEYS)) writeKey(key, null);
}

// ...（中间略）

// -- FSM 动作（模块级，store 只是暴露）--------------------------------------

export function isErrorResponse(v: unknown): v is ErrorResponse {
  return typeof v === "object" && v !== null && "code" in v && "message" in v;
}

/**
 * login 成功后的共同落位：remembered ?? single，多租户无记忆时自动选第一个
 *（2026-09-23 用户裁定，修 SSO 回调冻结：此前落 awaiting_tenant 死等已移除的
 * 选租户页，全新浏览器多租户登录必卡死；现与 hydrateAuth 的 currentTenantId
 * 兜底对称）。awaiting_tenant 仅剩空租户列表可达；switchTenant 换租户路径保留。
 */
async function settleLogin(resp: LoginResponse): Promise<void> {
  persistTokens(resp);
  const tenantId = readKey(TOKEN_STORAGE_KEYS.activeTenantId);
  const tenants: MyTenant[] = resp.tenants ?? [];
  sessionTenants = tenants;
  const remembered = tenants.find((t) => t.tenantId === tenantId);
  const single = tenants.length === 1 ? tenants[0] : undefined;
  const target = remembered ?? single ?? tenants[0];
  if (target) {
    writeKey(TOKEN_STORAGE_KEYS.activeTenantId, target.tenantId);
    const permissions = await fetchPermissions(resp.token).catch(() => [] as string[]);
    setState({
      kind: "authenticated",
      value: {
        kind: "authenticated",
        user: resp.user,
        tenant: target,
        permissions,
        tokenExpiresAt: Date.now() + 30 * 60 * 1000,
      },
    });
  } else {
    setState({
      kind: "awaiting_tenant",
      value: { kind: "awaiting_tenant", user: resp.user, tenants },
    });
  }
}

// ...（中间略）

async function doLogout(): Promise<void> {
  const token = readKey(TOKEN_STORAGE_KEYS.accessToken);
  if (token) {
    await authLogout({ token }).catch(() => undefined);
  }
  clearPersisted();
  invalidatePermissions();
  sessionTenants = [];
  setState(ANON);
}

// ...（中间略）

function currentState(): AuthState {
  return useAuthStore().authState;
}

function doHasPermission(perm: string): boolean {
  const s = currentState();
  return s.kind === "authenticated" ? s.value.permissions.includes(perm) : false;
}

// ...（中间略）