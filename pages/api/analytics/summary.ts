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
  const q = supabase.from('expenses').select('amount, spent_at, category_id');
  // Filters will be applied after fetching for simplicity in this lab-sized app
  const { data, error } = await q
    .gte('spent_at', from)
    .lte('spent_at', to);
  if (error) return res.status(500).json({ error: error.message });

  const filtered = (data || []).filter(e => (category_id ? e.category_id === category_id : true));
  const total = filtered.reduce((s: number, e: any) => s + Number(e.amount || 0), 0);
  const days = new Set(filtered.map((e: any) => e.spent_at)).size || 1;
  const result = {
    total: Number(total.toFixed(2)),
    count: filtered.length,
    average_per_day: Number((total / days).toFixed(2)),
  };
  return res.status(200).json(result);
}
