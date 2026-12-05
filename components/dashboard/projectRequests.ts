import type { AdminProject } from '@/lib/projects/types';

async function checkResponse(response: Response) {
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.error || `HTTP ${response.status}`);
  }
}

export async function saveProject(project: AdminProject, mode: 'create' | 'edit') {
  const url =
    mode === 'create' ? '/api/projects' : `/api/projects/${encodeURIComponent(project.id)}`;
  const response = await fetch(url, {
    method: mode === 'create' ? 'POST' : 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(project),
  });
  await checkResponse(response);
  const body: { project: AdminProject } = await response.json();
  return body.project;
}

export async function removeProject(projectId: string) {
  const response = await fetch(`/api/projects/${encodeURIComponent(projectId)}`, {
    method: 'DELETE',
  });
  await checkResponse(response);
}

export async function uploadProjectImage(file: File) {
  const dataBase64 = await fileToBase64(file);
  const response = await fetch('/api/upload-image', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ fileName: file.name, contentType: file.type, dataBase64 }),
  });
  await checkResponse(response);
  const body: { publicUrl: string } = await response.json();
  return body.publicUrl;
}

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const s = String(reader.result ?? '');
      const comma = s.indexOf(',');
      resolve(comma >= 0 ? s.slice(comma + 1) : s);
    };
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}
