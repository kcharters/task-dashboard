import { DashboardStats } from '../types'

interface StatsBarProps {
  stats: DashboardStats
}

const statCards = [
  { key: 'total' as const, label: 'Total Tasks', color: '#6366f1', icon: '📋' },
  { key: 'inProgress' as const, label: 'In Progress', color: '#f59e0b', icon: '⚡' },
  { key: 'completed' as const, label: 'Completed', color: '#10b981', icon: '✅' },
  { key: 'blocked' as const, label: 'Blocked', color: '#ef4444', icon: '🚫' },
  { key: 'overdue' as const, label: 'Overdue', color: '#7c3aed', icon: '⏰' },
]

export function StatsBar({ stats }: StatsBarProps) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12, marginBottom: 24 }}>
      {statCards.map(({ key, label, color, icon }) => (
        <div
          key={key}
          style={{
            background: '#fff',
            border: '1px solid #e5e7eb',
            borderRadius: 10,
            padding: '16px 20px',
            borderTop: `3px solid ${color}`,
          }}
        >
          <div style={{ fontSize: 20, marginBottom: 4 }}>{icon}</div>
          <div style={{ fontSize: 28, fontWeight: 700, color: '#111827' }}>{stats[key]}</div>
          <div style={{ fontSize: 12, color: '#9ca3af', marginTop: 2 }}>{label}</div>
        </div>
      ))}
    </div>
  )
}
