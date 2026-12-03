# Public Homepage Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the login-only unauthenticated screen with a responsive public homepage for the “学科竞赛综合服务系统” while preserving all existing authentication and logged-in workspace behavior.

**Architecture:** Add a small public-home module under `src/public/`: typed copy and entry rules, a presentational public homepage, and an authentication panel that emits existing actions back to `App.vue`. `App.vue` remains the owner of API calls and session state; the new components only render props and emit events. Public CSS is isolated in its own stylesheet and imported by `main.ts`.

**Tech Stack:** Vue 3 `<script setup>`, TypeScript, Element Plus, Node built-in test runner, Vite.

## Global Constraints

- The customer-facing product name is exactly “学科竞赛综合服务系统”.
- The English auxiliary name is “Competition Service Hub”.
- Customer-facing UI must not display “Spring Boot”, “Vue”, database, deployment, or framework details.
- The public homepage must include core features, team flow, privacy protection, and a footer.
- Existing login, registration, password reset, authentication, role checks, and workspace behavior must remain intact.
- Public navigation and feature links must not trigger protected data requests while logged out.
- Layout must remain usable without overlap at widths down to 320 pixels.

---

### Task 1: Public Copy and Entry Rules

**Files:**
- Create: `competition-hub/src/public/publicHome.ts`
- Create: `competition-hub/src/public/publicHome.test.mjs`

**Interfaces:**
- Produces: `PUBLIC_HOME_COPY`, `PUBLIC_FEATURES`, `TEAM_FLOW`, `PRIVACY_ITEMS`, and `resolvePublicEntryAction(isLoggedIn: boolean): 'workspace' | 'auth'`.
- Consumed by: `PublicHome.vue` and `App.vue`.

- [x] **Step 1: Write the failing tests**

```js
import assert from 'node:assert/strict'
import test from 'node:test'
import {
  PUBLIC_FEATURES,
  PUBLIC_HOME_COPY,
  PRIVACY_ITEMS,
  TEAM_FLOW,
  resolvePublicEntryAction,
} from './publicHome.ts'

test('uses the approved customer-facing product identity', () => {
  assert.equal(PUBLIC_HOME_COPY.productName, '学科竞赛综合服务系统')
  assert.equal(PUBLIC_HOME_COPY.productNameEn, 'Competition Service Hub')
  const customerCopy = JSON.stringify({ PUBLIC_HOME_COPY, PUBLIC_FEATURES, TEAM_FLOW, PRIVACY_ITEMS })
  assert.doesNotMatch(customerCopy, /Spring Boot|Vue|MySQL|Redis/i)
})

test('describes every approved public section', () => {
  assert.deepEqual(PUBLIC_FEATURES.map(item => item.title), ['竞赛资源库', '经验博客', '竞赛沙龙', '隐私组队'])
  assert.equal(TEAM_FLOW.length, 3)
  assert.ok(PRIVACY_ITEMS.length >= 4)
})

test('routes guests to auth and signed-in users to the workspace', () => {
  assert.equal(resolvePublicEntryAction(false), 'auth')
  assert.equal(resolvePublicEntryAction(true), 'workspace')
})
```

- [x] **Step 2: Run tests to verify they fail**

Run: `node --experimental-strip-types --test src/public/publicHome.test.mjs`

Expected: FAIL because `publicHome.ts` does not exist.

- [x] **Step 3: Add the typed public content and entry helper**

```ts
export const PUBLIC_HOME_COPY = {
  productName: '学科竞赛综合服务系统',
  productNameEn: 'Competition Service Hub',
  eyebrow: '面向高校师生的一站式竞赛服务平台',
  title: '连接竞赛资源、经验交流与团队协作',
  description: '面向高校师生的一站式学科竞赛综合服务系统，整合资源共享、经验博客、沙龙预约与隐私组队，为赛前准备、参赛协作和经验沉淀提供完整支持。',
} as const

export const PUBLIC_FEATURES = [
  { key: 'resources', title: '竞赛资源库', description: '集中沉淀赛题、模板、备赛资料和优秀作品，支持分类检索与审核。' },
  { key: 'blog', title: '经验博客', description: '分享参赛复盘、技术路线与避坑经验，让高质量内容持续流动。' },
  { key: 'salon', title: '竞赛沙龙', description: '查看公开活动并预约交流，连接学长学姐、指导老师和参赛同学。' },
  { key: 'teams', title: '隐私组队', description: '按技能与需求匹配候选队友，双方确认后才开放必要联系方式。' },
] as const

export const TEAM_FLOW = [
  { step: '01', title: '完善竞赛画像', description: '补充能力方向、参赛目标和组队需求。' },
  { step: '02', title: '发现合适队友', description: '发布需求或浏览经过隐私处理的候选信息。' },
  { step: '03', title: '双向确认联系', description: '双方确认后开放必要信息并进入团队协作。' },
] as const

export const PRIVACY_ITEMS = [
  '个人信息按使用场景分级展示',
  '联系方式不在公共页面直接公开',
  '组队申请需要双方确认',
  '关键内容和操作受角色权限约束',
] as const

export function resolvePublicEntryAction(isLoggedIn: boolean) {
  return isLoggedIn ? 'workspace' : 'auth'
}
```

- [x] **Step 4: Run tests to verify they pass**

Run: `node --experimental-strip-types --test src/public/publicHome.test.mjs`

Expected: 3 tests pass, 0 fail.

- [x] **Step 5: Commit**

```bash
git add competition-hub/src/public/publicHome.ts competition-hub/src/public/publicHome.test.mjs
git commit -m "test: define public homepage contract"
```

### Task 2: Authentication Panel Component

**Files:**
- Create: `competition-hub/src/public/AuthPanel.vue`
- Modify: `competition-hub/src/App.vue:1-90`

**Interfaces:**
- Consumes props: form objects and loading/dialog booleans owned by `App.vue`.
- Emits: `login`, `register`, `send-email-code`, `send-reset-code`, `reset-password`, and the matching `update:*` events for tab/dialog state.
- Produces: a self-contained login, registration, and password-reset customer interface.

- [x] **Step 1: Extend the public contract test with source-level invariants**

Add a test that reads `AuthPanel.vue` and asserts it contains “账号登录”, “邮箱注册”, “找回密码”, `emit('login')`, and no API URL.

- [x] **Step 2: Run the test and verify it fails**

Run: `node --experimental-strip-types --test src/public/publicHome.test.mjs`

Expected: FAIL with missing `AuthPanel.vue`.

- [x] **Step 3: Move the existing auth markup into `AuthPanel.vue`**

Define typed props for `loginForm`, `registerForm`, `resetPasswordForm`, loading flags, and dialog state. Use computed setters for `authTab` and `resetPasswordVisible`. Emit the existing actions instead of calling APIs in the component.

```ts
const emit = defineEmits<{
  login: []
  register: []
  'send-email-code': []
  'send-reset-code': []
  'reset-password': []
  'update:authTab': [value: 'password' | 'register']
  'update:resetPasswordVisible': [value: boolean]
}>()
```

- [x] **Step 4: Replace only the old unauthenticated form block in `App.vue`**

Bind existing reactive state and methods to `AuthPanel`; keep the first-login administrator dialog in `App.vue` because it is a post-authentication workflow.

- [x] **Step 5: Run contract tests and build**

Run: `node --experimental-strip-types --test src/public/publicHome.test.mjs`

Run: `npm run build`

Expected: tests pass and Vite exits 0.

- [x] **Step 6: Commit**

```bash
git add competition-hub/src/public/AuthPanel.vue competition-hub/src/App.vue competition-hub/src/public/publicHome.test.mjs
git commit -m "refactor: extract authentication panel"
```

### Task 3: Public Homepage Sections

**Files:**
- Create: `competition-hub/src/public/PublicHome.vue`
- Create: `competition-hub/src/public/PublicHero.vue`
- Create: `competition-hub/src/public/PublicFeatures.vue`
- Create: `competition-hub/src/public/TeamFlow.vue`
- Create: `competition-hub/src/public/PrivacySection.vue`
- Create: `competition-hub/src/public/PublicFooter.vue`

**Interfaces:**
- `PublicHome.vue` consumes `isLoggedIn: boolean` and emits `enter-workspace`.
- `PublicHero.vue` exposes an `auth` slot for `AuthPanel` and emits `enter-workspace`.
- Static section components consume the constants from `publicHome.ts`.

- [x] **Step 1: Add failing source contract tests**

Assert that the public component sources contain the approved product name, four section IDs (`features`, `team-flow`, `privacy`, `auth`), and a named `auth` slot.

- [x] **Step 2: Run tests to verify failure**

Run: `node --experimental-strip-types --test src/public/publicHome.test.mjs`

Expected: FAIL because the public components do not exist.

- [x] **Step 3: Implement the public page composition**

Use semantic `header`, `nav`, `main`, `section`, and `footer` elements. Navigation buttons call `scrollIntoView({ behavior: 'smooth' })`. Feature cards are descriptive only while logged out and do not emit protected route navigation.

- [x] **Step 4: Implement the hero and four public sections**

Use existing Element Plus icons. Keep the hero left column focused on platform value and the right column occupied by the auth slot. Render real approved content from `publicHome.ts` without fabricated metrics.

- [x] **Step 5: Run tests and build**

Run: `node --experimental-strip-types --test src/public/publicHome.test.mjs`

Run: `npm run build`

Expected: tests pass and Vite exits 0.

- [x] **Step 6: Commit**

```bash
git add competition-hub/src/public
git commit -m "feat: add public competition homepage"
```

### Task 4: App Integration and Session Behavior

**Files:**
- Modify: `competition-hub/src/App.vue:1-100`
- Modify: `competition-hub/src/App.vue:1070-1160`
- Modify: `competition-hub/src/App.vue:1427-1577`
- Modify: `competition-hub/src/App.vue:2443-2453`

**Interfaces:**
- Consumes: `resolvePublicEntryAction` and `PublicHome`.
- Produces: logged-out root page, logged-in workspace entry, and logout return to `/`.

- [ ] **Step 1: Add failing routing/session tests to the contract test**

Assert `resolvePublicEntryAction(false)` returns `auth`, `resolvePublicEntryAction(true)` returns `workspace`, and the `App.vue` source uses `PublicHome` rather than `login-screen`.

- [ ] **Step 2: Run the test and verify it fails for App integration**

Run: `node --experimental-strip-types --test src/public/publicHome.test.mjs`

Expected: FAIL because `App.vue` still uses `login-screen`.

- [ ] **Step 3: Integrate `PublicHome` and `AuthPanel`**

Render `PublicHome` when logged out and pass `AuthPanel` through the auth slot. Add `enterWorkspace()` that focuses auth for guests or navigates to `dashboard` for restored sessions.

- [ ] **Step 4: Correct session-expiry and logout destinations**

Change session expiry navigation from `/login` to `/`. On logout, clear auth data, set `activeView` to `dashboard`, replace history with `/`, and allow the public homepage to render.

- [ ] **Step 5: Keep protected data loading behind authentication**

Update mount logic to render the public page immediately, attempt `/users/me`, and call `refreshAll()` only after session restoration succeeds. A failed restore must clear local auth state without showing a session-expired warning to first-time visitors.

- [ ] **Step 6: Run focused tests and build**

Run: `node --experimental-strip-types --test src/public/publicHome.test.mjs src/operationRefresh.test.mjs src/teamApplicationRules.test.mjs src/downloadErrors.test.mjs`

Run: `npm run build`

Expected: all tests pass and Vite exits 0.

- [ ] **Step 7: Commit**

```bash
git add competition-hub/src/App.vue competition-hub/src/public
git commit -m "feat: integrate public homepage with auth flow"
```

### Task 5: Responsive Styling and Visual Verification

**Files:**
- Create: `competition-hub/src/public/public-home.css`
- Modify: `competition-hub/src/main.ts:1-6`
- Modify: `competition-hub/src/style.css:20-85`

**Interfaces:**
- Produces: desktop split hero, tablet two-column feature grid, and single-column mobile layout.

- [ ] **Step 1: Add failing style contract tests**

Read `public-home.css` and assert it includes media queries for 960px and 640px, a two-column hero grid, and no fixed viewport-width product canvas.

- [ ] **Step 2: Run the test and verify it fails**

Run: `node --experimental-strip-types --test src/public/publicHome.test.mjs`

Expected: FAIL because `public-home.css` does not exist.

- [ ] **Step 3: Implement responsive public styles**

Use the approved blue/green palette, 8-10px radii, restrained shadows, and no decorative gradient blobs. Keep buttons and fields at least 42px high. At 960px stack the hero; at 640px collapse navigation and feature grids.

- [ ] **Step 4: Remove obsolete login-only layout styles**

Delete `.login-screen` centering rules and keep shared auth form helpers only where used by `AuthPanel`.

- [ ] **Step 5: Import the public stylesheet**

Add `import './public/public-home.css'` after the existing global style import in `main.ts`.

- [ ] **Step 6: Run all frontend verification**

Run: `node --experimental-strip-types --test src/*.test.mjs src/public/*.test.mjs`

Run: `npm run build`

Expected: all tests pass and Vite exits 0 with no TypeScript errors.

- [ ] **Step 7: Start the development server and inspect layouts**

Run: `npm run dev -- --host 127.0.0.1`

Inspect desktop at 1440x900 and mobile at 390x844. Confirm no overlap, clipped text, horizontal scrolling, exposed technology-stack copy, or protected API error spam.

- [ ] **Step 8: Commit**

```bash
git add competition-hub/src/main.ts competition-hub/src/style.css competition-hub/src/public/public-home.css competition-hub/src/public/publicHome.test.mjs
git commit -m "style: finish responsive public homepage"
```

## Final Verification

- [ ] Run `node --experimental-strip-types --test src/*.test.mjs src/public/*.test.mjs` from `competition-hub`.
- [ ] Run `npm run build` from `competition-hub`.
- [ ] Review `git diff --check` and `git status --short`.
- [ ] Verify the desktop and mobile screenshots against the approved mockup.
- [ ] Confirm the public UI contains no technology-stack references.

