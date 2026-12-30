# Vue from Basics to Project Practice - Code Listings

## 📖 Buy the Book · 购买本书

This repository is the companion code for the book. All editions & purchase links: **[https://author.xiangru.uk/books/vue](https://author.xiangru.uk/books/vue)**

- Kindle（繁體中文）: https://www.amazon.com/dp/B0H5XHQFK2

English | [日本語](README.ja.md) | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-TW.md) | [Deutsch](README.de.md) | [Español](README.es.md)

## About This Book

*Vue from Basics to Project Practice* is a systematic tutorial for beginners with no prior experience, pinned throughout to Vue 3.5.x + TypeScript 5.x: with the Composition API + `<script setup>` as the preferred paradigm, it takes you from your first line of code to two enterprise-grade production projects. The engineering stack covers everything in one place: Vite 6 for builds, Vue Router 4 for routing, Pinia for state management, Tailwind CSS 4 for styling, Vitest + Vue Test Utils for testing, and Nuxt 3 for SSR/SSG.

The 42 chapters are organized into four parts: the Basics part fills in the ES6+ prerequisite syntax and builds the reactivity mental model; the Advanced part covers components, slots, composables, and TypeScript integration in depth; the Comprehensive Skills part covers routing, state-management selection, forms, and testing; and the Project Practice part fully delivers two independent enterprise-grade projects — a Laboratory Information Management System (LIMS) and a SaaS unified identity management system — covering SSO authentication, RBAC permissions, and process state machines. The Options API is presented only briefly, as a point of comparison and for reading legacy code; readers stand on the right paradigm for the post-maintenance Vue 2 era from the very beginning.

If you have basic HTML/CSS and a little JavaScript experience and want to learn Vue systematically and become able to build enterprise-grade applications on your own, this book is for you: job seekers about to enter a frontend role or changing careers, backend and mobile engineers who need to fill in their Vue skills, students and trainees, and existing developers maintaining legacy Vue 2 projects who need to migrate to Vue 3.

## What Makes This Book Different

**First, paradigm-migration oriented.** The book uses the Composition API + `<script setup>` as the preferred paradigm throughout and explains the trade-offs against the Options API, helping readers break out of the no-longer-maintained Vue 2 paradigm instead of wavering between the two styles.

**Second, decision-oriented.** `ref` vs `reactive`, Pinia vs component state vs `provide/inject`, `computed` vs `method`, `watch` vs `watchEffect`, CSR vs SSR/Nuxt — every technical point comes with applicable scenarios and the rationale for choosing it, building a transferable decision-making framework for technology choices.

**Third, TypeScript throughout.** TypeScript is not an appendix-style chapter; once integrated, it runs through the code of every subsequent chapter, with `defineProps` generics and `vue-tsc` type checking becoming everyday engineering habits.

**Fourth, dual-stack comparative learning.** The two enterprise-grade projects reuse the same business requirements and API contracts as its sister volume *React from Basics to Project Practice*, with fully matching frontend architecture and production-grade code complexity, so you can learn by comparing the two stacks side by side.

## Case Repositories

| Repository | Description |
| :--- | :--- |
| [lab-management-system-vue](https://github.com/zcqiand/lab-management-system-vue) @ v0.3.40-20260925 | Vue 3.5 + TypeScript 5.7 + Vite 6 project, Pinia 2 for state management, @tanstack/vue-query for the data layer, an orval-generated API client, and a shadcn-vue (Reka UI) + Tailwind v4 interface |
| [saas-identity-platform-vue](https://github.com/zcqiand/saas-identity-platform-vue) @ v0.3.55-20260925 | Vue 3.5 + TypeScript 5.7 + Vite 6 project, Pinia 2 for state management, @tanstack/vue-query for the data layer, an orval (vue-query plugin) generated API client, and a shadcn-vue (Reka UI) + Tailwind v4 interface |

> The companion case repositories are standalone runnable projects with frozen tags and complete tests and CI — clone and run.

## About the Code Listings

All code listings in the book are collected in this directory, corresponding to the "代码清单 N-M" (Listing N-M) caption blocks in the manuscript.

### Environment

```bash
# The listings in this repo are .vue/.ts snippets; Node.js 20 LTS and npm are required. Recommended: scaffold a project with the create-vue CLI and run it there
npm create vue@latest my-app
cd my-app
npm install
# Copy the corresponding listing files from this repo's src/ into src/, then start the dev server to see the result
npm run dev
```

### Directory Structure

```
src/
├── 代码清单1-* … 代码清单42-*   # Chapters 1-42, 379 listing files in total (named 「代码清单N-M_ 描述.扩展名」, i.e. ListingN-M_description.ext)
└── extracted_code_manifest.json   # Index of all listings (title/lang/chapter_file/line/extracted_file/source)
```
