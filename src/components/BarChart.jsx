import {
  Chart as ChartJS,
  CategoryScale, LinearScale, BarElement,
  Title, Tooltip, Legend,
} from 'chart.js'
import { Bar } from 'react-chartjs-2'
import './Chart.css'

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

const ACCENT      = '#4f6ef7'
const ACCENT_DIM  = 'rgba(79,110,247,0.35)'
const ACCENT_SEL  = '#6683ff'

export default function BarChart({ data, selectedFeature, onBarClick, loading }) {
  if (loading && !data.length) {
    return <div className="chart-placeholder pulse">Loading chart…</div>
  }
  if (!data.length) {
    return <div className="chart-placeholder">No data for selected filters.</div>
  }

  const labels = data.map(d => d.feature_name)
  const values = data.map(d => d.total_clicks)

  const backgroundColors = labels.map(l =>
    !selectedFeature || l === selectedFeature ? ACCENT : ACCENT_DIM
  )
  const borderColors = labels.map(l =>
    l === selectedFeature ? ACCENT_SEL : ACCENT
  )

  const chartData = {
    labels,
    datasets: [{
      label: 'Total Clicks',
      data: values,
      backgroundColor: backgroundColors,
      borderColor: borderColors,
      borderWidth: l => l === selectedFeature ? 2 : 0,
      borderRadius: 6,
      borderSkipped: false,
    }],
  }

  const options = {
    indexAxis: 'y',
    responsive: true,
    maintainAspectRatio: false,
    onClick(_, elements) {
      if (elements.length) {
        onBarClick(labels[elements[0].index])
      }
    },
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#1a1e28',
        borderColor: '#2a2f3f',
        borderWidth: 1,
        titleColor: '#e8eaf0',
        bodyColor: '#8b91a8',
        padding: 10,
        callbacks: {
          label: ctx => ` ${ctx.parsed.x.toLocaleString()} clicks`,
        },
      },
    },
    scales: {
      x: {
        grid: { color: 'rgba(42,47,63,0.8)' },
        ticks: { color: '#555d73', font: { family: 'JetBrains Mono', size: 11 } },
        border: { color: '#2a2f3f' },
      },
      y: {
        grid: { display: false },
        ticks: {
          color: '#8b91a8',
          font: { family: 'Space Grotesk', size: 12, weight: '500' },
        },
        border: { color: '#2a2f3f' },
      },
    },
    onHover: (event, elements) => {
      event.native.target.style.cursor = elements.length ? 'pointer' : 'default'
    },
  }

  return (
    <div className="chart-container">
      <Bar data={chartData} options={options} />
    </div>
  )
}
