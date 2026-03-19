<script setup lang="ts">
import type { Task, Status } from '../types';

const props = defineProps<{
  task: Task;
}>();

const emit = defineEmits<{
  (e: 'move', id: string, newStatus: Status): void;
}>();

const priorityColors: Record<string, string> = {
  low: 'bg-green-100 text-green-800',
  medium: 'bg-yellow-100 text-yellow-800',
  high: 'bg-red-100 text-red-800'
};

const priorityLabels: Record<string, string> = {
  low: '低',
  medium: '中',
  high: '高'
};

const nextStatusMap: Record<Status, Status | null> = {
  'todo': 'in-progress',
  'in-progress': 'done',
  'done': null
};

const nextStatus = nextStatusMap[props.task.status];

const handleMove = () => {
  if (nextStatus) {
    emit('move', props.task.id, nextStatus);
  }
};

const getNextButtonText = () => {
  switch (props.task.status) {
    case 'todo':
      return '开始处理';
    case 'in-progress':
      return '标记完成';
    default:
      return '';
  }
};
</script>

<template>
  <div class="task-card">
    <div class="task-header">
      <span class="task-title">{{ task.title }}</span>
      <span class="priority-tag" :class="priorityColors[task.priority]">
        {{ priorityLabels[task.priority] }}优先级
      </span>
    </div>
    <div class="task-actions">
      <button
        v-if="nextStatus"
        class="move-btn"
        @click="handleMove"
      >
        {{ getNextButtonText() }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.task-card {
  background: white;
  border-radius: 8px;
  padding: 12px;
  margin-bottom: 12px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  border: 1px solid #e5e7eb;
  transition: box-shadow 0.2s;
}

.task-card:hover {
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.task-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 8px;
  margin-bottom: 8px;
}

.task-title {
  font-size: 14px;
  font-weight: 500;
  color: #1f2937;
  flex: 1;
  word-break: break-word;
}

.priority-tag {
  font-size: 12px;
  padding: 2px 8px;
  border-radius: 9999px;
  font-weight: 500;
  white-space: nowrap;
}

.task-actions {
  display: flex;
  justify-content: flex-end;
}

.move-btn {
  background: #3b82f6;
  color: white;
  border: none;
  padding: 6px 12px;
  border-radius: 4px;
  font-size: 12px;
  cursor: pointer;
  transition: background 0.2s;
}

.move-btn:hover {
  background: #2563eb;
}
</style>
