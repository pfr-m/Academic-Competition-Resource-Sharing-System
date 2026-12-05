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
        <button
          v-for="item in navItems"
          :key="item.id"
          type="button"
          :class="{ 'is-active': activeSection === item.id }"
          @click="scrollTo(item.id)"
        >
          {{ item.label }}
        </button>
      </nav>

      <el-button type="primary" :icon="SwitchButton" @click="handleEntry">
        {{ isLoggedIn ? '进入工作台' : '进入系统' }}
      </el-button>
    </header>

    <main>
      <PublicHero :is-logged-in="isLoggedIn" @enter-workspace="emit('enter-workspace')">
        <template #auth><slot name="auth" /></template>
      </PublicHero>
      <PublicFeatures @select-feature="handleFeatureSelect" />
      <TeamFlow />
      <PublicRoles />
      <PrivacySection />
    </main>

    <PublicFooter @navigate="scrollTo" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import { SwitchButton, Trophy } from '@element-plus/icons-vue'
import { PUBLIC_HOME_COPY, resolvePublicEntryAction } from './publicHome'
import PrivacySection from './PrivacySection.vue'
import PublicFeatures from './PublicFeatures.vue'
import PublicFooter from './PublicFooter.vue'
import PublicHero from './PublicHero.vue'
import PublicRoles from './PublicRoles.vue'
import TeamFlow from './TeamFlow.vue'

const props = defineProps<{ isLoggedIn: boolean }>()
const emit = defineEmits<{ 'enter-workspace': [] }>()

const navItems = [
  { id: 'home', label: '首页' },
  { id: 'features', label: '功能介绍' },
  { id: 'team-flow', label: '组队流程' },
  { id: 'privacy', label: '隐私保障' },
] as const

const activeSection = ref<string>('home')

function scrollTo(id: string) {
  if (navItems.some(item => item.id === id)) activeSection.value = id
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function focusAuthInput() {
  scrollTo('auth')
  window.setTimeout(() => {
    const input = document.querySelector<HTMLInputElement>('#auth input')
    input?.focus()
  }, 260)
}

function handleEntry() {
  if (resolvePublicEntryAction(props.isLoggedIn) === 'workspace') {
    emit('enter-workspace')
    return
  }
  focusAuthInput()
}

function handleFeatureSelect(title: string) {
  if (resolvePublicEntryAction(props.isLoggedIn) === 'workspace') {
    emit('enter-workspace')
    return
  }
  focusAuthInput()
  ElMessage.info(`请先登录系统，即可使用「${title}」模块`)
}
</script>
