<template>
  <section id="privacy" class="public-section public-privacy-section">
    <div class="public-privacy-copy">
      <span>隐私保障</span>
      <h2>公开展示平台价值，谨慎保护个人信息</h2>
      <p>公共首页不展示成员资料和联系方式；进入系统后，个人信息仍按照角色、业务场景和双方确认状态进行控制。</p>
      <el-tag type="success" effect="dark">隐私优先 · 权限可控</el-tag>
    </div>

    <div class="public-privacy-list">
      <div v-for="(item, index) in PRIVACY_ITEMS" :key="item">
        <span>{{ index + 1 }}</span>
        <p>{{ item }}</p>
        <el-icon><CircleCheckFilled /></el-icon>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { CircleCheckFilled } from '@element-plus/icons-vue'
import { PRIVACY_ITEMS } from './publicHome'
</script>
