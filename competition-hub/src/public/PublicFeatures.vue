<template>
  <div id="features" class="public-features-band">
    <section class="public-section public-features">
      <div class="public-section-heading">
        <div>
          <span>核心服务</span>
          <h2>一个平台，覆盖竞赛协作全过程</h2>
        </div>
        <p>从赛前资料准备到经验交流、活动参与和团队组建，让竞赛服务更加集中、清晰和可靠。</p>
      </div>

      <div class="public-feature-grid">
        <article
          v-for="(item, index) in PUBLIC_FEATURES"
          :key="item.key"
          class="public-feature-item"
          tabindex="0"
          role="button"
          @click="emit('select-feature', item.title)"
          @keydown.enter.prevent="emit('select-feature', item.title)"
          @keydown.space.prevent="emit('select-feature', item.title)"
        >
          <div class="public-feature-icon" :class="`feature-tone-${index + 1}`">
            <el-icon><component :is="featureIcons[index]" /></el-icon>
          </div>
          <h3>{{ item.title }}</h3>
          <p>{{ item.description }}</p>
          <span class="public-feature-link">登录后使用 <el-icon><Right /></el-icon></span>
        </article>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { Calendar, Connection, EditPen, FolderOpened, Right } from '@element-plus/icons-vue'
import { PUBLIC_FEATURES } from './publicHome'

const emit = defineEmits<{ 'select-feature': [title: string] }>()
const featureIcons = [FolderOpened, EditPen, Calendar, Connection]
</script>
