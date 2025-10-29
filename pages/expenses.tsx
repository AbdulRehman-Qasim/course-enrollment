import { useEffect, useMemo, useState } from 'react';
import type { Category } from './categories';

export type Expense = {
  id: number;
  title: string;
  amount: number;
  spent_at: string; // ISO date
  category_id: number | null;
  notes?: string | null;
  categories?: { id: number; name: string; color: string } | null;
};

import AnimatedCard from '../components/AnimatedCard';
import { motion, AnimatePresence } from 'framer-motion';
import { FiEdit2, FiTrash2, FiPlus, FiDollarSign, FiFilter, FiList } from 'react-icons/fi';
import { categoryIcon } from '../components/icons';

export default function ExpensesPage() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);

  // Form state
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [categoryId, setCategoryId] = useState<number | ''>('');
  const [notes, setNotes] = useState('');

  // Filters
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [catFilter, setCatFilter] = useState<number | ''>('');

  async function load() {
    const [eRes, cRes] = await Promise.all([
      fetch('/api/expenses'),
      fetch('/api/categories'),
    ]);
    setExpenses(await eRes.json());
    setCategories(await cRes.json());
  }
  useEffect(() => { load(); }, []);

  async function add(e: React.FormEvent) {
    e.preventDefault();
    await fetch('/api/expenses', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title,
        amount: Number(amount),
        spent_at: date,
        category_id: categoryId ? Number(categoryId) : null,
        notes: notes || null,
      })
    });
    setTitle(''); setAmount(''); setNotes(''); setCategoryId('');
    await load();
  }

  async function edit(exp: Expense) {
    const newTitle = window.prompt('Title', exp.title) ?? exp.title;
    const newAmountStr = window.prompt('Amount', String(exp.amount)) ?? String(exp.amount);
    const newDate = window.prompt('Date (YYYY-MM-DD)', exp.spent_at.slice(0,10)) ?? exp.spent_at.slice(0,10);
    await fetch(`/api/expenses/${exp.id}`, {
      method: 'PUT', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: newTitle, amount: Number(newAmountStr), spent_at: newDate })
    });
    await load();
  }

  async function remove(id: number) {
    if (!confirm('Delete this expense?')) return;
    await fetch(`/api/expenses/${id}`, { method: 'DELETE' });
    await load();
  }

  const filtered = useMemo(() => {
    return expenses.filter(e => {
      const d = e.spent_at.slice(0,10);
      if (from && d < from) return false;
      if (to && d > to) return false;
      if (catFilter && e.category_id !== Number(catFilter)) return false;
      return true;
    });
  }, [expenses, from, to, catFilter]);

  const total = filtered.reduce((s, e) => s + Number(e.amount || 0), 0);

  return (
    <div className="grid">
      <AnimatedCard>
<h2><FiDollarSign /> Add Expense</h2>
        <form onSubmit={add}>
          <input placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} required />
          <input type="number" step="0.01" placeholder="Amount" value={amount} onChange={e => setAmount(e.target.value)} required />
          <input type="date" value={date} onChange={e => setDate(e.target.value)} required />
          <select value={categoryId} onChange={e => setCategoryId(Number(e.target.value) || '')}>
            <option value="">No Category</option>
            {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <input placeholder="Notes (optional)" value={notes} onChange={e => setNotes(e.target.value)} />
          <button className="btn-icon"><FiPlus /> Add</button>
        </form>
      </AnimatedCard>

      <AnimatedCard>
<h2><FiFilter /> Filters</h2>
        <form onSubmit={e => e.preventDefault()}>
          <input type="date" value={from} onChange={e => setFrom(e.target.value)} placeholder="From" />
          <input type="date" value={to} onChange={e => setTo(e.target.value)} placeholder="To" />
          <select value={catFilter} onChange={e => setCatFilter(Number(e.target.value) || '')}>
            <option value="">All Categories</option>
            {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <button className="ghost" onClick={() => { setFrom(''); setTo(''); setCatFilter(''); }}>Clear</button>
        </form>
        <div className="separator" />
        <div className="muted">Total: <b>${total.toFixed(2)}</b> • Items: <b>{filtered.length}</b></div>
      </AnimatedCard>

      <AnimatedCard>
<h2><FiList /> Expenses</h2>
        <table className="table">
          <thead><tr><th>Date</th><th>Title</th><th>Category</th><th>Amount</th><th>Actions</th></tr></thead>
          <tbody>
            <AnimatePresence>
              {filtered.map(e => (
                <motion.tr key={e.id}
                  initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                >
                  <td>{e.spent_at.slice(0,10)}</td>
                  <td>{e.title} {e.notes ? <span className="muted">— {e.notes}</span> : null}</td>
                  <td>
                    {e.categories?.name ? (
                      <span className="badge" style={{ background: e.categories.color, display:'inline-flex', alignItems:'center', gap:6 }}>
                        <span style={{ display:'inline-flex' }}>{categoryIcon(e.categories.name)}</span>
                        {e.categories.name}
                      </span>
                    ) : <span className="muted">—</span>}
                  </td>
                  <td>${Number(e.amount).toFixed(2)}</td>
                  <td>
                    <button className="secondary btn-icon" onClick={() => edit(e)}><FiEdit2 /> Edit</button>{' '}
                    <button className="danger btn-icon" onClick={() => remove(e.id)}><FiTrash2 /> Delete</button>
                  </td>
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
      </AnimatedCard>
    </div>
  );
}
