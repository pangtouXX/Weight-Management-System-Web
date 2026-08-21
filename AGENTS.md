# AGENTS.md

本文件用于指导后续代理在本项目中协作开发。改动前请先阅读本文件，并结合相关源码确认当前实现，不要只依赖假设。

## 项目概览

- 项目类型：体重管理系统前端。
- 技术栈：Vue 3、Vite、Pinia、Vue Router、Element Plus、ECharts。
- 包管理：当前仓库包含 `package-lock.json`，优先使用 npm。
- 入口文件：`src/main.js`。
- 路由入口：`src/router/index.js`，路由守卫在 `src/router/permission.js`。
- 全局样式：`src/style.css`。

## 常用命令

- 安装依赖：`npm install`
- 本地开发：`npm run dev`
- 生产构建：`npm run build`
- 本地预览构建产物：`npm run preview`

目前没有配置 lint、format 或 test 脚本。完成代码改动后，至少运行 `npm run build` 验证项目能正常打包。

## 目录约定

- `src/views/`：页面级组件。
- `src/layout/`：应用主布局。
- `src/router/`：静态路由、路由实例和权限守卫。
- `src/store/modules/`：Pinia 模块。
- `src/api/`：接口调用层；当前实现以 mock 数据为主。
- `src/utils/`：通用工具，例如 token 读写、后端路由转换。
- `public/`：静态资源。

## 编码和风格

- 优先沿用现有 Vue 单文件组件结构，新增页面使用 `<script setup>`。
- 路径别名 `@` 指向 `src`，新增导入优先使用该别名。
- UI 组件优先使用 Element Plus，避免引入新的 UI 库。
- 状态管理使用 Pinia，按业务模块放在 `src/store/modules/`。
- 样式优先放在组件 scoped style 或 `src/style.css` 中，避免无关全局样式污染。
- 保持页面布局朴素、清晰，适合后台管理系统使用；不要做营销页式的大幅装饰布局。

## 路由和权限

- `constantRoutes` 存放无需后端下发的基础路由。
- 登录白名单目前在 `src/router/permission.js` 的 `whiteList` 中维护。
- 登录后通过 `useUserStore().getInfo()` 获取用户信息，再通过 `usePermissionStore().generateRoutes()` 生成并添加动态路由。
- 动态路由组件字符串由 `src/utils/router.js` 的 `loadView()` 映射到 `src/views/**/*.vue`。
- 新增受保护页面时，确认它应放入静态路由还是后端动态路由数据中。

## 认证和接口

- token 存储 key 是 `Admin-Token`，封装在 `src/utils/auth.js`。
- `src/api/login.js` 和 `src/api/menu.js` 当前返回 mock 数据，不要误认为已经接入真实后端。
- 如果接入真实接口，应集中改造 `src/api/`，并保留 store 和页面层的职责边界。
- 登录、登出、用户信息加载逻辑集中在 `src/store/modules/user.js`。

## 已知注意事项

- 多个 Vue 文件中的中文文案显示为乱码，可能是历史编码问题。修改相关文件时，请检查文案和模板标签是否正常闭合。
- `src/views/login/dialog/registration.vue` 中存在多处疑似模板字符串或标签损坏，处理注册功能前应先修复该组件的模板有效性。
- `dist/` 和 `node_modules/` 是生成/依赖目录，通常不要手动编辑。
- 当前仓库里有一个空的 `AGENTS.mk` 和空的 `.agents/` 目录；除非用户明确要求，不要删除这些文件或目录。

## 交付要求

- 改动应尽量小而聚焦，避免顺手重构无关模块。
- 修改用户可见页面后，应在桌面和窄屏宽度下检查布局不重叠、不溢出。
- 修改路由、认证、store 或接口层后，应手动走通登录、跳转和退出流程。
- 提交前说明运行过的验证命令；如果无法验证，明确说明原因。
