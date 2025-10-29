import type { NextApiRequest, NextApiResponse } from 'next';
import supabase from '../../../lib/supabaseServer';
import { format, startOfMonth } from 'date-fns';

function parseRange(req: NextApiRequest) {
  const from = (req.query.from as string) || format(startOfMonth(new Date()), 'yyyy-MM-dd');
  const to = (req.query.to as string) || format(new Date(), 'yyyy-MM-dd');
  const category_id = req.query.category_id ? Number(req.query.category_id) : undefined;
  return { from, to, category_id };
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { from, to, category_id } = parseRange(req);
  const { data, error } = await supabase
    .from('expenses')
    .select('amount, category_id, categories(name, color)')
    .gte('spent_at', from)
    .lte('spent_at', to);
  if (error) return res.status(500).json({ error: error.message });

  type Row = { amount: number; category_id: number | null; categories: any };
  const map = new Map<string, { total: number; color: string }>();
  for (const row of (data as Row[] | null) || []) {
    if (category_id && row.category_id !== category_id) continue;
    const cat = Array.isArray(row.categories) ? row.categories[0] : row.categories;
    const name = cat?.name || 'Uncategorized';
    const color = cat?.color || '#6c8cff';
    const prev = map.get(name) || { total: 0, color };
    prev.total += Number(row.amount || 0);
    prev.color = color;
    map.set(name, prev);
  }

  const result = Array.from(map.entries()).map(([category, v]) => ({ category, total: Number(v.total.toFixed(2)), color: v.color }));
  return res.status(200).json(result);
}
