import { useEffect, useState } from 'react';
import { Reveal } from '../components/Reveal';
import { socialLinks } from '../data/portfolioData';

const initialFormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function Contact({ copy, resumeDraft, sectionRef }) {
  const [formValues, setFormValues] = useState(initialFormValues);
  const [status, setStatus] = useState({ message: '', type: '' });
  const [isSending, setIsSending] = useState(false);

  useEffect(() => {
    if (!resumeDraft) {
      return;
    }

    setFormValues((current) => ({
      ...current,
      subject: current.subject || copy.contact.resumeSubject,
      message: current.message || copy.contact.resumeMessage,
    }));
  }, [copy.contact.resumeMessage, copy.contact.resumeSubject, resumeDraft]);

  function updateField(event) {
    const { name, value } = event.target;
    setFormValues((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!event.currentTarget.checkValidity()) {
      event.currentTarget.reportValidity();
      return;
    }

    const formData = new FormData();
    formData.append('name', formValues.name);
    formData.append('email', formValues.email);
    formData.append('_subject', formValues.subject);
    formData.append('message', formValues.message);
    formData.append('_captcha', 'false');

    setIsSending(true);
    setStatus({ message: copy.contact.sending, type: '' });

    try {
      const response = await fetch('https://formsubmit.co/ajax/bergkley@gmail.com', {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      });

      if (!response.ok) {
        throw new Error(copy.contact.submitError);
      }

      setFormValues(initialFormValues);
      setStatus({ message: copy.contact.success, type: 'success' });
    } catch {
      setStatus({ message: copy.contact.error, type: 'error' });
    } finally {
      setIsSending(false);
    }
  }

  return (
    <section className="contact section-pad" id="contact" aria-labelledby="contact-title" ref={sectionRef}>
      <Reveal className="contact__content">
        <p className="eyebrow">{copy.contact.eyebrow}</p>
        <h2 id="contact-title">{copy.contact.title}</h2>
        <p>{copy.contact.description}</p>

        <address className="contact-list">
          <a href={`mailto:${socialLinks.email}`}>
            <i className="bx bx-envelope" aria-hidden="true" /> {socialLinks.email}
          </a>
          <a href={`tel:${socialLinks.phoneHref}`}>
            <i className="bx bx-phone" aria-hidden="true" /> {socialLinks.phone}
          </a>
        </address>

        <div className="social-links" aria-label={copy.aria.socialLinks}>
          <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <i className="bx bxl-github" aria-hidden="true" />
          </a>
          <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <i className="bx bxl-instagram" aria-hidden="true" />
          </a>
          <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <i className="bx bxl-linkedin" aria-hidden="true" />
          </a>
        </div>
      </Reveal>

      <Reveal as="form" className="contact-form" onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="name">{copy.contact.labels.name}</label>
          <input
            id="name"
            type="text"
            name="name"
            placeholder={copy.contact.placeholders.name}
            autoComplete="name"
            required
            value={formValues.name}
            onChange={updateField}
          />
        </div>
        <div className="form-field">
          <label htmlFor="email">{copy.contact.labels.email}</label>
          <input
            id="email"
            type="email"
            name="email"
            placeholder={copy.contact.placeholders.email}
            autoComplete="email"
            required
            value={formValues.email}
            onChange={updateField}
          />
        </div>
        <div className="form-field">
          <label htmlFor="subject">{copy.contact.labels.subject}</label>
          <input
            id="subject"
            type="text"
            name="subject"
            placeholder={copy.contact.placeholders.subject}
            value={formValues.subject}
            onChange={updateField}
          />
        </div>
        <div className="form-field">
          <label htmlFor="message">{copy.contact.labels.message}</label>
          <textarea
            id="message"
            name="message"
            rows="6"
            placeholder={copy.contact.placeholders.message}
            required
            value={formValues.message}
            onChange={updateField}
          />
        </div>
        <button className="button button--primary" type="submit" disabled={isSending}>
          <i className={`bx ${isSending ? 'bx-loader-alt bx-spin' : 'bx-send'}`} aria-hidden="true" />
          {isSending ? copy.contact.sendingButton : copy.contact.submit}
        </button>
        <p className={`form-status${status.type ? ` is-${status.type}` : ''}`} role="status" aria-live="polite">
          {status.message}
        </p>
      </Reveal>
    </section>
  );
}
