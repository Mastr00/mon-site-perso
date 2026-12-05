import { useState, type ChangeEvent, type FormEvent, type ReactNode } from 'react';
import { Save, Trash2, Upload, X, Loader2 } from 'lucide-react';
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
    <form
      onSubmit={handleSave}
      className="bg-cyber-50 dark:bg-cyber-900 border border-cyber-200 dark:border-cyber-800 rounded-sm p-6 space-y-4"
    >
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold font-mono text-cyber-950 dark:text-cyber-100">
          {mode === 'create' ? '＋ Nouveau projet' : `Éditer — ${project?.id}`}
        </h3>
        <button
          type="button"
          onClick={onCancel}
          disabled={locked}
          className="text-cyber-500 hover:text-cyber-accent"
          aria-label="Fermer"
        >
          <X size={18} />
        </button>
      </div>

      {error && (
        <div
          role="alert"
          className="text-sm text-red-500 bg-red-500/10 border border-red-500/30 rounded-sm p-2"
        >
          {error}
        </div>
      )}

      <fieldset disabled={locked} className="min-w-0 space-y-4">
        <Field id="id" label="Slug / ID (unique, kebab-case)" disabled={mode === 'edit'}>
          <input
            id="id"
            type="text"
            value={form.id}
            onChange={(e) => set('id', e.target.value)}
            disabled={mode === 'edit'}
            className={inputCls}
            placeholder="mon-projet"
          />
        </Field>

        {bilingualFields.map(({ key, label, multiline }) => (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3" key={key}>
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
                className: inputCls,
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
            className={inputCls}
            placeholder="IoT, ESP32, C++"
          />
        </Field>

        <Field id="hardware" label="Matériel / Stack (séparés par une virgule)">
          <input
            id="hardware"
            value={form.hardware}
            onChange={(e) => set('hardware', e.target.value)}
            className={inputCls}
            placeholder="ESP32-S3, OLED, DHT22"
          />
        </Field>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <Field id="demo" label="Lien démo">
            <input
              id="demo"
              value={form.demo}
              onChange={(e) => set('demo', e.target.value)}
              className={inputCls}
              placeholder="https://…"
            />
          </Field>
          <Field id="repo" label="Dépôt GitHub">
            <input
              id="repo"
              value={form.repo}
              onChange={(e) => set('repo', e.target.value)}
              className={inputCls}
              placeholder="https://github.com/…"
            />
          </Field>
        </div>

        {mediaFields.map(({ field, label, uploadLabel, accept, placeholder }) => (
          <Field key={field} id={field} label={label}>
            <div className="flex flex-col gap-2">
              <input
                id={field}
                value={form[field]}
                onChange={(event) => set(field, event.target.value)}
                className={inputCls}
                placeholder={placeholder}
              />
              <label className="inline-flex items-center gap-2 px-3 py-2 bg-cyber-100 dark:bg-cyber-800 border border-cyber-200 dark:border-cyber-700 rounded-sm cursor-pointer hover:border-cyber-accent/50 focus-within:border-cyber-accent w-fit">
                {uploading === field ? (
                  <Loader2 size={16} className="animate-spin" />
                ) : (
                  <Upload size={16} />
                )}
                <span className="text-sm">{uploading === field ? 'Envoi…' : uploadLabel}</span>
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
                  className={`h-32 w-auto rounded-sm border border-cyber-200 dark:border-cyber-700 ${field === 'image' ? 'object-cover' : 'object-contain bg-white'}`}
                />
              )}
            </div>
          </Field>
        ))}

        <Field
          id="metrics"
          label="Chiffres clés — une ligne par chiffre : valeur | libellé FR | libellé EN"
        >
          <textarea
            id="metrics"
            rows={4}
            value={form.metrics}
            onChange={(e) => set('metrics', e.target.value)}
            className={`${inputCls} font-mono`}
            placeholder={'12 h | Autonomie | Battery life\n30 Hz | Rafraîchissement | Refresh rate'}
          />
        </Field>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <Field id="displayOrder" label="Ordre d'affichage">
            <input
              id="displayOrder"
              type="number"
              value={form.displayOrder}
              onChange={(e) => set('displayOrder', e.target.valueAsNumber || 0)}
              className={inputCls}
            />
          </Field>
          <label className="flex items-end gap-2 pb-3">
            <input
              type="checkbox"
              checked={form.published}
              onChange={(e) => set('published', e.target.checked)}
              className="w-4 h-4 accent-cyber-accent"
            />
            <span className="text-sm text-cyber-700 dark:text-cyber-100">
              Publié (visible sur /portfolio)
            </span>
          </label>
        </div>

        <div className="flex items-center gap-3 pt-3 border-t border-cyber-200 dark:border-cyber-800">
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-4 py-2 bg-cyber-cta hover:bg-cyber-accent text-white font-bold rounded-sm disabled:opacity-50"
          >
            {busy ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
            Enregistrer
          </button>
          {mode === 'edit' && (
            <button
              type="button"
              onClick={handleDelete}
              className="inline-flex items-center gap-2 px-4 py-2 bg-red-500/10 border border-red-500/40 text-red-500 hover:bg-red-500 hover:text-white rounded-sm disabled:opacity-50"
            >
              <Trash2 size={16} />
              Supprimer
            </button>
          )}
          <button
            type="button"
            onClick={onCancel}
            className="ml-auto px-4 py-2 text-cyber-500 hover:text-cyber-950 dark:hover:text-cyber-100"
          >
            Annuler
          </button>
        </div>
      </fieldset>
    </form>
  );
}

const inputCls =
  'w-full px-3 py-2 rounded-sm bg-cyber-100 dark:bg-cyber-800 text-cyber-950 dark:text-cyber-100 border border-cyber-200 dark:border-cyber-700 focus:border-cyber-accent outline-none text-sm disabled:opacity-60';

function Field({
  id,
  label,
  children,
  disabled,
}: {
  id: string;
  label: string;
  children: ReactNode;
  disabled?: boolean;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className={`block text-xs font-semibold mb-1 ${disabled ? 'text-cyber-400' : 'text-cyber-700 dark:text-cyber-300'}`}
      >
        {label}
      </label>
      {children}
    </div>
  );
}
