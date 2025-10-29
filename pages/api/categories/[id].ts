import type { NextApiRequest, NextApiResponse } from 'next';
import supabase from '../../../lib/supabaseServer';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const id = Number(req.query.id);
  if (!id || Number.isNaN(id)) return res.status(400).json({ error: 'Invalid id' });

  if (req.method === 'PUT') {
    const { name, color } = req.body as { name?: string; color?: string };
    const updates: Record<string, any> = {};
    if (typeof name === 'string') updates.name = name;
    if (typeof color === 'string') updates.color = color;
    const { data, error } = await supabase
      .from('categories')
      .update(updates)
      .eq('id', id)
      .select()
      .single();
    if (error) return res.status(500).json({ error: error.message });
    return res.status(200).json(data);
  }

  if (req.method === 'DELETE') {
    const { error } = await supabase.from('categories').delete().eq('id', id);
    if (error) return res.status(500).json({ error: error.message });
    return res.status(204).end();
  }

  res.setHeader('Allow', ['PUT', 'DELETE']);
  return res.status(405).end('Method Not Allowed');
}
