import DatePicker from 'react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'
import { parseISO } from 'date-fns'
import './Filters.css'

const AGE_OPTIONS    = ['All', '<18', '18-40', '>40']
const GENDER_OPTIONS = ['All', 'Male', 'Female', 'Other']

export default function Filters({ filters, onChange }) {
  const startDate = filters.start_date ? parseISO(filters.start_date) : null
  const endDate   = filters.end_date   ? parseISO(filters.end_date)   : null

  function fmtDate(d) {
    if (!d) return ''
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
  }

  return (
    <div className="filters-bar card">
      <div className="filters-label">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>
        Filters
      </div>

      <div className="filters-group">
        {/* Start date */}
        <div className="filter-field">
          <label>Start Date</label>
          <DatePicker
            selected={startDate}
            onChange={d => onChange('start_date', fmtDate(d))}
            selectsStart
            startDate={startDate}
            endDate={endDate}
            dateFormat="yyyy-MM-dd"
            placeholderText="Start date"
            maxDate={endDate || new Date()}
          />
        </div>

        {/* End date */}
        <div className="filter-field">
          <label>End Date</label>
          <DatePicker
            selected={endDate}
            onChange={d => onChange('end_date', fmtDate(d))}
            selectsEnd
            startDate={startDate}
            endDate={endDate}
            minDate={startDate}
            maxDate={new Date()}
            dateFormat="yyyy-MM-dd"
            placeholderText="End date"
          />
        </div>

        {/* Age group */}
        <div className="filter-field">
          <label>Age Group</label>
          <select value={filters.age_group} onChange={e => onChange('age_group', e.target.value)}>
            {AGE_OPTIONS.map(o => <option key={o}>{o}</option>)}
          </select>
        </div>

        {/* Gender */}
        <div className="filter-field">
          <label>Gender</label>
          <select value={filters.gender} onChange={e => onChange('gender', e.target.value)}>
            {GENDER_OPTIONS.map(o => <option key={o}>{o}</option>)}
          </select>
        </div>
      </div>
    </div>
  )
}
