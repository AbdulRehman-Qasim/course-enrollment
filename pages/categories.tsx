import { useEffect, useState } from 'react';

export type Category = { id: number; name: string; color: string };

import AnimatedCard from '../components/AnimatedCard';
import { FiEdit2, FiTrash2, FiPlus, FiTag, FiGrid } from 'react-icons/fi';
import { categoryIcon } from '../components/icons';

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [name, setName] = useState('');
  const [color, setColor] = useState('#6c8cff');

  async function load() {
    const res = await fetch('/api/categories');
    setCategories(await res.json());
  }

  useEffect(() => { load(); }, []);

  async function add(e: React.FormEvent) {
    e.preventDefault();
    await fetch('/api/categories', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name, color }) });
    setName('');
    await load();
  }

  async function edit(c: Category) {
    const newName = window.prompt('Category name', c.name) ?? c.name;
    const newColor = window.prompt('Color (hex)', c.color) ?? c.color;
    await fetch(`/api/categories/${c.id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: newName, color: newColor }) });
    await load();
  }

  async function remove(id: number) {
    if (!confirm('Delete this category?')) return;
    await fetch(`/api/categories/${id}`, { method: 'DELETE' });
    await load();
  }

  return (
    <div className="grid">
      <AnimatedCard>
<h2><FiTag /> Add Category</h2>
        <form onSubmit={add}>
          <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} required />
          <input type="color" value={color} onChange={e => setColor(e.target.value)} />
          <button className="btn-icon"><FiPlus /> Add</button>
        </form>
      </AnimatedCard>

      <AnimatedCard>
<h2><FiGrid /> Categories</h2>
        <table className="table">
          <thead><tr><th>ID</th><th>Name</th><th>Color</th><th>Actions</th></tr></thead>
          <tbody>
            {categories.map(c => (
              <tr key={c.id}>
                <td>{c.id}</td>
                <td style={{ display:'flex', alignItems:'center', gap:8 }}>
                  <span style={{ display:'inline-flex' }}>{categoryIcon(c.name)}</span>
                  {c.name}
                </td>
                <td><span className="badge" style={{ background: c.color }}>{c.color}</span></td>
                <td>
                  <button className="secondary btn-icon" onClick={() => edit(c)}><FiEdit2 /> Edit</button>{' '}
                  <button className="danger btn-icon" onClick={() => remove(c.id)}><FiTrash2 /> Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </AnimatedCard>
    </div>
  );
}
