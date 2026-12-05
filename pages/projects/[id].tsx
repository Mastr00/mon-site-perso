import ProjectStory from '@/components/projects/ProjectStory';
import { fetchPublishedProjects, fetchPublishedProjectById } from '@/lib/server/projectRepository';

export default ProjectStory;

export async function getStaticPaths() {
  try {
    const projects = await fetchPublishedProjects();
    const paths = projects.map((p) => ({ params: { id: p.id } }));
    return { paths, fallback: 'blocking' as const };
  } catch (e) {
    const msg = e instanceof Error ? e.message : JSON.stringify(e);
    const hasUrl = !!process.env.NEXT_PUBLIC_SUPABASE_URL;
    const hasKey = !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    console.error(
      `[projects/[id]] getStaticPaths FAILED | hasUrl=${hasUrl} hasKey=${hasKey} | err=${msg}`
    );
    return { paths: [], fallback: 'blocking' as const };
  }
}

export async function getStaticProps({ params }: { params: { id: string } }) {
  try {
    const project = await fetchPublishedProjectById(params.id);
    if (!project) return { notFound: true, revalidate: 60 };
    return {
      props: { project },
      revalidate: 60,
    };
  } catch (e) {
    const msg = e instanceof Error ? e.message : JSON.stringify(e);
    console.error(`[projects/[id]] getStaticProps FAILED id=${params.id} | err=${msg}`);
    return { notFound: true, revalidate: 10 };
  }
}
