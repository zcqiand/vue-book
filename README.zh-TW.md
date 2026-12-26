# Vue從入門到專案實踐 - 程式碼清單

[English](README.md) | [日本語](README.ja.md) | [简体中文](README.zh-CN.md) | 繁體中文 | [Deutsch](README.de.md) | [Español](README.es.md)

## 關於本書

《Vue 從入門到專案實踐》是一本全程鎖定 Vue 3.5.x + TypeScript 5.x 的零基礎系統教程：以 Composition API + `<script setup>` 為首選正規化，帶你從第一行程式碼走到兩個企業級生產專案。工程棧一站式覆蓋 Vite 6 構建、Vue Router 4 路由、Pinia 狀態管理、Tailwind CSS 4 樣式、Vitest + Vue Test Utils 測試與 Nuxt 3 SSR/SSG。

全書 42 章按四卷展開：基礎篇補齊 ES6+ 前置語法並建立響應式心智模型；進階篇講透元件、插槽、組合式函式與 TypeScript 整合；綜合能力篇覆蓋路由、狀態選型、表單與測試；專案實戰篇完整交付兩個相互獨立的企業級專案——實驗室管理系統（LIMS）與 SaaS 統一身份管理系統，覆蓋 SSO 認證、RBAC 許可權與流程狀態機。Options API 僅作為「對照與舊程式碼閱讀」簡要呈現，讀者從一開始就站在 Vue 2 停止維護之後的正確正規化上。

如果你有基礎 HTML/CSS 和少量 JavaScript 經驗，希望系統學習 Vue 並具備獨立開發企業級應用的能力，這本書適合你：即將進入前端崗位或正在轉行的求職者、需要補齊 Vue 技能的後端與移動端工程師、在校學生與培訓學員，以及正在維護 Vue 2 老專案、需要遷移到 Vue 3 的存量開發者。

## 本書特點

**第一，正規化遷移導向。** 全程以 Composition API + `<script setup>` 為首選正規化，講清相對 Options API 的取捨，幫讀者跳出已停止維護的 Vue 2 舊正規化，不在兩套寫法之間搖擺。

**第二，決策導向。** `ref` vs `reactive`、Pinia vs 元件狀態 vs `provide/inject`、`computed` vs `method`、`watch` vs `watchEffect`、CSR vs SSR/Nuxt——每個技術點都配適用場景與選擇理由，建立可遷移的選型決策框架。

**第三，TypeScript 全程貫穿。** TypeScript 不是附錄式的一章，而是整合之後貫穿後續每一章的程式碼，`defineProps` 泛型與 `vue-tsc` 型別檢查成為日常工程習慣。

**第四，雙棧對照學習。** 兩個企業級專案複用姊妹篇《React 從入門到專案實踐》同款的業務需求與介面契約，前端架構與生產級程式碼複雜度完全對等，可雙棧對照學習。

## 案例倉庫

| 倉庫名 | 說明 |
| :--- | :--- |
| [lab-management-system-vue](https://github.com/zcqiand/lab-management-system-vue) @ v0.3.40-20260925 | Vue 3.5 + TypeScript 5.7 + Vite 6 工程，Pinia 2 狀態管理，@tanstack/vue-query 資料層，orval 生成的 API client，shadcn-vue（Reka UI）+ Tailwind v4 介面 |
| [saas-identity-platform-vue](https://github.com/zcqiand/saas-identity-platform-vue) @ v0.3.55-20260925 | Vue 3.5 + TypeScript 5.7 + Vite 6 工程，Pinia 2 狀態管理，@tanstack/vue-query 資料層，orval（vue-query 外掛）生成的 API client，shadcn-vue（Reka UI）+ Tailwind v4 介面 |

> 配套案例倉庫為獨立可跑工程，已凍結 tag，含完整測試與 CI，clone 即跑。

## 程式碼清單說明

本書所有程式碼清單均收錄於本目錄，對應書稿中「程式碼清單 N-M」標題塊。

### 執行環境

```bash
# 本仓代码清单为 .vue/.ts 片段，需 Node.js 20 LTS 与 npm；建议用 create-vue 脚手架建工程运行
npm create vue@latest my-app
cd my-app
npm install
# 将本仓 src/ 下对应的代码清单文件复制进 src/ 后，启动开发服务器查看效果
npm run dev
```

### 目錄結構

```
src/
├── 代码清单1-* … 代码清单42-*   # 第 1-42 章，共 413 个清单文件（命名「代码清单N-M_ 描述.扩展名」）
└── extracted_code_manifest.json   # 全部清单索引（title/lang/chapter_file/line/extracted_file/source）
```
