# 1. create-vue 脚手架初始化（交互勾选：TypeScript 是、JSX 否、
#    Vue Router 是、Pinia 是、Vitest 是、E2E 否、ESLint/Prettier 是。
#    选 Pinia 是因为客户端状态与服务端状态分层管理，本仓 Pinia 只管
#    登录态等客户端状态，服务端数据交给 Vue Query）
npm create vue@latest lab-management-system-vue
cd lab-management-system-vue
npm i

# 2. Tailwind v4 接入。v4 是 CSS-first 设计：不再需要 tailwind.config.js，
#    配置全部收敛到入口 CSS 的 @theme 与 Vite 插件里，工具链少一层
npm install tailwindcss @tailwindcss/vite

# vite.config.ts 注册插件（v4 走 Vite 插件而非 PostCSS，构建期直接生效）：
#   import tailwindcss from "@tailwindcss/vite"
#   import tsconfigPaths from "vite-tsconfig-paths"
#   plugins: [vue(), tailwindcss(), tsconfigPaths()]
#   （tsconfigPaths 做 @ 别名解析，案例仓实际注册了这一项）
# 入口 CSS（src/index.css）首行引入（替代 v3 的 @tailwind 三行指令）：
#   @import "tailwindcss";

# 3. shadcn-vue 初始化（选 Reka UI 组件底座 + Tailwind v4 +
#    组件目录 src/components/ui；组件源码直接生成进仓库，可改可审，
#    这是选 shadcn-vue 而非封闭组件库的核心原因）
npx shadcn-vue@latest init

# 4. 按需添加基础组件（用到哪个加哪个，避免全量组件进仓库）
npx shadcn-vue@latest add button dialog table select input label