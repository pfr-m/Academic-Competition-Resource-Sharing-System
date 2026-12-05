<template>
  <div id="home" class="public-hero-band">
    <section class="public-hero">
      <div class="public-hero-copy">
        <el-tag class="public-eyebrow" effect="plain" type="success">
          <el-icon><School /></el-icon>
          {{ PUBLIC_HOME_COPY.eyebrow }}
        </el-tag>
        <h1>{{ PUBLIC_HOME_COPY.title }}</h1>
        <p>{{ PUBLIC_HOME_COPY.description }}</p>

        <div class="public-hero-actions">
          <el-button type="primary" size="large" :icon="Compass" @click="scrollToFeatures">了解平台功能</el-button>
          <el-button size="large" :icon="Connection" @click="scrollToFlow">查看组队流程</el-button>
        </div>

        <div class="public-trust-list" aria-label="平台可信特征">
          <span><el-icon><Hide /></el-icon>隐私信息分级展示</span>
          <span><el-icon><CircleCheck /></el-icon>内容与身份审核</span>
          <span><el-icon><UserFilled /></el-icon>双向确认后联系</span>
        </div>
      </div>

      <div id="auth" class="public-auth-slot">
        <slot name="auth" />
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { CircleCheck, Compass, Connection, Hide, School, UserFilled } from '@element-plus/icons-vue'
import { PUBLIC_HOME_COPY } from './publicHome'

defineProps<{ isLoggedIn: boolean }>()
defineEmits<{ 'enter-workspace': [] }>()

function scrollToFeatures() {
  document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })
}

function scrollToFlow() {
  document.getElementById('team-flow')?.scrollIntoView({ behavior: 'smooth' })
}
</script>
