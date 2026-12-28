import { Expand, X } from 'lucide-react';
import { useId, useRef, useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import ProjectPhoto from './ProjectPhoto';

type ViewerProps = {
  src: string;
  title: string;
  /** Text of the enlarge button; defaults to "Enlarge photo". */
  enlargeLabel?: string;
  /** "contain" keeps the whole picture visible, e.g. for a schematic. */
  fit?: 'cover' | 'contain';
  priority?: boolean;
};

export default function ProjectViewer({
  src,
  title,
  enlargeLabel,
  fit = 'cover',
  priority = true,
}: ViewerProps) {
  const { t } = useLanguage();
  const label = enlargeLabel ?? t.portfolio.enlarge;
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [expanded, setExpanded] = useState(false);

  return (
    <div className={`project-viewer${fit === 'contain' ? ' is-contained' : ''}`}>
      <button
        type="button"
        className="story-image"
        aria-haspopup="dialog"
        aria-label={`${label} — ${title}`}
        onClick={() => {
          dialog.current?.showModal();
          setExpanded(true);
        }}
      >
        <ProjectPhoto
          src={src}
          alt={title}
          sizes="(min-width: 760px) 48vw, 94vw"
          priority={priority}
        />
        <span className="photo-open">
          <Expand size={16} aria-hidden="true" />
          {label}
        </span>
      </button>
      <dialog
        ref={dialog}
        className="photo-dialog"
        aria-labelledby={titleId}
        onClose={() => setExpanded(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div className="panel photo-sheet">
          <div className="photo-toolbar">
            <h2 id={titleId}>{title}</h2>
            <button
              type="button"
              aria-label={t.portfolio.closePhoto}
              onClick={() => dialog.current?.close()}
            >
              <X size={21} />
            </button>
          </div>
          <div className="photo-full">
            {expanded && <ProjectPhoto src={src} alt={title} sizes="100vw" />}
          </div>
        </div>
      </dialog>
    </div>
  );
}
