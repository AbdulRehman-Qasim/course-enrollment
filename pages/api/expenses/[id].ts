import type { NextApiRequest, NextApiResponse } from 'next';
import supabase from '../../../lib/supabaseServer';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const id = Number(req.query.id);
  if (!id || Number.isNaN(id)) return res.status(400).json({ error: 'Invalid id' });

  if (req.method === 'PUT') {
    const { title, amount, spent_at, category_id, notes } = req.body as {
      title?: string; amount?: number; spent_at?: string; category_id?: number | null; notes?: string | null
    };
    const updates: Record<string, any> = {};
    if (typeof title === 'string') updates.title = title;
    if (typeof amount === 'number') updates.amount = amount;
    if (typeof spent_at === 'string') updates.spent_at = spent_at;
    if (category_id !== undefined) updates.category_id = category_id;
    if (notes !== undefined) updates.notes = notes;
    const { data, error } = await supabase
      .from('expenses')
      .update(updates)
      .eq('id', id)
      .select('id, title, amount, spent_at, category_id, notes')
      .single();
    if (error) return res.status(500).json({ error: error.message });
    return res.status(200).json(data);
  }

  if (req.method === 'DELETE') {
    const { error } = await supabase.from('expenses').delete().eq('id', id);
    if (error) return res.status(500).json({ error: error.message });
    return res.status(204).end();
  }

  res.setHeader('Allow', ['PUT', 'DELETE']);
  return res.status(405).end('Method Not Allowed');
}
