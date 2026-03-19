export type TaskStatus = 'todo' | 'in-progress' | 'done'

export type TaskPriority = 'low' | 'medium' | 'high'

export interface Task {
  id: string
  title: string
  priority: TaskPriority
  status: TaskStatus
}

export interface TaskCardProps {
  task: Task
}

export interface TaskCardEmits {
  (e: 'move', taskId: string, currentStatus: TaskStatus): void
  (e: 'delete', taskId: string): void
}

export const COLUMN_TITLES: Record<TaskStatus, string> = {
  todo: '待处理',
  'in-progress': '进行中',
  done: '已完成'
}

export const NEXT_STATUS_MAP: Record<TaskStatus, TaskStatus | null> = {
  todo: 'in-progress',
  'in-progress': 'done',
  done: null
}

export const PRIORITY_COLORS: Record<TaskPriority, { bg: string; text: string; label: string }> = {
  low: { bg: '#e3f2fd', text: '#1976d2', label: '低' },
  medium: { bg: '#fff3e0', text: '#f57c00', label: '中' },
  high: { bg: '#ffebee', text: '#d32f2f', label: '高' }
}
