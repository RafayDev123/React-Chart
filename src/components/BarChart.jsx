import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const salesData = {
  labels: ["Laptop", "Phone", "Tablet", "Watch"],
  datasets: [
    {
      label: "Sales",
      data: [120, 190, 80, 60],
      backgroundColor: "#7b1fa2",
    },
  ],
};

export default function BarChart() {
  return (
    <div style={{ background: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
      <Bar data={salesData} options={{ responsive: true, maintainAspectRatio: true }} />
    </div>
  );
}