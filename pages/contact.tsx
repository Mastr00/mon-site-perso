import { SITE_EMAIL, MAIL_LINK, LINKEDIN_URL } from '@/lib/site';
import Link from 'next/link';
import SEO from '@/components/layout/SEO';
import { useForm, ValidationError } from '@formspree/react';
import { Envelope } from '@/components/drawings/SiteDrawings';
import { PaperPlanes } from '@/components/pixel/scenes';
import { useLanguage } from '../context/LanguageContext';
import { useState, type ChangeEvent } from 'react';

const fields = ['name', 'email', 'subject', 'message'] as const;
type ContactField = (typeof fields)[number];
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export default function Contact() {
  const [state, handleSubmit] = useForm('xzddapgr');
  const { t, locale } = useLanguage();
  const [touched, setTouched] = useState<Partial<Record<ContactField, boolean>>>({});
  const [values, setValues] = useState({ name: '', email: '', subject: '', message: '' });
  const isInvalid = (field: ContactField) =>
    !values[field].trim() || (field === 'email' && !emailPattern.test(values.email.trim()));
  return (
    <>
      <SEO {...t.seo.contact} locale={locale} />
      {state.succeeded ? (
        <section className="page-width contact-success" role="status">
          <h1>{t.contact.successTitle}</h1>
          <p className="lede">{t.contact.successText}</p>
          <Link className="button button-orange" href="/">
            {t.contact.backHome}
          </Link>
          <Envelope />
        </section>
      ) : (
        <section className="page-width contact-layout">
          <header>
            <h1>{t.contact.title}</h1>
            <p className="lede">{t.contact.subtitle}</p>
            <address>
              <a className="text-link" href={MAIL_LINK}>
                {SITE_EMAIL}
              </a>
              <a className="text-link" href={LINKEDIN_URL} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              <span>Nice, France</span>
              <span className="response-time">{t.contact.responseTime}</span>
            </address>
            <div className="contact-post">
              <Envelope />
              <PaperPlanes />
            </div>
          </header>
          <form
            className="panel contact-form"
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
                    <textarea {...props} rows={7} placeholder={t.contact.messagePlaceholder} />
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
              <button type="submit" className="button button-navy" disabled={state.submitting}>
                {state.submitting ? t.contact.sending : t.contact.sendBtn}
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
