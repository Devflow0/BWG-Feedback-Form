'use client';

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement
} from 'chart.js';
import { Bar, Pie, Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

export default function AnalyticsCharts({ data }: { data: any }) {
  const { propertyRatings, monthlyTrends, ratingDistribution } = data;

  const barOptions = {
    responsive: true,
    plugins: {
      legend: { position: 'top' as const },
    },
    scales: { y: { beginAtZero: true, max: 5 } }
  };

  const lineOptions = {
    responsive: true,
    plugins: {
      legend: { position: 'top' as const },
    },
    scales: { y: { beginAtZero: true, ticks: { stepSize: 1 } } }
  };

  const propertyData = {
    labels: propertyRatings.map((item: any) => item.property),
    datasets: [
      {
        label: 'Average Rating',
        data: propertyRatings.map((item: any) => item.avg_rating),
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
      }
    ],
  };

  const trendsData = {
    labels: monthlyTrends.map((item: any) => item.month),
    datasets: [
      {
        label: 'Feedback Count',
        data: monthlyTrends.map((item: any) => item.count),
        borderColor: 'rgba(0, 0, 0, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
      }
    ],
  };

  const distData = {
    labels: ratingDistribution.map((item: any) => `${item.rating} Star`),
    datasets: [
      {
        data: ratingDistribution.map((item: any) => item.count),
        backgroundColor: [
          '#CCCCCC', // 1 star
          '#999999', // 2 star
          '#666666', // 3 star
          '#333333', // 4 star
          '#000000', // 5 star
        ].reverse(),
      }
    ],
  };

  return (
    <div className="grid gap-4" style={{ gridTemplateColumns: '1fr 1fr' }}>
      <div className="card">
        <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>Average Rating by Property</h3>
        <Bar options={barOptions} data={propertyData} />
      </div>
      
      <div className="card">
        <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>Rating Distribution</h3>
        <div style={{ maxWidth: '300px', margin: '0 auto' }}>
          <Pie data={distData} />
        </div>
      </div>

      <div className="card" style={{ gridColumn: '1 / -1' }}>
        <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>Monthly Feedback Volume</h3>
        <Line options={lineOptions} data={trendsData} />
      </div>
    </div>
  );
}
