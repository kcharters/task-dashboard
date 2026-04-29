import { Task } from '../types'
import clsx from 'clsx'

const priorityColors = {
  low: '#10b981',
  medium: '#f59e0b',
  high: '#ef4444',
}

const statusColors: Record<Task['status'], string> = {
  'todo': '#6b7280',
  'in-progress': '#6366f1',
  'done': '#10b981',
  'blocked': '#ef4444',
}

interface TaskCardProps {
  task: Task
  onClick?: (task: Task) => void
}

export function TaskCard({ task, onClick }: TaskCardProps) {
  const isOverdue = new Date(task.dueDate) < new Date() && task.status !== 'done'

  return (
    <div
      onClick={() => onClick?.(task)}
      style={{
        border: '1px solid #e5e7eb',
        borderRadius: 8,
        padding: '12px 16px',
        marginBottom: 10,
        background: '#fff',
        cursor: onClick ? 'pointer' : 'default',
        borderLeft: `4px solid ${priorityColors[task.priority]}`,
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <h4 style={{ margin: 0, fontSize: 14, fontWeight: 600, color: '#111827' }}>{task.title}</h4>
        <span
          style={{
            fontSize: 11,
            fontWeight: 600,
            padding: '2px 8px',
            borderRadius: 12,
            background: statusColors[task.status] + '22',
            color: statusColors[task.status],
            whiteSpace: 'nowrap',
            marginLeft: 8,
          }}
        >
          {task.status}
        </span>
      </div>
      <p style={{ margin: '4px 0 8px', fontSize: 12, color: '#6b7280' }}>{task.description}</p>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
        <span style={{ fontSize: 11, color: '#9ca3af' }}>👤 {task.assignee}</span>
        <span className={clsx({ overdue: isOverdue })} style={{ fontSize: 11, color: isOverdue ? '#ef4444' : '#9ca3af' }}>
          📅 {task.dueDate}{isOverdue ? ' (overdue)' : ''}
        </span>
        {task.tags.map(tag => (
          <span key={tag} style={{ fontSize: 10, background: '#f3f4f6', color: '#374151', padding: '1px 6px', borderRadius: 10 }}>
            {tag}
          </span>
        ))}
      </div>
    </div>
  )
}
