export type TaskPriority = 'low' | 'medium' | 'high'

export type TaskStatus = 'todo' | 'in-progress' | 'done'

export interface Task {
  id: string
  title: string
  priority: TaskPriority
  status: TaskStatus
}

export const STATUS_LABELS: Record<TaskStatus, string> = {
  'todo': '待处理',
  'in-progress': '进行中',
  'done': '已完成'
}

export const PRIORITY_LABELS: Record<TaskPriority, string> = {
  low: '低',
  medium: '中',
  high: '高'
}
