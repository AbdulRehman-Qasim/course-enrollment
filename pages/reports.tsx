import { useEffect, useMemo, useState } from 'react';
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

ChartJS.register(ArcElement, CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

type CatBreakdown = { category: string; total: number; color: string }[];
type TrendPoint = { date: string; total: number }[];

type Filters = { from?: string; to?: string; category_id?: number | '' };

import AnimatedCard from '../components/AnimatedCard';
import { FiBarChart2 } from 'react-icons/fi';

export default function ReportsPage() {
  const [byCategory, setByCategory] = useState<CatBreakdown>([]);
  const [trend, setTrend] = useState<TrendPoint>([]);
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [categoryId, setCategoryId] = useState<number | ''>('');
  const [categories, setCategories] = useState<{ id: number; name: string }[]>([]);

  async function load(filters: Filters = {}) {
    const qs = new URLSearchParams();
    if (filters.from) qs.set('from', filters.from);
    if (filters.to) qs.set('to', filters.to);
    if (filters.category_id) qs.set('category_id', String(filters.category_id));

    const [cRes, bcRes, tRes] = await Promise.all([
      fetch('/api/categories'),
      fetch('/api/analytics/by-category?' + qs.toString()),
      fetch('/api/analytics/trend?' + qs.toString()),
    ]);
    setCategories(await cRes.json());
    setByCategory(await bcRes.json());
    setTrend(await tRes.json());
  }

  useEffect(() => { load(); }, []);

  const applyFilters = (e: React.FormEvent) => {
    e.preventDefault();
    load({ from, to, category_id: categoryId || undefined });
  };

  const clear = () => {
    setFrom(''); setTo(''); setCategoryId('');
    load({});
  };

  const pieOptions = { animation: { duration: 800, easing: 'easeInOutCubic' }, plugins: { legend: { labels: { color: '#cbd5e1' } } } } as const;
  const lineOptions = { animation: { duration: 800, easing: 'easeInOutCubic' }, scales: { x: { ticks: { color: '#9aa8cc' }, grid: { color: 'rgba(255,255,255,0.06)' } }, y: { beginAtZero: true, ticks: { color: '#9aa8cc' }, grid: { color: 'rgba(255,255,255,0.06)' } } } } as const;

  return (
    <div className="grid">
      <AnimatedCard>
<h2><FiBarChart2 /> Reports</h2>
        <form onSubmit={applyFilters}>
          <input type="date" value={from} onChange={e => setFrom(e.target.value)} placeholder="From" />
          <input type="date" value={to} onChange={e => setTo(e.target.value)} placeholder="To" />
          <select value={categoryId} onChange={e => setCategoryId(Number(e.target.value) || '')}>
            <option value="">All Categories</option>
            {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <button>Apply</button>
          <button type="button" className="ghost" onClick={clear}>Clear</button>
        </form>
      </AnimatedCard>

      <AnimatedCard>
        <h3>By Category</h3>
        <div className="separator" />
        <Pie
          data={{
            labels: byCategory.map(b => b.category),
            datasets: [{ data: byCategory.map(b => b.total), backgroundColor: byCategory.map(b => b.color || '#6c8cff') }]
          }}
          options={pieOptions}
        />
      </AnimatedCard>

      <AnimatedCard>
        <h3>Trend</h3>
        <div className="separator" />
        <Line
          data={{
            labels: trend.map(p => p.date),
            datasets: [{ label: 'Daily Total', data: trend.map(p => p.total), borderColor: '#6c8cff' }]
          }}
          options={lineOptions}
        />
      </AnimatedCard>
    </div>
  );
}
