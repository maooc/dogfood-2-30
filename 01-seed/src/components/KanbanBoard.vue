<script setup lang="ts">
import { ref, reactive, computed } from 'vue';
import TaskCard from './TaskCard.vue';
import type { Task, Status, Priority, Column } from '../types';

const newTaskTitle = ref('');
const newTaskPriority = ref<Priority>('medium');

const columns: Column[] = [
  { id: 'todo', title: '待处理' },
  { id: 'in-progress', title: '进行中' },
  { id: 'done', title: '已完成' }
];

const tasks = reactive<Task[]>([
  { id: '1', title: '完成项目文档', priority: 'high', status: 'todo' },
  { id: '2', title: '代码审查', priority: 'medium', status: 'todo' },
  { id: '3', title: '修复登录bug', priority: 'high', status: 'in-progress' },
  { id: '4', title: '更新依赖版本', priority: 'low', status: 'done' }
]);

const getTasksByStatus = (status: Status) => {
  return computed(() => tasks.filter(task => task.status === status));
};

const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

const addTask = () => {
  const title = newTaskTitle.value.trim();
  if (title) {
    tasks.push({
      id: generateId(),
      title,
      priority: newTaskPriority.value,
      status: 'todo'
    });
    newTaskTitle.value = '';
    newTaskPriority.value = 'medium';
  }
};

const moveTask = (taskId: string, newStatus: Status) => {
  const task = tasks.find(t => t.id === taskId);
  if (task) {
    task.status = newStatus;
  }
};

const handleKeyPress = (event: KeyboardEvent) => {
  if (event.key === 'Enter') {
    addTask();
  }
};
</script>

<template>
  <div class="kanban-container">
    <div class="add-task-form">
      <input
        v-model="newTaskTitle"
        type="text"
        placeholder="输入新任务标题..."
        class="task-input"
        @keypress="handleKeyPress"
      />
      <select v-model="newTaskPriority" class="priority-select">
        <option value="low">低优先级</option>
        <option value="medium">中优先级</option>
        <option value="high">高优先级</option>
      </select>
      <button class="add-btn" @click="addTask">添加任务</button>
    </div>

    <div class="kanban-board">
      <div
        v-for="column in columns"
        :key="column.id"
        class="kanban-column"
      >
        <div class="column-header">
          <h3 class="column-title">{{ column.title }}</h3>
          <span class="task-count">
            {{ getTasksByStatus(column.id).value.length }}
          </span>
        </div>
        <div class="column-content">
          <TaskCard
            v-for="task in getTasksByStatus(column.id).value"
            :key="task.id"
            :task="task"
            @move="moveTask"
          />
          <div
            v-if="getTasksByStatus(column.id).value.length === 0"
            class="empty-state"
          >
            暂无任务
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.kanban-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

.add-task-form {
  display: flex;
  gap: 12px;
  margin-bottom: 24px;
  flex-wrap: wrap;
}

.task-input {
  flex: 1;
  min-width: 200px;
  padding: 10px 16px;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  font-size: 14px;
  transition: border-color 0.2s;
}

.task-input:focus {
  outline: none;
  border-color: #3b82f6;
}

.priority-select {
  padding: 10px 16px;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  font-size: 14px;
  background: white;
  cursor: pointer;
}

.priority-select:focus {
  outline: none;
  border-color: #3b82f6;
}

.add-btn {
  background: #3b82f6;
  color: white;
  border: none;
  padding: 10px 24px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s;
}

.add-btn:hover {
  background: #2563eb;
}

.kanban-board {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

@media (max-width: 768px) {
  .kanban-board {
    grid-template-columns: 1fr;
  }

  .kanban-column {
    min-height: auto;
  }

  .column-content {
    min-height: 120px;
  }

  .add-task-form {
    flex-direction: column;
  }

  .task-input {
    min-width: auto;
  }
}

.kanban-column {
  background: #f3f4f6;
  border-radius: 12px;
  padding: 16px;
  min-height: 500px;
}

.column-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.column-title {
  font-size: 18px;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
}

.task-count {
  background: #e5e7eb;
  padding: 4px 12px;
  border-radius: 9999px;
  font-size: 14px;
  font-weight: 500;
  color: #4b5563;
}

.column-content {
  min-height: 400px;
}

.empty-state {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100px;
  color: #9ca3af;
  font-size: 14px;
}
</style>
