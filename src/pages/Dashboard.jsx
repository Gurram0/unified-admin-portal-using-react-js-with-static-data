import React from 'react'
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js'
import { Line } from 'react-chartjs-2'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend)

const kpis = [
  { title: 'Active Agents', value: 128 },
  { title: 'Alerts Today', value: 7 },
  { title: 'Tasks Completed', value: 342 }
]

const data = {
  labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  datasets: [
    {
      label: 'Field Activity',
      data: [12, 19, 8, 15, 22, 9, 18],
      borderColor: 'rgba(75,192,192,1)',
      backgroundColor: 'rgba(75,192,192,0.2)'
    }
  ]
}

const recent = [
  'Agent #23 reported issue at Site A',
  'New assignment created for Agent #11',
  'Alert resolved by Agent #7',
  'System maintenance scheduled'
]

export default function Dashboard() {
  return (
    <div className="page dashboard">
      <h2>Dashboard</h2>

      <section className="kpi-row">
        {kpis.map(k => (
          <div className="kpi-card" key={k.title}>
            <div className="kpi-title">{k.title}</div>
            <div className="kpi-value">{k.value}</div>
          </div>
        ))}
      </section>

      <section className="chart-row">
        <div className="chart-card">
          <Line data={data} />
        </div>

        <div className="activity-card">
          <h3>Recent Activity</h3>
          <ul>
            {recent.map((r, i) => (
              <li key={i}>{r}</li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  )
}
