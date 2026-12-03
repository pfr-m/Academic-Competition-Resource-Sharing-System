<template>
  <div class="public-home">
    <header class="public-header">
      <button class="public-brand" type="button" @click="scrollTo('home')">
        <span class="public-brand-mark" aria-hidden="true"><el-icon><Trophy /></el-icon></span>
        <span>
          <strong>{{ PUBLIC_HOME_COPY.productName }}</strong>
          <small>{{ PUBLIC_HOME_COPY.productNameEn }}</small>
        </span>
      </button>

      <nav class="public-nav" aria-label="公共页面导航">
        <button type="button" @click="scrollTo('home')">首页</button>
        <button type="button" @click="scrollTo('features')">功能介绍</button>
        <button type="button" @click="scrollTo('team-flow')">组队流程</button>
        <button type="button" @click="scrollTo('privacy')">隐私保障</button>
      </nav>

      <el-button type="primary" :icon="SwitchButton" @click="handleEntry">
        {{ isLoggedIn ? '进入工作台' : '登录 / 注册' }}
      </el-button>
    </header>

    <main>
      <PublicHero :is-logged-in="isLoggedIn" @enter-workspace="emit('enter-workspace')">
        <template #auth><slot name="auth" /></template>
      </PublicHero>
      <PublicFeatures />
      <TeamFlow />
      <PrivacySection />
    </main>

    <PublicFooter @navigate="scrollTo" />
  </div>
</template>

<script setup lang="ts">
import { SwitchButton, Trophy } from '@element-plus/icons-vue'
import { PUBLIC_HOME_COPY, resolvePublicEntryAction } from './publicHome'
import PrivacySection from './PrivacySection.vue'
import PublicFeatures from './PublicFeatures.vue'
import PublicFooter from './PublicFooter.vue'
import PublicHero from './PublicHero.vue'
import TeamFlow from './TeamFlow.vue'

const props = defineProps<{ isLoggedIn: boolean }>()
const emit = defineEmits<{ 'enter-workspace': [] }>()

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function handleEntry() {
  if (resolvePublicEntryAction(props.isLoggedIn) === 'workspace') {
    emit('enter-workspace')
    return
  }
  scrollTo('auth')
}
</script>
