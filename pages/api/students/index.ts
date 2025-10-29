import type { NextApiRequest, NextApiResponse } from 'next';
export default function handler(_req: NextApiRequest, res: NextApiResponse) {
  res.status(404).json({ error: 'Deprecated endpoint. Use /api/expenses or /api/categories.' });
}