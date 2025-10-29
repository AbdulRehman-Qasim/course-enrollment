import type { NextApiRequest, NextApiResponse } from 'next';
import supabase from '../../../lib/supabaseServer';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'GET') {
    const { data, error } = await supabase
      .from('expenses')
      .select('id, title, amount, spent_at, category_id, notes, categories(id, name, color)')
      .order('spent_at', { ascending: false })
      .order('id', { ascending: false });
    if (error) return res.status(500).json({ error: error.message });
    return res.status(200).json(data ?? []);
  }

  if (req.method === 'POST') {
    const { title, amount, spent_at, category_id, notes } = req.body as {
      title?: string; amount?: number; spent_at?: string; category_id?: number | null; notes?: string | null
    };
    if (!title || amount === undefined || !spent_at) return res.status(400).json({ error: 'title, amount, spent_at required' });
    const { data, error } = await supabase
      .from('expenses')
      .insert({ title, amount, spent_at, category_id: category_id ?? null, notes: notes ?? null })
      .select('id, title, amount, spent_at, category_id, notes')
      .single();
    if (error) return res.status(500).json({ error: error.message });
    return res.status(201).json(data);
  }

  res.setHeader('Allow', ['GET', 'POST']);
  return res.status(405).end('Method Not Allowed');
}
