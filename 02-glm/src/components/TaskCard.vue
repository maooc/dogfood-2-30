<script setup lang="ts">
import type { Task, TaskPriority } from '../types/task'

interface Props {
  task: Task
}

interface Emits {
  (e: 'move-next', id: string): void
}

defineProps<Props>()
const emit = defineEmits<Emits>()

const priorityColors: Record<TaskPriority, string> = {
  low: '#52c41a',
  medium: '#faad14',
  high: '#ff4d4f'
}

const handleMoveNext = (id: string): void => {
  emit('move-next', id)
}
</script>

<template>
  <div class="task-card">
    <div class="task-header">
      <span 
        class="priority-tag" 
        :style="{ backgroundColor: priorityColors[task.priority] }"
      >
        {{ task.priority === 'low' ? '低' : task.priority === 'medium' ? '中' : '高' }}
      </span>
    </div>
    <div class="task-title">{{ task.title }}</div>
    <div class="task-actions">
      <button 
        v-if="task.status !== 'done'" 
        class="move-btn"
        @click="handleMoveNext(task.id)"
      >
        {{ task.status === 'todo' ? '开始处理 →' : '标记完成 ✓' }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.task-card {
  background: #fff;
  border-radius: 8px;
  padding: 12px;
  margin-bottom: 10px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s, box-shadow 0.2s;
}

.task-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.task-header {
  display: flex;
  justify-content: flex-end;
  margin-bottom: 8px;
}

.priority-tag {
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 12px;
  color: #fff;
  font-weight: 500;
}

.task-title {
  font-size: 14px;
  color: #333;
  margin-bottom: 12px;
  line-height: 1.4;
}

.task-actions {
  display: flex;
  justify-content: flex-end;
}

.move-btn {
  padding: 6px 12px;
  border: none;
  border-radius: 4px;
  background: #1890ff;
  color: #fff;
  font-size: 12px;
  cursor: pointer;
  transition: background 0.2s;
}

.move-btn:hover {
  background: #40a9ff;
}
</style>
