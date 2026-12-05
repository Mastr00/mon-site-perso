import { getSession, withPageAuthRequired } from '@auth0/nextjs-auth0';
import Dashboard from '@/components/dashboard/Dashboard';
import { isAdmin } from '@/lib/server/adminAuth';
import { fetchGithubUser } from '@/lib/server/github';
import { fetchAdminProjects } from '@/lib/server/projectRepository';
import { GITHUB_USER } from '@/lib/site';

export default Dashboard;

export const getServerSideProps = withPageAuthRequired({
  async getServerSideProps(ctx) {
    const session = await getSession(ctx.req, ctx.res);
    if (!isAdmin(session?.user)) {
      return { redirect: { destination: '/', permanent: false } };
    }

    const [projects, github] = await Promise.allSettled([
      fetchAdminProjects(),
      fetchGithubUser(GITHUB_USER),
    ]);
    if (projects.status === 'rejected') console.error('[dashboard]', projects.reason);
    return {
      props: {
        initialProjects: projects.status === 'fulfilled' ? projects.value : [],
        projectsUnavailable: projects.status === 'rejected',
        githubUser: github.status === 'fulfilled' ? github.value : null,
      },
    };
  },
});
