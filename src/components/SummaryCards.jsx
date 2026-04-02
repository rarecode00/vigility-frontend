import './SummaryCards.css'

const CARDS = [
  {
    key: 'total_clicks',
    label: 'Total Clicks',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
      </svg>
    ),
    color: '#4f6ef7',
  },
  {
    key: 'unique_users',
    label: 'Unique Users',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
    color: '#34d399',
  },
  {
    key: 'active_features',
    label: 'Active Features',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
        <rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
      </svg>
    ),
    color: '#fbbf24',
  },
]

export default function SummaryCards({ summary, loading }) {
  return (
    <div className="summary-cards">
      {CARDS.map(({ key, label, icon, color }) => (
        <div className="summary-card card" key={key}>
          <div className="summary-icon" style={{ color, background: `${color}18` }}>
            {icon}
          </div>
          <div className="summary-body">
            <span className="summary-label">{label}</span>
            <span className={`summary-value ${loading ? 'pulse' : ''}`}>
              {loading ? '—' : (summary?.[key] ?? 0).toLocaleString()}
            </span>
          </div>
        </div>
      ))}
    </div>
  )
}
