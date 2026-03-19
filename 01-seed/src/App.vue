<script setup lang="ts">
import KanbanBoard from './components/KanbanBoard.vue';
</script>

<template>
  <div class="app">
    <header class="app-header">
      <h1>任务看板</h1>
      <p>Kanban Board - Vue 3 + TypeScript</p>
    </header>
    <KanbanBoard />
  </div>
</template>

<style scoped>
.app {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.app-header {
  text-align: center;
  padding: 32px 20px;
  color: white;
}

.app-header h1 {
  margin: 0 0 8px 0;
  font-size: 32px;
  font-weight: 700;
}

.app-header p {
  margin: 0;
  font-size: 16px;
  opacity: 0.9;
}

@media (max-width: 768px) {
  .app-header h1 {
    font-size: 24px;
  }

  .app-header p {
    font-size: 14px;
  }
}
</style>
