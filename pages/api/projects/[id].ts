import type { NextApiRequest, NextApiResponse } from 'next';
import { requireAdmin } from '@/lib/server/adminAuth';
import {
  deleteProject,
  fetchPublishedProjectById,
  updateProject,
} from '@/lib/server/projectRepository';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { id } = req.query;
  if (typeof id !== 'string' || !id) return res.status(400).json({ error: 'Invalid id' });

  try {
    if (req.method === 'GET') {
      const project = await fetchPublishedProjectById(id);
      if (!project) return res.status(404).json({ error: 'Not found' });
      return res.status(200).json({ project });
    }

    if (req.method === 'PATCH' || req.method === 'PUT') {
      if (!(await requireAdmin(req, res))) return;
      const project = await updateProject({ ...req.body, id });
      if (!project) return res.status(404).json({ error: 'Not found' });
      return res.status(200).json({ project });
    }

    if (req.method === 'DELETE') {
      if (!(await requireAdmin(req, res))) return;
      await deleteProject(id);
      return res.status(204).end();
    }

    res.setHeader('Allow', 'GET, PATCH, PUT, DELETE');
    return res.status(405).json({ error: 'Method Not Allowed' });
  } catch (error) {
    console.error('[api/projects/id]', error);
    return res.status(500).json({ error: 'Impossible de traiter le projet.' });
  }
}
