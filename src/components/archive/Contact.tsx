'use client';

import { useState } from 'react';
import { DESIGNER_DATA } from '@/data/designerData';
import { Code } from './Code';

const TOPICS = ['Logo or identity', 'Posters and video', 'AI workflows and prompts', 'A side project together', 'Something else'];

/**
 * There is no mail server behind this page, so the form writes the email and
 * hands it to the visitor's own mail app. It never pretends to have sent it.
 */
export function Contact() {
  const { email, location, github } = DESIGNER_DATA;
  const [errors, setErrors] = useState<{ name?: string; message?: string }>({});
  const [handed, setHanded] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get('name') ?? '').trim();
    const message = String(f.get('message') ?? '').trim();
    const topic = String(f.get('topic') ?? '');
    const next: typeof errors = {};
    if (!name) next.name = 'Add your name so I know who is writing.';
    if (!message) next.message = 'Write a line or two about what you have in mind.';
    setErrors(next);
    if (Object.keys(next).length) {
      document.getElementById(next.name ? 'c-name' : 'c-message')?.focus();
      return;
    }
    const subject = `${topic}, from ${name}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
    setHanded(true);
  };

  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <div className="wrap">
        <div className="section__head grid">
          <Code text="HI" />
          <h2 className="t-h2" id="contact-title">Write to me</h2>
          <p className="t-body">For design work, a project to build together, or a question about anything here.</p>
        </div>

        <div className="grid">
          <a className="contact__mail" href={`mailto:${email}`}>{email}</a>
        </div>

        <div className="contact__grid grid">
          <dl className="contact__facts">
            <div><dt>Based in</dt><dd>{location}</dd></div>
            <div><dt>Code</dt><dd><a className="link" href={github} target="_blank" rel="noreferrer">github.com/johnkurian261<span className="sr-only"> (opens in a new tab)</span></a></dd></div>
            <div><dt>Résumé</dt><dd><a className="link" href="/resume.pdf" download="John_Kurian_Resume.pdf">Download the PDF</a></dd></div>
          </dl>

          <form className="contact__form" onSubmit={onSubmit} noValidate>
            <div className="field-row">
              <div className="field">
                <label htmlFor="c-name">Your name</label>
                <input id="c-name" type="text" name="name" autoComplete="name" aria-invalid={!!errors.name} aria-describedby={errors.name ? 'c-name-err' : undefined} />
                {errors.name && <p className="field__error" id="c-name-err">{errors.name}</p>}
              </div>
              <div className="field">
                <label htmlFor="c-topic">About</label>
                <select id="c-topic" name="topic" defaultValue={TOPICS[0]}>
                  {TOPICS.map((t) => <option key={t}>{t}</option>)}
                </select>
              </div>
            </div>
            <div className="field">
              <label htmlFor="c-message">Message</label>
              <textarea id="c-message" name="message" aria-invalid={!!errors.message} aria-describedby={errors.message ? 'c-message-err' : 'c-message-note'} />
              {errors.message
                ? <p className="field__error" id="c-message-err">{errors.message}</p>
                : <p className="t-meta" id="c-message-note">This opens your mail app with the email written. You send it from there.</p>}
            </div>
            <button type="submit" className="btn">Write the email</button>
            {handed && (
              <p className="t-small" role="status">
                Your mail app should be open with the message. If nothing happened, write to <a className="link" href={`mailto:${email}`}>{email}</a>.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
