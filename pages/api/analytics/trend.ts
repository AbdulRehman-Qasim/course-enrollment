import type { NextApiRequest, NextApiResponse } from 'next';
import supabase from '../../../lib/supabaseServer';
import { addDays, format, startOfMonth, subDays } from 'date-fns';

function parseRange(req: NextApiRequest) {
  const from = (req.query.from as string) || format(subDays(new Date(), 29), 'yyyy-MM-dd');
  const to = (req.query.to as string) || format(new Date(), 'yyyy-MM-dd');
  const category_id = req.query.category_id ? Number(req.query.category_id) : undefined;
  return { from, to, category_id };
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { from, to, category_id } = parseRange(req);
  const { data, error } = await supabase
    .from('expenses')
    .select('amount, spent_at, category_id')
    .gte('spent_at', from)
    .lte('spent_at', to)
    .order('spent_at');
  if (error) return res.status(500).json({ error: error.message });

  const filtered = (data || []).filter(e => (category_id ? e.category_id === category_id : true));

  // Build daily series between from..to
  const fromDate = new Date(from);
  const toDate = new Date(to);
  const days: string[] = [];
  for (let d = fromDate; d <= toDate; d = addDays(d, 1)) {
    days.push(format(d, 'yyyy-MM-dd'));
  }
  const totalsByDay = new Map<string, number>();
  for (const day of days) totalsByDay.set(day, 0);
  for (const row of filtered) {
    const day = row.spent_at;
    totalsByDay.set(day, (totalsByDay.get(day) || 0) + Number(row.amount || 0));
  }
  const series = days.map(d => ({ date: d, total: Number((totalsByDay.get(d) || 0).toFixed(2)) }));
  return res.status(200).json(series);
}
