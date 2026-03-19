<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import type { Task, TaskStatus, TaskPriority } from '../types/task'
import TaskCard from './TaskCard.vue'

const tasks = reactive<Task[]>([])

const newTaskTitle = ref<string>('')
const newTaskPriority = ref<TaskPriority>('medium')

const columns: { status: TaskStatus; title: string }[] = [
  { status: 'todo', title: '待处理' },
  { status: 'in-progress', title: '进行中' },
  { status: 'done', title: '已完成' }
]

const getTasksByStatus = (status: TaskStatus): Task[] => {
  return tasks.filter(task => task.status === status)
}

const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2)
}

const addTask = (): void => {
  const title = newTaskTitle.value.trim()
  if (!title) return

  const newTask: Task = {
    id: generateId(),
    title,
    priority: newTaskPriority.value,
    status: 'todo'
  }

  tasks.push(newTask)
  newTaskTitle.value = ''
}

const moveToNext = (taskId: string): void => {
  const task = tasks.find(t => t.id === taskId)
  if (!task) return

  if (task.status === 'todo') {
    task.status = 'in-progress'
  } else if (task.status === 'in-progress') {
    task.status = 'done'
  }
}

const taskCount = computed((): number => tasks.length)
</script>

<template>
  <div class="kanban-board">
    <header class="board-header">
      <h1>任务看板</h1>
      <p class="task-count">共 {{ taskCount }} 个任务</p>
    </header>

    <div class="add-task-form">
      <input
        v-model="newTaskTitle"
        type="text"
        placeholder="输入新任务..."
        class="task-input"
        @keyup.enter="addTask"
      />
      <select v-model="newTaskPriority" class="priority-select">
        <option value="low">低优先级</option>
        <option value="medium">中优先级</option>
        <option value="high">高优先级</option>
      </select>
      <button class="add-btn" @click="addTask">添加任务</button>
    </div>

    <div class="columns">
      <div
        v-for="column in columns"
        :key="column.status"
        class="column"
      >
        <div class="column-header">
          <h2>{{ column.title }}</h2>
          <span class="column-count">{{ getTasksByStatus(column.status).length }}</span>
        </div>
        <div class="column-content">
          <TaskCard
            v-for="task in getTasksByStatus(column.status)"
            :key="task.id"
            :task="task"
            @move-next="moveToNext"
          />
          <div v-if="getTasksByStatus(column.status).length === 0" class="empty-state">
            暂无任务
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.kanban-board {
  min-height: 100vh;
  background: #f5f7fa;
  padding: 20px;
}

.board-header {
  text-align: center;
  margin-bottom: 24px;
}

.board-header h1 {
  font-size: 28px;
  color: #1a1a1a;
  margin: 0 0 8px 0;
}

.task-count {
  color: #666;
  margin: 0;
}

.add-task-form {
  display: flex;
  gap: 12px;
  justify-content: center;
  margin-bottom: 24px;
  flex-wrap: wrap;
}

.task-input {
  padding: 10px 16px;
  border: 1px solid #d9d9d9;
  border-radius: 6px;
  font-size: 14px;
  width: 300px;
  outline: none;
  transition: border-color 0.2s;
}

.task-input:focus {
  border-color: #1890ff;
}

.priority-select {
  padding: 10px 16px;
  border: 1px solid #d9d9d9;
  border-radius: 6px;
  font-size: 14px;
  outline: none;
  cursor: pointer;
  background: #fff;
}

.add-btn {
  padding: 10px 24px;
  background: #1890ff;
  color: #fff;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  cursor: pointer;
  transition: background 0.2s;
}

.add-btn:hover {
  background: #40a9ff;
}

.columns {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  max-width: 1200px;
  margin: 0 auto;
}

@media (max-width: 900px) {
  .columns {
    grid-template-columns: 1fr;
  }
}

.column {
  background: #e8e8e8;
  border-radius: 8px;
  padding: 16px;
  min-height: 400px;
}

.column-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
  padding-bottom: 12px;
  border-bottom: 2px solid #d9d9d9;
}

.column-header h2 {
  font-size: 16px;
  color: #333;
  margin: 0;
}

.column-count {
  background: #1890ff;
  color: #fff;
  padding: 2px 10px;
  border-radius: 10px;
  font-size: 12px;
}

.column-content {
  min-height: 300px;
}

.empty-state {
  text-align: center;
  color: #999;
  padding: 40px 0;
  font-size: 14px;
}
</style>
