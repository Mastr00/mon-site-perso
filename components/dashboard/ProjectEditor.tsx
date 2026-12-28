import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
  type ReactNode,
} from 'react';
import { Loader2, Upload } from 'lucide-react';
import type { AdminProject } from '@/lib/projects/types';
import { readProjectVideo } from '@/lib/projects/media';
import { bilingualFields, formToProject, projectToForm, type ProjectForm } from './projectForm';
import { removeProject, saveProject, uploadProjectImage } from './projectRequests';

const mediaFields = [
  {
    field: 'image',
    label: 'Photo du projet',
    uploadLabel: 'Téléverser une image',
    accept: 'image/png,image/jpeg,image/webp,image/gif',
    placeholder: '/images/projects/… ou https://…',
  },
  {
    field: 'video',
    label: 'Vidéo ou GIF',
    uploadLabel: 'Téléverser un GIF (5 Mo maximum)',
    accept: 'image/gif',
    placeholder: 'https://youtu.be/… ou https://…/demo.mp4',
  },
  {
    field: 'schematic',
    label: 'Schéma électrique ou PCB',
    uploadLabel: 'Téléverser un schéma',
    accept: 'image/png,image/jpeg,image/webp',
    placeholder: '/images/projects/… ou https://…',
  },
] as const;

type UploadField = (typeof mediaFields)[number]['field'];

type Props = {
  project?: AdminProject | null;
  mode: 'create' | 'edit';
  onSaved: (project: AdminProject) => void;
  onDeleted: (id: string) => void;
  onCancel: () => void;
};

export default function ProjectEditor({ project, mode, onSaved, onDeleted, onCancel }: Props) {
  const [form, setForm] = useState(() => projectToForm(project));
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState<UploadField | null>(null);
  const [error, setError] = useState('');
  const locked = busy || uploading !== null;
  const heading = useRef<HTMLHeadingElement>(null);

  // L’éditeur remplace la liste : on repart du haut du formulaire.
  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView({ block: 'center' });
  }, []);

  function set<K extends keyof ProjectForm>(key: K, value: ProjectForm[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (locked) return;
    const payload = formToProject(form);
    if (!payload.id) {
      setError('Identifiant requis.');
      return;
    }
    if (payload.video && !readProjectVideo(payload.video)) {
      setError('Utilisez un lien YouTube ou une adresse de fichier vidéo ou GIF.');
      return;
    }
    await runMutation(async () => onSaved(await saveProject(payload, mode)));
  }

  async function handleDelete() {
    if (!project || locked || !confirm(`Supprimer le projet « ${project.id} » ?`)) return;
    await runMutation(async () => {
      await removeProject(project.id);
      onDeleted(project.id);
    });
  }

  async function runMutation(action: () => Promise<void>) {
    setBusy(true);
    setError('');
    try {
      await action();
    } catch (error) {
      setError(error instanceof Error ? error.message : String(error));
    } finally {
      setBusy(false);
    }
  }

  async function handleUpload(file: File, field: UploadField) {
    if (locked) return;
    if (file.size > 5 * 1024 * 1024) {
      setError('Image trop lourde (5 Mo maximum).');
      return;
    }
    setUploading(field);
    setError('');
    try {
      set(field, await uploadProjectImage(file));
    } catch (error) {
      setError(error instanceof Error ? error.message : String(error));
    } finally {
      setUploading(null);
    }
  }

  return (
    <form onSubmit={handleSave} className="panel admin-form">
      <div className="admin-title">
        <h2 ref={heading} tabIndex={-1}>
          {mode === 'create' ? 'Nouveau projet' : project?.title.fr || project?.id}
        </h2>
        <button type="button" onClick={onCancel} disabled={locked} className="text-link">
          Retour à la liste
        </button>
      </div>

      <fieldset disabled={locked}>
        <Field id="id" label="Adresse du projet (minuscules et tirets, définitive)">
          <input
            id="id"
            type="text"
            value={form.id}
            onChange={(e) => set('id', e.target.value)}
            disabled={mode === 'edit'}
            placeholder="mon-projet"
          />
        </Field>

        {bilingualFields.map(({ key, label, multiline }) => (
          <div className="admin-pair" key={key}>
            {(['fr', 'en'] as const).map((locale) => {
              const id = `${key}-${locale}`;
              const props = {
                id,
                value: form[key][locale],
                onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
                  setForm((current) => ({
                    ...current,
                    [key]: { ...current[key], [locale]: event.target.value },
                  })),
              };
              return (
                <Field key={locale} id={id} label={`${label} ${locale.toUpperCase()}`}>
                  {multiline ? <textarea {...props} rows={3} /> : <input {...props} />}
                </Field>
              );
            })}
          </div>
        ))}

        <Field id="tags" label="Tags (séparés par une virgule)">
          <input
            id="tags"
            value={form.tags}
            onChange={(e) => set('tags', e.target.value)}
            placeholder="IoT, ESP32, C++"
          />
        </Field>

        <Field id="hardware" label="Matériel / Stack (séparés par une virgule)">
          <input
            id="hardware"
            value={form.hardware}
            onChange={(e) => set('hardware', e.target.value)}
            placeholder="ESP32-S3, OLED, DHT22"
          />
        </Field>

        <div className="admin-pair">
          <Field id="demo" label="Lien démo">
            <input
              id="demo"
              value={form.demo}
              onChange={(e) => set('demo', e.target.value)}
              placeholder="https://…"
            />
          </Field>
          <Field id="repo" label="Dépôt GitHub">
            <input
              id="repo"
              value={form.repo}
              onChange={(e) => set('repo', e.target.value)}
              placeholder="https://github.com/…"
            />
          </Field>
        </div>

        {mediaFields.map(({ field, label, uploadLabel, accept, placeholder }) => (
          <Field key={field} id={field} label={label}>
            <div className="admin-media">
              <input
                id={field}
                value={form[field]}
                onChange={(event) => set(field, event.target.value)}
                placeholder={placeholder}
              />
              <label className="button button-line">
                {uploading === field ? (
                  <Loader2 size={16} className="spin" />
                ) : (
                  <Upload size={16} />
                )}
                <span>{uploading === field ? 'Envoi…' : uploadLabel}</span>
                <input
                  type="file"
                  accept={accept}
                  className="sr-only"
                  onChange={(event) => {
                    const file = event.currentTarget.files?.[0];
                    if (file) void handleUpload(file, field);
                    event.currentTarget.value = '';
                  }}
                />
              </label>
              {field !== 'video' && form[field] && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={form[field]}
                  alt={field === 'image' ? 'Aperçu de la photo' : 'Aperçu du schéma'}
                />
              )}
            </div>
          </Field>
        ))}

        <Field id="metrics" label="Chiffres clés, un par ligne : valeur | libellé FR | libellé EN">
          <textarea
            id="metrics"
            rows={4}
            value={form.metrics}
            onChange={(e) => set('metrics', e.target.value)}
            spellCheck={false}
            placeholder={'12 h | Autonomie | Battery life\n30 Hz | Rafraîchissement | Refresh rate'}
          />
        </Field>

        <div className="admin-pair">
          <Field id="displayOrder" label="Ordre d'affichage">
            <input
              id="displayOrder"
              type="number"
              value={form.displayOrder}
              onChange={(e) => set('displayOrder', e.target.valueAsNumber || 0)}
            />
          </Field>
          <label className="admin-check">
            <input
              type="checkbox"
              checked={form.published}
              onChange={(e) => set('published', e.target.checked)}
            />
            Publié (visible sur le site)
          </label>
        </div>

        {error && (
          <p role="alert" className="admin-error">
            {error}
          </p>
        )}

        <div className="actions">
          <button type="submit" className="button button-navy">
            {busy && <Loader2 size={18} className="spin" aria-hidden="true" />}
            {busy ? 'Un instant…' : 'Enregistrer'}
          </button>
          <button type="button" onClick={onCancel} className="button button-line">
            Annuler
          </button>
          {mode === 'edit' && (
            <button type="button" onClick={handleDelete} className="button admin-delete">
              Supprimer
            </button>
          )}
        </div>
      </fieldset>
    </form>
  );
}

function Field({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id}>{label}</label>
      {children}
    </div>
  );
}
