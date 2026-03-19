export type Priority = 'low' | 'medium' | 'high';
export type Status = 'todo' | 'in-progress' | 'done';

export interface Task {
  id: string;
  title: string;
  priority: Priority;
  status: Status;
}

export interface Column {
  id: Status;
  title: string;
}
