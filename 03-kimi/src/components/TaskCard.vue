<script setup lang="ts">
import type { TaskCardProps, TaskCardEmits, TaskStatus } from '../types/task'
import { PRIORITY_COLORS, NEXT_STATUS_MAP } from '../types/task'

const props = defineProps<TaskCardProps>()

const emit = defineEmits<TaskCardEmits>()

const handleMove = (): void => {
  const nextStatus = NEXT_STATUS_MAP[props.task.status]
  if (nextStatus) {
    emit('move', props.task.id, props.task.status)
  }
}

const handleDelete = (): void => {
  emit('delete', props.task.id)
}

const getPriorityStyle = () => {
  const colors = PRIORITY_COLORS[props.task.priority]
  return {
    backgroundColor: colors.bg,
    color: colors.text
  }
}

const getPriorityLabel = (): string => {
  return PRIORITY_COLORS[props.task.priority].label
}

const getNextButtonText = (status: TaskStatus): string => {
  const textMap: Record<TaskStatus, string> = {
    todo: '开始',
    'in-progress': '完成',
    done: '已完成'
  }
  return textMap[status]
}
</script>

<template>
  <div class="task-card">
    <div class="task-header">
      <span class="priority-badge" :style="getPriorityStyle()">
        {{ getPriorityLabel() }}优先级
      </span>
      <button class="delete-btn" @click="handleDelete" title="删除任务">×</button>
    </div>
    <p class="task-title">{{ task.title }}</p>
    <div class="task-actions">
      <button
        v-if="NEXT_STATUS_MAP[task.status]"
        class="move-btn"
        @click="handleMove"
      >
        {{ getNextButtonText(task.status) }} →
      </button>
      <span v-else class="completed-text">✓ 已完成</span>
    </div>
  </div>
</template>

<style scoped>
.task-card {
  background: white;
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 12px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.task-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
}

.task-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.priority-badge {
  font-size: 12px;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 12px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.delete-btn {
  background: none;
  border: none;
  color: #999;
  font-size: 20px;
  cursor: pointer;
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  transition: all 0.2s ease;
}

.delete-btn:hover {
  background-color: #ffebee;
  color: #d32f2f;
}

.task-title {
  margin: 0 0 16px 0;
  font-size: 15px;
  line-height: 1.5;
  color: #333;
  word-break: break-word;
}

.task-actions {
  display: flex;
  justify-content: flex-end;
}

.move-btn {
  background-color: #1976d2;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.move-btn:hover {
  background-color: #1565c0;
}

.completed-text {
  font-size: 13px;
  color: #4caf50;
  font-weight: 500;
}
</style>
