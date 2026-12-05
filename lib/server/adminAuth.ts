import type { NextApiRequest, NextApiResponse } from 'next';
import { getSession } from '@auth0/nextjs-auth0';

export function isAdmin(user: { email?: string; email_verified?: boolean } | undefined): boolean {
  const email = process.env.ADMIN_EMAIL;
  return Boolean(email && user?.email === email && user.email_verified !== false);
}

// Returns true if the request comes from the admin user.
// Writes a 401/403 on the response if not and returns false.
export async function requireAdmin(req: NextApiRequest, res: NextApiResponse): Promise<boolean> {
  const session = await getSession(req, res);
  if (!session?.user) {
    res.status(401).json({ error: 'Unauthorized' });
    return false;
  }
  if (!isAdmin(session.user)) {
    res.status(403).json({ error: 'Forbidden' });
    return false;
  }
  return true;
}
