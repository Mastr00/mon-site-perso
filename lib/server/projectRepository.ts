import type { AdminProject, Project, ProjectInput } from '../projects/types';
import { projectToRow, rowToAdminProject, rowToProject, type ProjectRow } from './projectRows';
import { createAdminClient, getSupabase } from './supabase';

// Fetch all published projects (ordered). Used by getStaticProps.
export async function fetchPublishedProjects(): Promise<Project[]> {
  const { data, error } = await getSupabase()
    .from('projects')
    .select('*')
    .eq('published', true)
    .order('display_order', { ascending: true });
  if (error) {
    throw new Error(
      `Supabase query failed: ${error.message} (code=${error.code}, details=${error.details})`
    );
  }
  return (data as ProjectRow[]).map(rowToProject);
}

// Fetch one published project by id. Returns null if not found.
export async function fetchPublishedProjectById(id: string): Promise<Project | null> {
  const { data, error } = await getSupabase()
    .from('projects')
    .select('*')
    .eq('published', true)
    .eq('id', id)
    .maybeSingle();
  if (error) {
    throw new Error(
      `Supabase query failed: ${error.message} (code=${error.code}, details=${error.details})`
    );
  }
  return data ? rowToProject(data as ProjectRow) : null;
}

export async function fetchAdminProjects(): Promise<AdminProject[]> {
  const { data, error } = await createAdminClient()
    .from('projects')
    .select('*')
    .order('display_order', { ascending: true });
  if (error) throw error;
  return (data as ProjectRow[]).map(rowToAdminProject);
}

export async function insertProject(input: ProjectInput): Promise<AdminProject> {
  const { data, error } = await createAdminClient()
    .from('projects')
    .insert(projectToRow(input))
    .select('*')
    .single();
  if (error) throw error;
  return rowToAdminProject(data as ProjectRow);
}

export async function updateProject(input: ProjectInput): Promise<AdminProject | null> {
  const { id, ...changes } = projectToRow(input);
  const { data, error } = await createAdminClient()
    .from('projects')
    .update(changes)
    .eq('id', id)
    .select('*')
    .maybeSingle();
  if (error) throw error;
  return data ? rowToAdminProject(data as ProjectRow) : null;
}

export async function deleteProject(id: string): Promise<void> {
  const { error } = await createAdminClient().from('projects').delete().eq('id', id);
  if (error) throw error;
}
