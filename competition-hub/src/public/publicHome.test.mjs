import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import {
  COVERED_CONTESTS,
  PUBLIC_FEATURES,
  PUBLIC_HOME_COPY,
  PUBLIC_ROLES,
  PRIVACY_ITEMS,
  TEAM_FLOW,
  resolvePublicEntryAction,
} from './publicHome.ts'

test('uses the approved customer-facing product identity', () => {
  assert.equal(PUBLIC_HOME_COPY.productName, '学科竞赛综合服务系统')
  assert.equal(PUBLIC_HOME_COPY.productNameEn, 'Competition Service Hub')

  const customerCopy = JSON.stringify({
    PUBLIC_HOME_COPY,
    PUBLIC_FEATURES,
    TEAM_FLOW,
    PRIVACY_ITEMS,
    PUBLIC_ROLES,
    COVERED_CONTESTS,
  })
  assert.doesNotMatch(customerCopy, /Spring Boot|Vue|MySQL|Redis/i)
})

test('describes every approved public section', () => {
  assert.deepEqual(
    PUBLIC_FEATURES.map(item => item.title),
    ['竞赛资源库', '经验博客', '竞赛沙龙', '隐私组队'],
  )
  assert.equal(TEAM_FLOW.length, 3)
  assert.ok(PRIVACY_ITEMS.length >= 4)
  assert.equal(PUBLIC_ROLES.length, 3)
  assert.ok(COVERED_CONTESTS.length >= 5)
})

test('routes guests to auth and signed-in users to the workspace', () => {
  assert.equal(resolvePublicEntryAction(false), 'auth')
  assert.equal(resolvePublicEntryAction(true), 'workspace')
})

test('keeps authentication UI isolated from API calls', () => {
  const source = readFileSync(new URL('./AuthPanel.vue', import.meta.url), 'utf8')

  assert.match(source, /账号登录/)
  assert.match(source, /邮箱注册/)
  assert.match(source, /找回密码/)
  assert.match(source, /emit\('login'\)/)
  assert.doesNotMatch(source, /\/api\//)
})

test('composes every approved public homepage section', () => {
  const publicHome = readFileSync(new URL('./PublicHome.vue', import.meta.url), 'utf8')
  const publicHero = readFileSync(new URL('./PublicHero.vue', import.meta.url), 'utf8')
  const sectionSources = [
    './PublicFeatures.vue',
    './TeamFlow.vue',
    './PublicRoles.vue',
    './PrivacySection.vue',
    './PublicFooter.vue',
  ].map(path => readFileSync(new URL(path, import.meta.url), 'utf8')).join('\n')

  assert.match(publicHome, /PUBLIC_HOME_COPY\.productName/)
  assert.match(publicHero, /id="auth"/)
  assert.match(publicHero, /<slot name="auth"/)
  assert.match(sectionSources, /id="features"/)
  assert.match(sectionSources, /id="team-flow"/)
  assert.match(sectionSources, /id="roles"/)
  assert.match(sectionSources, /id="privacy"/)
  assert.match(sectionSources, /学科竞赛综合服务系统/)
  assert.doesNotMatch(`${publicHome}\n${publicHero}\n${sectionSources}`, /Spring Boot|MySQL|Redis|>Vue</i)
})

test('renders the public homepage instead of the legacy login-only screen', () => {
  const appSource = readFileSync(new URL('../App.vue', import.meta.url), 'utf8')

  assert.match(appSource, /<PublicHome v-if="!isLoggedIn"/)
  assert.match(appSource, /import PublicHome from '\.\/public\/PublicHome\.vue'/)
  assert.doesNotMatch(appSource, /class="login-screen"/)
  assert.match(appSource, /window\.location\.href = '\/'/)
})

test('provides responsive public homepage styles without viewport overflow', () => {
  const source = readFileSync(new URL('./public-home.css', import.meta.url), 'utf8')

  assert.match(source, /\.public-hero[\s\S]*grid-template-columns:/)
  assert.match(source, /@media \(max-width: 960px\)/)
  assert.match(source, /@media \(max-width: 640px\)/)
  assert.doesNotMatch(source, /100vw/)
})
