import { useState, useEffect, useCallback } from 'react'
import Cookies from 'js-cookie'
import { subDays, format } from 'date-fns'
import { api } from '../utils/api'
import { useTrack } from '../hooks/useTrack'
import Filters from '../components/Filters'
import BarChart from '../components/BarChart'
import LineChart from '../components/LineChart'
import SummaryCards from '../components/SummaryCards'
import './Dashboard.css'

const COOKIE_KEY = 'vg_filters'

function defaultFilters() {
  return {
    start_date: format(subDays(new Date(), 30), 'yyyy-MM-dd'),
    end_date:   format(new Date(), 'yyyy-MM-dd'),
    age_group:  'All',
    gender:     'All',
  }
}

function loadFiltersFromCookie() {
  try {
    const raw = Cookies.get(COOKIE_KEY)
    if (raw) return JSON.parse(raw)
  } catch {}
  return defaultFilters()
}

export default function Dashboard({ user, onLogout }) {
  const track = useTrack()

  const [filters, setFilters]           = useState(loadFiltersFromCookie)
  const [selectedFeature, setSelectedFeature] = useState(null)
  const [analytics, setAnalytics]       = useState(null)
  const [loading, setLoading]           = useState(true)
  const [error, setError]               = useState('')

  // Persist filters to cookie whenever they change
  useEffect(() => {
    Cookies.set(COOKIE_KEY, JSON.stringify(filters), { expires: 30 })
  }, [filters])

  // Fetch analytics when filters or selectedFeature changes
  const fetchAnalytics = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const data = await api.analytics({ ...filters, feature: selectedFeature || '' })
      setAnalytics(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [filters, selectedFeature])

  useEffect(() => { fetchAnalytics() }, [fetchAnalytics])

  function handleFilterChange(key, value) {
    setFilters(prev => ({ ...prev, [key]: value }))
    track(key === 'start_date' || key === 'end_date' ? 'date_filter' : `${key}_filter`)
  }

  function handleBarClick(featureName) {
    setSelectedFeature(prev => prev === featureName ? null : featureName)
    track('bar_chart_zoom')
  }

  function handleLineHover() {
    track('line_chart_hover')
  }

  return (
    <div className="dash-layout">
      {/* ── Sidebar ── */}
      <aside className="dash-sidebar">
        <div className="dash-logo">
          <span className="dash-logo-mark">V</span>
          <span className="dash-logo-name">igility</span>
        </div>

        <nav className="dash-nav">
          <div className="dash-nav-item active">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
            Overview
          </div>
        </nav>

        <div className="dash-sidebar-bottom">
          <div className="dash-user-chip">
            <div className="dash-user-avatar">{user.username[0].toUpperCase()}</div>
            <div className="dash-user-info">
              <span className="dash-user-name">{user.username}</span>
              <span className="dash-user-meta">{user.gender} · {user.age}y</span>
            </div>
          </div>
          <button className="btn btn-ghost dash-logout" onClick={onLogout}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
            Sign out
          </button>
        </div>
      </aside>

      {/* ── Main ── */}
      <main className="dash-main">
        {/* Header */}
        <header className="dash-header">
          <div>
            <h1 className="dash-title">Feature Analytics</h1>
            <p className="dash-subtitle">Every interaction you make is tracked and reflected here in real time.</p>
          </div>
          <button className="btn btn-ghost" onClick={fetchAnalytics}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>
            Refresh
          </button>
        </header>

        {/* Filters */}
        <section className="dash-section">
          <Filters filters={filters} onChange={handleFilterChange} />
        </section>

        {/* Error */}
        {error && (
          <div className="dash-error">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
            {error}
          </div>
        )}

        {/* Summary cards */}
        {analytics && (
          <section className="dash-section">
            <SummaryCards summary={analytics.summary} loading={loading} />
          </section>
        )}

        {/* Charts */}
        <section className="dash-charts">
          <div className="card chart-card fade-up">
            <div className="chart-card-header">
              <div>
                <h2 className="chart-title">Total Clicks by Feature</h2>
                <p className="chart-hint">Click a bar to drill into its daily trend →</p>
              </div>
              {loading && <span className="loading-dot pulse" />}
            </div>
            <BarChart
              data={analytics?.bar_chart || []}
              selectedFeature={selectedFeature}
              onBarClick={handleBarClick}
              loading={loading}
            />
          </div>

          <div className="card chart-card fade-up" style={{ animationDelay: '80ms' }}>
            <div className="chart-card-header">
              <div>
                <h2 className="chart-title">
                  Clicks Daily
                  {selectedFeature && (
                    <span className="chart-feature-badge">{selectedFeature}</span>
                  )}
                </h2>
                <p className="chart-hint">
                  {selectedFeature
                    ? `Showing trend for "${selectedFeature}"`
                    : 'All features combined'}
                </p>
              </div>
              {selectedFeature && (
                <button className="btn btn-ghost btn-xs" onClick={() => setSelectedFeature(null)}>
                  Clear
                </button>
              )}
            </div>
            <LineChart
              data={analytics?.line_chart || []}
              feature={selectedFeature}
              onHover={handleLineHover}
              loading={loading}
            />
          </div>
        </section>
      </main>
    </div>
  )
}
