import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

const pieData = {
  labels: ["Products", "Services", "Subscriptions"],
  datasets: [
    {
      data: [45, 30, 25],
      backgroundColor: [
        "#1976d2",
        "#2e7d32",
        "#ed6c02",
      ],
    },
  ],
};

export default function PieChart() {
  return (
    <div style={{ background: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
      <Pie data={pieData} options={{ responsive: true, maintainAspectRatio: true }} />
    </div>
  );
}