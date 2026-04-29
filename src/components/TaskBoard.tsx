import { Task, Status } from '../types'
import { TaskCard } from './TaskCard'

const columns: { status: Status; label: string }[] = [
  { status: 'todo', label: 'To Do' },
  { status: 'in-progress', label: 'In Progress' },
  { status: 'blocked', label: 'Blocked' },
  { status: 'done', label: 'Done' },
]

interface TaskBoardProps {
  tasks: Task[]
}

export function TaskBoard({ tasks }: TaskBoardProps) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
      {columns.map(col => {
        const colTasks = tasks.filter(t => t.status === col.status)
        return (
          <div key={col.status} style={{ background: '#f9fafb', borderRadius: 8, padding: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
              <span style={{ fontWeight: 600, fontSize: 13, color: '#374151' }}>{col.label}</span>
              <span style={{ fontSize: 12, background: '#e5e7eb', borderRadius: 10, padding: '0 7px', color: '#6b7280' }}>
                {colTasks.length}
              </span>
            </div>
            {colTasks.length === 0 && (
              <p style={{ fontSize: 12, color: '#d1d5db', textAlign: 'center', marginTop: 24 }}>No tasks</p>
            )}
            {colTasks.map(task => (
              <TaskCard key={task.id} task={task} />
            ))}
          </div>
        )
      })}
    </div>
  )
}
