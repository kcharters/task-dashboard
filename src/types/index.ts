export type Priority = 'low' | 'medium' | 'high'
export type Status = 'todo' | 'in-progress' | 'done' | 'blocked'

export interface Task {
  id: string
  title: string
  description: string
  priority: Priority
  status: Status
  assignee: string
  dueDate: string
  tags: string[]
  createdAt: string
}

export interface Project {
  id: string
  name: string
  tasks: Task[]
  color: string
}

export interface DashboardStats {
  total: number
  completed: number
  inProgress: number
  blocked: number
  overdue: number
}
