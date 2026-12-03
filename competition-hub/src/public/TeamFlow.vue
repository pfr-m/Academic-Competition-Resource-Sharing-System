<template>
  <section id="team-flow" class="public-section public-flow-section">
    <div class="public-section-heading public-section-heading-centered">
      <div>
        <span>协作流程</span>
        <h2>三步找到合适的竞赛伙伴</h2>
      </div>
      <p>平台仅在双方形成明确合作意向后开放必要信息，降低无效打扰与隐私风险。</p>
    </div>

    <ol class="public-flow-list">
      <li v-for="item in TEAM_FLOW" :key="item.step">
        <span class="public-flow-step">{{ item.step }}</span>
        <div>
          <h3>{{ item.title }}</h3>
          <p>{{ item.description }}</p>
        </div>
      </li>
    </ol>
  </section>
</template>

<script setup lang="ts">
import { TEAM_FLOW } from './publicHome'
</script>
