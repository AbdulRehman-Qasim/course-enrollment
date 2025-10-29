import { useEffect, useState } from 'react';
import { Line, Pie } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from 'chart.js';
import { motion } from 'framer-motion';
import AnimatedCard from '../components/AnimatedCard';
import { FiActivity, FiPieChart, FiTrendingUp } from 'react-icons/fi';

ChartJS.register(ArcElement, CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

type Summary = { total: number; count: number; average_per_day: number };
type CatBreakdown = { category: string; total: number; color: string }[];
type TrendPoint = { date: string; total: number }[];

export default function Dashboard() {
  const [summary, setSummary] = useState<Summary | null>(null);
  const [byCategory, setByCategory] = useState<CatBreakdown>([]);
  const [trend, setTrend] = useState<TrendPoint>([]);

  useEffect(() => {
    (async () => {
      const [s, c, t] = await Promise.all([
        fetch('/api/analytics/summary').then(r => r.json()),
        fetch('/api/analytics/by-category').then(r => r.json()),
        fetch('/api/analytics/trend').then(r => r.json()),
      ]);
      setSummary(s);
      setByCategory(c);
      setTrend(t);
    })();
  }, []);

  const pieOptions = { animation: { duration: 800, easing: 'easeInOutCubic' }, plugins: { legend: { labels: { color: '#cbd5e1' } } } } as const;
  const lineOptions = { animation: { duration: 800, easing: 'easeInOutCubic' }, scales: { x: { ticks: { color: '#9aa8cc' }, grid: { color: 'rgba(255,255,255,0.06)' } }, y: { beginAtZero: true, ticks: { color: '#9aa8cc' }, grid: { color: 'rgba(255,255,255,0.06)' } } } } as const;

  return (
    <div className="grid">
      <AnimatedCard>
<h2><FiActivity /> Dashboard</h2>
        <div className="grid">
          <AnimatedCard><div className="muted">Total (This Month)</div><div className="kpi">${summary?.total?.toFixed(2) ?? '0.00'}</div></AnimatedCard>
          <AnimatedCard delay={0.05}><div className="muted">Expenses</div><div className="kpi">{summary?.count ?? 0}</div></AnimatedCard>
          <AnimatedCard delay={0.1}><div className="muted">Avg per day</div><div className="kpi">${summary?.average_per_day?.toFixed(2) ?? '0.00'}</div></AnimatedCard>
        </div>
      </AnimatedCard>

      <AnimatedCard>
<h3><FiPieChart /> Spending by Category</h3>
        <div className="separator" />
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
          <Pie
            data={{
              labels: byCategory.map(b => b.category),
              datasets: [{ label: 'Total', data: byCategory.map(b => b.total), backgroundColor: byCategory.map(b => b.color || '#6c8cff') }] 
            }}
            options={pieOptions}
          />
        </motion.div>
      </AnimatedCard>

      <AnimatedCard>
<h3><FiTrendingUp /> Last 30 Days</h3>
        <div className="separator" />
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.1 }}>
          <Line
            data={{
              labels: trend.map(p => p.date),
              datasets: [{ label: 'Daily Total', data: trend.map(p => p.total), borderColor: '#6c8cff', backgroundColor: 'rgba(108,140,255,0.2)' }]
            }}
            options={lineOptions}
          />
        </motion.div>
      </AnimatedCard>
    </div>
  );
}
