# Vue 基礎からプロジェクト実践まで - コードリスト

[English](README.md) | 日本語 | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-TW.md) | [Deutsch](README.de.md) | [Español](README.es.md)

## 本書について

『Vue 基礎からプロジェクト実践まで』は、Vue 3.5.x + TypeScript 5.x に全編を通して固定した、ゼロから学べる体系的なチュートリアルです。Composition API + `<script setup>` を第一のパラダイムとし、最初の 1 行のコードから 2 つのエンタープライズ級プロジェクトまで読者を導きます。エンジニアリングスタックは、Vite 6 によるビルド、Vue Router 4 によるルーティング、Pinia による状態管理、Tailwind CSS 4 によるスタイリング、Vitest + Vue Test Utils によるテスト、Nuxt 3 による SSR/SSG まで、ワンストップでカバーしています。

全 42 章は 4 つのパートで展開します。基礎編では ES6+ の前提構文を補い、リアクティブのメンタルモデルを構築します。発展編ではコンポーネント、スロット、コンポーザブル、TypeScript との統合を徹底的に解説します。総合能力編ではルーティング、状態管理の選定、フォーム、テストをカバーします。プロジェクト実践編では、実験室管理システム（LIMS）と SaaS 統合アイデンティティ管理システムという、互いに独立した 2 つのエンタープライズ級プロジェクトを完全に納品し、SSO 認証、RBAC 権限、プロセスのステートマシンを網羅します。Options API は「対照と旧コードの読解」として簡潔に紹介するにとどめ、読者は最初から Vue 2 のサポート終了後の正しいパラダイムに立つことができます。

HTML/CSS の基礎と少量の JavaScript の経験があり、Vue を体系的に学習し、エンタープライズ級アプリケーションを独力で開発できる力を身につけたい方に、本書は適しています。フロントエンドの職に就く直前の方や転職中の求職者、Vue スキルを補いたいバックエンド・モバイルエンジニア、在校生と研修生、そして Vue 2 の旧プロジェクトを保守し Vue 3 への移行が必要な既存の開発者に最適です。

## 本書の特徴

**第一に、パラダイム移行志向です。** 全編を通して Composition API + `<script setup>` を第一のパラダイムとし、Options API とのトレードオフを明確に解説します。読者がサポート終了した Vue 2 の旧パラダイムから抜け出し、2 つの書き方の間で揺れ動かないよう導きます。

**第二に、意思決定志向です。** `ref` vs `reactive`、Pinia vs コンポーネント状態 vs `provide/inject`、`computed` vs `method`、`watch` vs `watchEffect`、CSR vs SSR/Nuxt——すべての技術ポイントに適用シーンと選択理由を添え、応用の効く選定の意思決定フレームワークを構築します。

**第三に、TypeScript を全編で貫きます。** TypeScript は付録のような 1 章ではなく、統合以降のすべての章のコードに貫かれています。`defineProps` のジェネリクスと `vue-tsc` による型チェックが日常のエンジニアリング習慣になります。

**第四に、2 スタックの対照学習です。** 2 つのエンタープライズ級プロジェクトは、姉妹書『React 基礎からプロジェクト実践まで』と同じ業務要件と API 契約を再利用し、フロントエンドアーキテクチャと本番級コードの複雑さも完全に対等です。2 つのスタックを対照しながら学習できます。

## ケースリポジトリ

| リポジトリ名 | 説明 |
| :--- | :--- |
| [lab-management-system-vue](https://github.com/zcqiand/lab-management-system-vue) @ v0.3.40-20260925 | Vue 3.5 + TypeScript 5.7 + Vite 6 プロジェクト。Pinia 2 による状態管理、@tanstack/vue-query のデータ層、orval 生成の API client、shadcn-vue（Reka UI）+ Tailwind v4 の UI |
| [saas-identity-platform-vue](https://github.com/zcqiand/saas-identity-platform-vue) @ v0.3.55-20260925 | Vue 3.5 + TypeScript 5.7 + Vite 6 プロジェクト。Pinia 2 による状態管理、@tanstack/vue-query のデータ層、orval（vue-query プラグイン）生成の API client、shadcn-vue（Reka UI）+ Tailwind v4 の UI |

> 同梱のケースリポジトリは独立して実行可能なプロジェクトで、タグはフリーズ済みです。完全なテストと CI を含み、clone すればすぐに動かせます。

## コードリストについて

本書のすべてのコードリストは本ディレクトリに収録されており、原稿中の「代码清单 N-M」の見出しブロックに対応しています。

### 実行環境

```bash
# 本リポジトリのコードリストは .vue/.ts のスニペットです。Node.js 20 LTS と npm が必要です。create-vue のスキャフォールドでプロジェクトを作成して実行することを推奨します
npm create vue@latest my-app
cd my-app
npm install
# 本リポジトリの src/ 配下にある該当するコードリストファイルを src/ にコピーした後、開発サーバーを起動して動作を確認します
npm run dev
```

### ディレクトリ構造

```
src/
├── 代码清单1-* … 代码清单42-*   # 第 1-42 章、合計 413 個のリストファイル（命名は「代码清单N-M_ 説明.拡張子」）
└── extracted_code_manifest.json   # 全リストのインデックス（title/lang/chapter_file/line/extracted_file/source）
```
