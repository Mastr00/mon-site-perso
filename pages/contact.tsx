import Link from 'next/link';
import SEO from '../components/SEO';
import { useForm, ValidationError } from '@formspree/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useState, type ChangeEvent } from 'react';

const fields = ['name', 'email', 'subject', 'message'] as const;
type ContactField = (typeof fields)[number];
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export default function Contact() {
  const [state, handleSubmit] = useForm('xzddapgr');
  const { t } = useLanguage();
  const [touched, setTouched] = useState<Partial<Record<ContactField, boolean>>>({});
  const [values, setValues] = useState({ name: '', email: '', subject: '', message: '' });
  const isInvalid = (field: ContactField) =>
    !values[field].trim() || (field === 'email' && !emailPattern.test(values.email.trim()));
  return (
    <>
      <SEO
        title="Contact Mehdi Mamdouh - Électronique, IoT & projets à Nice"
        description="Contacter Mehdi Mamdouh à Nice pour une opportunité, une collaboration technique ou un projet en électronique, IoT, systèmes embarqués, cybersécurité ou web."
        keywords={[
          'contact Mehdi Mamdouh',
          'Mehdi Mamdouh email',
          'collaboration électronique Nice',
          'collaboration electronique Nice',
          'projet IoT Nice',
          'developpeur IoT contact',
          'systèmes embarqués Nice',
          'systemes embarques Nice',
        ]}
      />
      {state.succeeded ? (
        <section className="page-width contact-success page-heading" role="status">
          <h1>{t.contact.successTitle}</h1>
          <p>{t.contact.successText}</p>
          <Link className="text-link" href="/">
            {t.contact.backHome}
          </Link>
        </section>
      ) : (
        <section className="page-width contact-layout">
          <header className="page-heading">
            <h1>{t.contact.title}</h1>
            <p>{t.contact.subtitle}</p>
            <address>
              <a className="text-link" href="mailto:mehdimamdouh20@gmail.com">
                mehdimamdouh20@gmail.com <ArrowUpRight size={16} />
              </a>
              <span>Nice, France</span>
            </address>
          </header>
          <form
            className="contact-form"
            onSubmit={(event) => {
              const invalidField = fields.find(isInvalid);
              if (invalidField) {
                event.preventDefault();
                setTouched({ name: true, email: true, subject: true, message: true });
                const input = event.currentTarget.elements.namedItem(invalidField);
                if (input instanceof HTMLElement) input.focus();
                return;
              }
              void handleSubmit(event);
            }}
          >
            <input
              type="text"
              name="_gotcha"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="sr-only"
            />
            {fields.map((field) => {
              const invalid = !!touched[field] && isInvalid(field);
              const props = {
                id: field,
                name: field,
                required: true,
                value: values[field],
                onBlur: () => setTouched((prev) => ({ ...prev, [field]: true })),
                onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
                  setValues((prev) => ({ ...prev, [field]: event.target.value })),
                'aria-invalid': invalid || undefined,
                'aria-describedby': invalid ? field + '-error' : undefined,
              };
              return (
                <div
                  key={field}
                  className={field === 'subject' || field === 'message' ? 'form-wide' : undefined}
                >
                  <label htmlFor={field}>{t.contact[`${field}Label`]}</label>
                  {field === 'message' ? (
                    <textarea {...props} rows={5} />
                  ) : (
                    <input
                      {...props}
                      type={field === 'email' ? 'email' : 'text'}
                      autoComplete={field === 'subject' ? undefined : field}
                    />
                  )}
                  {invalid && (
                    <p className="field-error" id={field + '-error'}>
                      {field === 'email' ? t.contact.emailInvalid : t.contact[`${field}Required`]}
                    </p>
                  )}
                  <ValidationError field={field} errors={state.errors} className="field-error" />
                </div>
              );
            })}
            <div className="form-wide">
              <button type="submit" className="ink-button" disabled={state.submitting}>
                {state.submitting ? t.contact.sending : t.contact.sendBtn}
                <ArrowRight size={17} aria-hidden="true" />
              </button>
              {state.errors && (
                <p className="field-error" role="alert">
                  {t.contact.error}
                </p>
              )}
            </div>
          </form>
        </section>
      )}
    </>
  );
}
