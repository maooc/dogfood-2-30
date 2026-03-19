<script setup lang="ts">
import { ref, computed } from 'vue'
import type { Task, TaskStatus } from '../types/task'
import { COLUMN_TITLES, NEXT_STATUS_MAP } from '../types/task'
import TaskCard from './TaskCard.vue'

const tasks = ref<Task[]>([
  { id: '1', title: '设计看板界面原型', priority: 'high', status: 'done' },
  { id: '2', title: '实现任务卡片组件', priority: 'medium', status: 'in-progress' },
  { id: '3', title: '编写类型定义文件', priority: 'low', status: 'todo' }
])

const newTaskTitle = ref<string>('')
const selectedPriority = ref<Task['priority']>('medium')

const todoTasks = computed<Task[]>(() =>
  tasks.value.filter((task) => task.status === 'todo')
)

const inProgressTasks = computed<Task[]>(() =>
  tasks.value.filter((task) => task.status === 'in-progress')
)

const doneTasks = computed<Task[]>(() =>
  tasks.value.filter((task) => task.status === 'done')
)

const addTask = (): void => {
  const title = newTaskTitle.value.trim()
  if (!title) return

  const newTask: Task = {
    id: Date.now().toString(),
    title,
    priority: selectedPriority.value,
    status: 'todo'
  }

  tasks.value.push(newTask)
  newTaskTitle.value = ''
  selectedPriority.value = 'medium'
}

const handleMoveTask = (taskId: string, currentStatus: TaskStatus): void => {
  const task = tasks.value.find((t) => t.id === taskId)
  if (!task) return

  const nextStatus = NEXT_STATUS_MAP[currentStatus]
  if (nextStatus) {
    task.status = nextStatus
  }
}

const handleDeleteTask = (taskId: string): void => {
  const index = tasks.value.findIndex((t) => t.id === taskId)
  if (index > -1) {
    tasks.value.splice(index, 1)
  }
}

const getColumnTasks = (status: TaskStatus): Task[] => {
  const taskMap: Record<TaskStatus, Task[]> = {
    todo: todoTasks.value,
    'in-progress': inProgressTasks.value,
    done: doneTasks.value
  }
  return taskMap[status]
}

const getColumnColor = (status: TaskStatus): string => {
  const colorMap: Record<TaskStatus, string> = {
    todo: '#e3f2fd',
    'in-progress': '#fff8e1',
    done: '#e8f5e9'
  }
  return colorMap[status]
}
</script>

<template>
  <div class="kanban-board">
    <header class="board-header">
      <h1 class="board-title">任务看板</h1>
      <div class="add-task-form">
        <input
          v-model="newTaskTitle"
          type="text"
          class="task-input"
          placeholder="输入新任务标题..."
          @keyup.enter="addTask"
        />
        <select v-model="selectedPriority" class="priority-select">
          <option value="low">低优先级</option>
          <option value="medium">中优先级</option>
          <option value="high">高优先级</option>
        </select>
        <button class="add-btn" @click="addTask">添加任务</button>
      </div>
    </header>

    <div class="board-columns">
      <div
        v-for="status in (['todo', 'in-progress', 'done'] as TaskStatus[])"
        :key="status"
        class="column"
        :style="{ backgroundColor: getColumnColor(status) }"
      >
        <div class="column-header">
          <h2 class="column-title">{{ COLUMN_TITLES[status] }}</h2>
          <span class="task-count">{{ getColumnTasks(status).length }}</span>
        </div>
        <div class="column-content">
          <TaskCard
            v-for="task in getColumnTasks(status)"
            :key="task.id"
            :task="task"
            @move="handleMoveTask"
            @delete="handleDeleteTask"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.kanban-board {
  min-height: 100vh;
  background-color: #f5f7fa;
  padding: 24px;
}

.board-header {
  margin-bottom: 24px;
}

.board-title {
  margin: 0 0 20px 0;
  font-size: 28px;
  font-weight: 700;
  color: #1a237e;
}

.add-task-form {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  align-items: center;
}

.task-input {
  flex: 1;
  min-width: 200px;
  padding: 12px 16px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 14px;
  transition: border-color 0.2s ease;
}

.task-input:focus {
  outline: none;
  border-color: #1976d2;
}

.priority-select {
  padding: 12px 16px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 14px;
  background-color: white;
  cursor: pointer;
  transition: border-color 0.2s ease;
}

.priority-select:focus {
  outline: none;
  border-color: #1976d2;
}

.add-btn {
  padding: 12px 24px;
  background-color: #4caf50;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.add-btn:hover {
  background-color: #43a047;
}

.board-columns {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
}

.column {
  border-radius: 12px;
  padding: 16px;
  min-height: 500px;
}

.column-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
  padding-bottom: 12px;
  border-bottom: 2px solid rgba(0, 0, 0, 0.1);
}

.column-title {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: #333;
}

.task-count {
  background-color: rgba(0, 0, 0, 0.1);
  color: #555;
  font-size: 13px;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 12px;
}

.column-content {
  display: flex;
  flex-direction: column;
}

@media (max-width: 768px) {
  .kanban-board {
    padding: 16px;
  }

  .board-columns {
    grid-template-columns: 1fr;
  }

  .add-task-form {
    flex-direction: column;
    align-items: stretch;
  }

  .task-input,
  .priority-select,
  .add-btn {
    width: 100%;
  }
}
</style>
