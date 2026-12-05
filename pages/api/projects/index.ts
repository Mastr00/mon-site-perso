import type { NextApiRequest, NextApiResponse } from 'next';
import type { ProjectInput } from '@/lib/projects/types';
import { fetchPublishedProjects, insertProject } from '@/lib/server/projectRepository';
import { requireAdmin } from '@/lib/server/adminAuth';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    if (req.method === 'GET') {
      return res.status(200).json({ projects: await fetchPublishedProjects() });
    }

    if (req.method === 'POST') {
      if (!(await requireAdmin(req, res))) return;
      const body = req.body as ProjectInput | undefined;
      if (typeof body?.id !== 'string' || !body.id.trim()) {
        return res.status(400).json({ error: 'id is required' });
      }

      return res.status(201).json({ project: await insertProject(body) });
    }

    res.setHeader('Allow', 'GET, POST');
    return res.status(405).json({ error: 'Method Not Allowed' });
  } catch (error) {
    console.error('[api/projects]', error);
    return res.status(500).json({ error: 'Impossible de traiter les projets.' });
  }
}
