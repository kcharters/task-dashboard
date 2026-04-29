import { useState } from 'react'
import { mockTasks } from './data/mockData'
import { StatsBar } from './components/StatsBar'
import { Charts } from './components/Charts'
import { TaskBoard } from './components/TaskBoard'
import { DashboardStats, Status, Priority } from './types'

function computeStats(tasks: typeof mockTasks): DashboardStats {
  const today = new Date()
  return {
    total: tasks.length,
    completed: tasks.filter(t => t.status === 'done').length,
    inProgress: tasks.filter(t => t.status === 'in-progress').length,
    blocked: tasks.filter(t => t.status === 'blocked').length,
    overdue: tasks.filter(t => new Date(t.dueDate) < today && t.status !== 'done').length,
  }
}

export default function App() {
  const [tasks] = useState(mockTasks)
  const [filterStatus, setFilterStatus] = useState<Status | 'all'>('all')
  const [filterPriority, setFilterPriority] = useState<Priority | 'all'>('all')
  const [search, setSearch] = useState('')

  const filtered = tasks.filter(t => {
    const matchesStatus = filterStatus === 'all' || t.status === filterStatus
    const matchesPriority = filterPriority === 'all' || t.priority === filterPriority
    const matchesSearch = t.title.toLowerCase().includes(search.toLowerCase()) ||
      t.assignee.toLowerCase().includes(search.toLowerCase())
    return matchesStatus && matchesPriority && matchesSearch
  })

  const stats = computeStats(tasks)

  return (
    <div style={{ minHeight: '100vh', background: '#f3f4f6', fontFamily: 'system-ui, sans-serif' }}>
      {/* Header */}
      <header style={{ background: '#fff', borderBottom: '1px solid #e5e7eb', padding: '14px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 20, fontWeight: 700, color: '#111827' }}>📋 Task Dashboard</h1>
          <p style={{ margin: 0, fontSize: 12, color: '#6b7280' }}>Track, manage and visualise your team's work</p>
        </div>
      </header>

      <main style={{ padding: '24px 32px' }}>
        <StatsBar stats={stats} />
        <Charts tasks={tasks} />

        {/* Filters */}
        <div style={{ display: 'flex', gap: 12, marginBottom: 16, alignItems: 'center' }}>
          <input
            type="text"
            placeholder="Search tasks or assignees…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ padding: '8px 12px', borderRadius: 6, border: '1px solid #d1d5db', fontSize: 13, width: 240 }}
          />
          <select value={filterStatus} onChange={e => setFilterStatus(e.target.value as Status | 'all')}
            style={{ padding: '8px 10px', borderRadius: 6, border: '1px solid #d1d5db', fontSize: 13 }}>
            <option value="all">All statuses</option>
            <option value="todo">To Do</option>
            <option value="in-progress">In Progress</option>
            <option value="blocked">Blocked</option>
            <option value="done">Done</option>
          </select>
          <select value={filterPriority} onChange={e => setFilterPriority(e.target.value as Priority | 'all')}
            style={{ padding: '8px 10px', borderRadius: 6, border: '1px solid #d1d5db', fontSize: 13 }}>
            <option value="all">All priorities</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
          <span style={{ fontSize: 12, color: '#9ca3af', marginLeft: 'auto' }}>{filtered.length} tasks</span>
        </div>

        <TaskBoard tasks={filtered} />
      </main>
    </div>
  )
}
