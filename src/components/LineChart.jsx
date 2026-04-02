import {
  Chart as ChartJS,
  CategoryScale, LinearScale, PointElement, LineElement,
  Title, Tooltip, Filler, Legend,
} from 'chart.js'
import { Line } from 'react-chartjs-2'
import './Chart.css'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Filler, Legend)

export default function LineChart({ data, feature, onHover, loading }) {
  if (loading && !data.length) {
    return <div className="chart-placeholder pulse">Loading chart…</div>
  }
  if (!data.length) {
    return <div className="chart-placeholder">No data for selected filters.</div>
  }

  const labels = data.map(d => d.date)
  const values = data.map(d => d.click_count)

  const chartData = {
    labels,
    datasets: [{
      label: feature ? `${feature} clicks` : 'All clicks',
      data: values,
      borderColor: '#4f6ef7',
      backgroundColor: 'rgba(79,110,247,0.08)',
      pointBackgroundColor: '#4f6ef7',
      pointBorderColor: '#0d0f14',
      pointBorderWidth: 2,
      pointRadius: 4,
      pointHoverRadius: 6,
      fill: true,
      tension: 0.4,
    }],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    onHover: (_, elements) => {
      if (elements.length) onHover()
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
          label: ctx => ` ${ctx.parsed.y.toLocaleString()} clicks`,
        },
      },
    },
    scales: {
      x: {
        grid: { color: 'rgba(42,47,63,0.8)' },
        ticks: {
          color: '#555d73',
          font: { family: 'JetBrains Mono', size: 10 },
          maxTicksLimit: 10,
          maxRotation: 45,
        },
        border: { color: '#2a2f3f' },
      },
      y: {
        grid: { color: 'rgba(42,47,63,0.8)' },
        ticks: {
          color: '#555d73',
          font: { family: 'JetBrains Mono', size: 11 },
          precision: 0,
        },
        border: { color: '#2a2f3f' },
        beginAtZero: true,
      },
    },
  }

  return (
    <div className="chart-container">
      <Line data={chartData} options={options} />
    </div>
  )
}
