<template>
  <footer class="public-footer">
    <div>
      <strong>学科竞赛综合服务系统</strong>
      <p>连接资源、经验、活动与团队协作，为高校竞赛参与者提供可信的一站式服务。</p>
    </div>
    <nav aria-label="页脚导航">
      <button type="button" @click="emit('navigate', 'features')">功能介绍</button>
      <button type="button" @click="emit('navigate', 'team-flow')">组队流程</button>
      <button type="button" @click="emit('navigate', 'privacy')">隐私保障</button>
      <button type="button" @click="emit('navigate', 'auth')">进入系统</button>
    </nav>
    <small>© 2026 Competition Service Hub</small>
  </footer>
</template>

<script setup lang="ts">
const emit = defineEmits<{ navigate: [id: string] }>()
</script>
