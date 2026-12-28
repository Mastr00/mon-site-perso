import type { GithubUser } from '@/lib/server/github';

// `githubUser` comes pre-fetched from getServerSideProps by the dashboard route
// so the dashboard renders instantly with no client-side spinner.
export default function GithubWidget({ githubUser }: { githubUser: GithubUser | null }) {
  return (
    <section>
      <h2>GitHub</h2>
      {githubUser ? (
        <>
          <a className="text-link" href={githubUser.html_url} target="_blank" rel="noreferrer">
            @{githubUser.login}
          </a>
          <dl className="admin-counts">
            <div>
              <dt>Dépôts</dt>
              <dd>{githubUser.public_repos}</dd>
            </div>
            <div>
              <dt>Abonnés</dt>
              <dd>{githubUser.followers}</dd>
            </div>
          </dl>
        </>
      ) : (
        <p>GitHub ne répond pas pour le moment.</p>
      )}
    </section>
  );
}
